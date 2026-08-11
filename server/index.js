import http from 'node:http';
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { createReadStream, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const dataDir = path.join(rootDir, 'data');
const dataFile = path.join(dataDir, 'applications.json');

loadEnv();

const PORT = Number(process.env.PORT || 3001);
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const ADMIN_CHAT_ID = String(process.env.TELEGRAM_ADMIN_CHAT_ID || '');
const BOT_USERNAME = (process.env.TELEGRAM_BOT_USERNAME || '').replace('@', '');
const telegramApi = BOT_TOKEN ? `https://api.telegram.org/bot${BOT_TOKEN}` : '';

const adminContactDrafts = new Map();
let updateOffset = 0;

function loadEnv() {
  try {
    const envPath = path.join(rootDir, '.env');
    const text = readFileSync(envPath, 'utf8');
    for (const line of text.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const equalIndex = trimmed.indexOf('=');
      if (equalIndex === -1) continue;
      const key = trimmed.slice(0, equalIndex).trim();
      const value = trimmed.slice(equalIndex + 1).trim().replace(/^["']|["']$/g, '');
      if (key && process.env[key] === undefined) process.env[key] = value;
    }
  } catch {
    // .env is optional because hosting platforms usually provide env vars directly.
  }
}

async function ensureStore() {
  await mkdir(dataDir, { recursive: true });
  try {
    await stat(dataFile);
  } catch {
    await writeFile(dataFile, '[]', 'utf8');
  }
}

async function readApplications() {
  await ensureStore();
  const raw = await readFile(dataFile, 'utf8');
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeApplications(applications) {
  await ensureStore();
  await writeFile(dataFile, JSON.stringify(applications, null, 2), 'utf8');
}

async function createApplication(payload) {
  const applications = await readApplications();
  const application = {
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    status: 'pending',
    studentName: String(payload.studentName || '').trim(),
    grade: String(payload.grade || '').trim(),
    parentName: String(payload.parentName || '').trim(),
    parentPhone: String(payload.parentPhone || '').trim(),
    parentEmail: String(payload.parentEmail || '').trim(),
    telegramUsername: String(payload.telegramUsername || '').trim().replace('@', ''),
    comments: String(payload.comments || '').trim(),
    applicantChatId: null
  };

  applications.unshift(application);
  await writeApplications(applications);
  return application;
}

async function updateApplication(id, patch) {
  const applications = await readApplications();
  const index = applications.findIndex((item) => item.id === id);
  if (index === -1) return null;
  applications[index] = { ...applications[index], ...patch, updatedAt: new Date().toISOString() };
  await writeApplications(applications);
  return applications[index];
}

async function findApplication(id) {
  const applications = await readApplications();
  return applications.find((item) => item.id === id) || null;
}

async function telegram(method, body) {
  if (!telegramApi) {
    console.warn(`Telegram is not configured. Skipped ${method}.`);
    return null;
  }

  const response = await fetch(`${telegramApi}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.ok) {
    console.error(`Telegram ${method} failed:`, data || response.statusText);
  }
  return data;
}

function buttonsFor(application) {
  return {
    inline_keyboard: [
      [
        { text: 'Одобрить', callback_data: `approve:${application.id}` },
        { text: 'Отклонить', callback_data: `reject:${application.id}` }
      ],
      [{ text: 'Связаться', callback_data: `contact:${application.id}` }]
    ]
  };
}

function applicationText(application) {
  return [
    `Заявка #${application.id}`,
    `Статус: ${statusLabel(application.status)}`,
    `Ученик: ${application.studentName}`,
    `Класс: ${application.grade}`,
    `Родитель: ${application.parentName || 'не указан'}`,
    `Телефон: ${application.parentPhone}`,
    `Email: ${application.parentEmail || 'не указан'}`,
    `Telegram: ${application.telegramUsername ? `@${application.telegramUsername}` : 'не указан'}`,
    `Чат с ботом: ${application.applicantChatId ? 'подключен' : 'не подключен'}`,
    `Комментарий: ${application.comments || 'нет'}`
  ].join('\n');
}

function statusLabel(status) {
  if (status === 'approved') return 'одобрена';
  if (status === 'rejected') return 'отклонена';
  return 'ожидает решения';
}

async function notifyAdminAboutApplication(application) {
  if (!ADMIN_CHAT_ID) return;
  await telegram('sendMessage', {
    chat_id: ADMIN_CHAT_ID,
    text: applicationText(application),
    reply_markup: buttonsFor(application),
    disable_web_page_preview: true
  });
}

function chatUrl(application) {
  if (!BOT_USERNAME) return '';
  return `https://t.me/${BOT_USERNAME}?start=application_${application.id}`;
}

async function sendPendingList(chatId) {
  const applications = await readApplications();
  const pending = applications.filter((item) => item.status === 'pending');
  if (!pending.length) {
    await telegram('sendMessage', { chat_id: chatId, text: 'Новых заявок пока нет.' });
    return;
  }

  await telegram('sendMessage', { chat_id: chatId, text: `Новые заявки: ${pending.length}` });
  for (const application of pending.slice(0, 20)) {
    await telegram('sendMessage', {
      chat_id: chatId,
      text: applicationText(application),
      reply_markup: buttonsFor(application),
      disable_web_page_preview: true
    });
  }
}

async function handleStart(message) {
  const chatId = String(message.chat.id);
  const text = message.text || '';
  const payload = text.split(' ')[1] || '';

  if (payload.startsWith('application_')) {
    const id = payload.replace('application_', '');
    const application = await updateApplication(id, {
      applicantChatId: chatId,
      applicantTelegramUsername: message.from?.username || ''
    });

    if (!application) {
      await telegram('sendMessage', { chat_id: chatId, text: 'Заявка не найдена.' });
      return;
    }

    await telegram('sendMessage', {
      chat_id: chatId,
      text: 'Чат по вашей заявке открыт. Напишите сообщение здесь, и приемная комиссия увидит его.'
    });

    if (ADMIN_CHAT_ID) {
      await telegram('sendMessage', {
        chat_id: ADMIN_CHAT_ID,
        text: `Заявитель подключил чат по заявке #${application.id}.\n\n${applicationText(application)}`,
        reply_markup: buttonsFor(application)
      });
    }
    return;
  }

  if (chatId === ADMIN_CHAT_ID) {
    await sendPendingList(chatId);
  } else {
    await telegram('sendMessage', {
      chat_id: chatId,
      text: 'Здравствуйте. Чтобы связать чат с заявкой, откройте ссылку, которую сайт показал после отправки формы.'
    });
  }
}

async function handleCommand(message) {
  const chatId = String(message.chat.id);
  const command = (message.text || '').split(' ')[0];

  if (command === '/start') {
    await handleStart(message);
    return;
  }

  if (chatId !== ADMIN_CHAT_ID) {
    await telegram('sendMessage', {
      chat_id: chatId,
      text: 'Доступные команды: /start'
    });
    return;
  }

  if (command === '/pending') {
    await sendPendingList(chatId);
    return;
  }

  if (command === '/cancel') {
    adminContactDrafts.delete(ADMIN_CHAT_ID);
    await telegram('sendMessage', { chat_id: chatId, text: 'Отправка сообщения отменена.' });
    return;
  }

  if (command === '/help') {
    await telegram('sendMessage', {
      chat_id: chatId,
      text: [
        'Команды администратора:',
        '/start - показать новые заявки',
        '/pending - показать новые заявки',
        '/cancel - отменить отправку сообщения заявителю',
        '/help - показать эту подсказку'
      ].join('\n')
    });
  }
}

async function handleCallback(callbackQuery) {
  const [action, id] = String(callbackQuery.data || '').split(':');
  const adminChatId = String(callbackQuery.message?.chat?.id || '');

  if (adminChatId !== ADMIN_CHAT_ID) {
    await telegram('answerCallbackQuery', {
      callback_query_id: callbackQuery.id,
      text: 'Нет доступа.'
    });
    return;
  }

  const application = await findApplication(id);
  if (!application) {
    await telegram('answerCallbackQuery', {
      callback_query_id: callbackQuery.id,
      text: 'Заявка не найдена.'
    });
    return;
  }

  if (action === 'approve' || action === 'reject') {
    const status = action === 'approve' ? 'approved' : 'rejected';
    const updated = await updateApplication(id, { status });
    await telegram('answerCallbackQuery', {
      callback_query_id: callbackQuery.id,
      text: status === 'approved' ? 'Одобрено' : 'Отклонено'
    });
    await telegram('sendMessage', {
      chat_id: ADMIN_CHAT_ID,
      text: applicationText(updated)
    });
    if (updated.applicantChatId) {
      await telegram('sendMessage', {
        chat_id: updated.applicantChatId,
        text: status === 'approved'
          ? 'Ваша заявка одобрена. Приемная комиссия скоро свяжется с вами.'
          : 'Ваша заявка отклонена. За подробностями можно написать сюда.'
      });
    }
    return;
  }

  if (action === 'contact') {
    adminContactDrafts.set(ADMIN_CHAT_ID, id);
    await telegram('answerCallbackQuery', {
      callback_query_id: callbackQuery.id,
      text: 'Напишите сообщение следующим сообщением.'
    });
    await telegram('sendMessage', {
      chat_id: ADMIN_CHAT_ID,
      text: application.applicantChatId
        ? `Напишите сообщение для заявки #${id}. Я отправлю его заявителю.`
        : `Заявитель по заявке #${id} еще не открыл чат с ботом. Попросите его открыть ссылку: ${chatUrl(application) || 'укажите TELEGRAM_BOT_USERNAME в .env'}`
    });
  }
}

async function handlePlainMessage(message) {
  const chatId = String(message.chat.id);
  const text = message.text || '';
  if (!text || text.startsWith('/')) return;

  if (chatId === ADMIN_CHAT_ID) {
    const applicationId = adminContactDrafts.get(ADMIN_CHAT_ID);
    if (!applicationId) return;

    const application = await findApplication(applicationId);
    adminContactDrafts.delete(ADMIN_CHAT_ID);

    if (!application?.applicantChatId) {
      await telegram('sendMessage', {
        chat_id: ADMIN_CHAT_ID,
        text: 'Не могу отправить: заявитель еще не открыл чат с ботом.'
      });
      return;
    }

    await telegram('sendMessage', {
      chat_id: application.applicantChatId,
      text: `Сообщение от приемной комиссии:\n\n${text}`
    });
    await telegram('sendMessage', {
      chat_id: ADMIN_CHAT_ID,
      text: `Отправлено заявителю по заявке #${applicationId}.`
    });
    return;
  }

  const applications = await readApplications();
  const application = applications.find((item) => String(item.applicantChatId) === chatId);
  if (!application) {
    await telegram('sendMessage', {
      chat_id: chatId,
      text: 'Сначала откройте ссылку на чат из окна после отправки заявки.'
    });
    return;
  }

  if (ADMIN_CHAT_ID) {
    await telegram('sendMessage', {
      chat_id: ADMIN_CHAT_ID,
      text: `Сообщение от заявителя по заявке #${application.id}:\n\n${text}`,
      reply_markup: buttonsFor(application)
    });
  }
}

async function handleUpdate(update) {
  if (update.callback_query) {
    await handleCallback(update.callback_query);
    return;
  }

  const message = update.message;
  if (!message) return;
  if ((message.text || '').startsWith('/')) {
    await handleCommand(message);
    return;
  }
  await handlePlainMessage(message);
}

async function pollTelegram() {
  if (!BOT_TOKEN) {
    console.warn('TELEGRAM_BOT_TOKEN is not set. Server API works, bot polling is disabled.');
    return;
  }

  while (true) {
    try {
      const response = await fetch(`${telegramApi}/getUpdates?timeout=25&offset=${updateOffset}`);
      const data = await response.json();
      if (data.ok) {
        for (const update of data.result) {
          updateOffset = update.update_id + 1;
          await handleUpdate(update);
        }
      }
    } catch (error) {
      console.error('Telegram polling error:', error.message);
      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }
}

async function readJsonBody(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  if (!chunks.length) return {};
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  response.end(JSON.stringify(data));
}

async function handleApi(request, response) {
  if (request.method === 'OPTIONS') {
    sendJson(response, 200, { ok: true });
    return true;
  }

  if (request.method === 'POST' && request.url === '/api/applications') {
    try {
      const payload = await readJsonBody(request);
      if (!payload.studentName || !payload.grade || !payload.parentPhone) {
        sendJson(response, 400, { ok: false, error: 'studentName, grade and parentPhone are required' });
        return true;
      }

      const application = await createApplication(payload);
      await notifyAdminAboutApplication(application);
      sendJson(response, 201, { ok: true, id: application.id, chatUrl: chatUrl(application) });
    } catch (error) {
      console.error(error);
      sendJson(response, 500, { ok: false, error: 'Failed to create application' });
    }
    return true;
  }

  if (request.method === 'POST' && request.url === '/api/contact') {
    try {
      const payload = await readJsonBody(request);
      await telegram('sendMessage', {
        chat_id: ADMIN_CHAT_ID,
        text: [
          'Новое сообщение из формы контактов',
          `Имя: ${payload.name || 'не указано'}`,
          `Телефон: ${payload.phone || 'не указан'}`,
          `Email: ${payload.email || 'не указан'}`,
          `Тема: ${payload.subject || 'не указана'}`,
          `Сообщение: ${payload.message || 'не указано'}`
        ].join('\n'),
        disable_web_page_preview: true
      });
      sendJson(response, 200, { ok: true });
    } catch (error) {
      console.error(error);
      sendJson(response, 500, { ok: false, error: 'Failed to send contact message' });
    }
    return true;
  }

  return false;
}

function contentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.html') return 'text/html; charset=utf-8';
  if (ext === '.js') return 'text/javascript; charset=utf-8';
  if (ext === '.css') return 'text/css; charset=utf-8';
  if (ext === '.json') return 'application/json; charset=utf-8';
  if (ext === '.png') return 'image/png';
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
  if (ext === '.svg') return 'image/svg+xml';
  return 'application/octet-stream';
}

async function serveStatic(request, response) {
  const urlPath = decodeURIComponent(new URL(request.url, `http://localhost:${PORT}`).pathname);
  const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
  const filePath = path.join(rootDir, safePath === '/' ? 'index.html' : safePath);

  if (!filePath.startsWith(rootDir)) {
    response.writeHead(403);
    response.end('Forbidden');
    return;
  }

  try {
    const fileStat = await stat(filePath);
    if (!fileStat.isFile()) throw new Error('Not a file');
    response.writeHead(200, { 'Content-Type': contentType(filePath) });
    createReadStream(filePath).pipe(response);
  } catch {
    response.writeHead(404);
    response.end('Not found');
  }
}

const server = http.createServer(async (request, response) => {
  if (await handleApi(request, response)) return;
  await serveStatic(request, response);
});

server.listen(PORT, () => {
  console.log(`School website server is running on http://localhost:${PORT}`);
});

pollTelegram();
