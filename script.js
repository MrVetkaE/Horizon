/**
 * Horizon Academy - Лицей Новых Технологий
 * Interactive JavaScript Controller
 */

async function submitApplication(application) {
  const response = await fetch('/api/applications', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(application)
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.ok) {
    throw new Error(data.error || 'Application request failed');
  }

  return data;
}

async function sendTelegramMessage() {
  const application = {
    studentName: document.getElementById('student-name')?.value.trim() || '',
    grade: document.getElementById('target-grade')?.value || '',
    parentPhone: document.getElementById('parent-phone')?.value.trim() || '',
    parentName: document.getElementById('parent-name')?.value.trim() || '',
    parentEmail: document.getElementById('parent-email')?.value.trim() || '',
    telegramUsername: document.getElementById('telegram-username')?.value.trim() || '',
    comments: document.getElementById('comments')?.value.trim() || ''
  };

  window.lastApplicationResult = await submitApplication(application);

  window.setTimeout(() => {
    const modalDetail = document.getElementById('modal-detail-text');
    const chatUrl = window.lastApplicationResult?.chatUrl;
    if (!modalDetail) return;

    if (chatUrl) {
      modalDetail.innerHTML += `<br><br><a href="${chatUrl}" target="_blank" rel="noopener">Открыть отдельный чат в Telegram</a>`;
    } else {
      modalDetail.innerHTML += '<br><br>Чтобы появился отдельный чат Telegram, укажите TELEGRAM_BOT_USERNAME в .env.';
    }
  }, 0);
}

function getApplicationPayload() {
  return {
    studentName: document.getElementById('student-name')?.value.trim() || '',
    grade: document.getElementById('target-grade')?.value || '',
    parentPhone: document.getElementById('parent-phone')?.value.trim() || '',
    parentName: document.getElementById('parent-name')?.value.trim() || '',
    parentEmail: document.getElementById('parent-email')?.value.trim() || '',
    telegramUsername: document.getElementById('telegram-username')?.value.trim() || '',
    comments: document.getElementById('comments')?.value.trim() || ''
  };
}

function buildStaticApplicationMessage(application) {
  return [
    'New admission application',
    `Student: ${application.studentName}`,
    `Grade: ${application.grade}`,
    `Parent: ${application.parentName || 'not provided'}`,
    `Phone: ${application.parentPhone}`,
    `Email: ${application.parentEmail || 'not provided'}`,
    `Telegram: ${application.telegramUsername || 'not provided'}`,
    `Comment: ${application.comments || 'none'}`
  ].join('\n');
}

function saveStaticApplication(application) {
  const storageKey = 'school-website-static-applications';
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  saved.unshift({
    ...application,
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    status: 'local'
  });
  localStorage.setItem(storageKey, JSON.stringify(saved));
}

function createTelegramShareUrl(application) {
  return `https://t.me/share/url?text=${encodeURIComponent(buildStaticApplicationMessage(application))}`;
}

async function sendTelegramMessage() {
  const application = getApplicationPayload();

  try {
    window.lastApplicationResult = await submitApplication(application);
  } catch (error) {
    console.warn('API is not available, using static Telegram fallback:', error);
    saveStaticApplication(application);
    const staticShareUrl = createTelegramShareUrl(application);
    window.lastApplicationResult = {
      ok: true,
      staticMode: true,
      staticShareUrl
    };
    window.open(staticShareUrl, '_blank', 'noopener');
  }

  window.setTimeout(() => {
    const modalDetail = document.getElementById('modal-detail-text');
    const chatUrl = window.lastApplicationResult?.chatUrl;
    const staticShareUrl = window.lastApplicationResult?.staticShareUrl;
    if (!modalDetail) return;

    if (chatUrl) {
      modalDetail.innerHTML += `<br><br><a href="${chatUrl}" target="_blank" rel="noopener">Open Telegram chat</a>`;
    } else if (staticShareUrl) {
      modalDetail.innerHTML += `<br><br><a href="${staticShareUrl}" target="_blank" rel="noopener">Send application through Telegram</a>`;
    }
  }, 0);
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initTimetable();
  initFacultySearch();
  initFaqAccordion();
  initAutoGrowingTextareas();
  initApplicationForm();
  initScrollEffects();
});

function initAutoGrowingTextareas() {
  const textareas = document.querySelectorAll('textarea');

  textareas.forEach((textarea) => {
    const syncHeight = () => {
      const maxHeight = 220;
      textarea.style.height = 'auto';
      const nextHeight = Math.min(textarea.scrollHeight, maxHeight);
      textarea.style.height = `${nextHeight}px`;
      textarea.style.overflowY = textarea.scrollHeight > maxHeight ? 'auto' : 'hidden';
    };

    textarea.addEventListener('input', syncHeight);
    syncHeight();
  });
}

/* -------------------------------------------------------------------------- */
/* 1. Page Navigation System (SPA Multi-page feel with URL Hash Support)       */
/* -------------------------------------------------------------------------- */
function initNavigation() {
  const navLinks = document.querySelectorAll('[data-target-page]');
  const pageViews = document.querySelectorAll('.page-view');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinksContainer = document.querySelector('.nav-links');

  function switchPage(pageId) {
    if (!document.getElementById(pageId)) return;

    // Update active view
    pageViews.forEach(view => {
      if (view.id === pageId) {
        view.classList.add('active-view');
      } else {
        view.classList.remove('active-view');
      }
    });

    // Update nav active link
    navLinks.forEach(link => {
      if (link.getAttribute('data-target-page') === pageId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Close mobile menu if open
    if (navLinksContainer.classList.contains('mobile-open')) {
      navLinksContainer.classList.remove('mobile-open');
    }
  }

  // Handle click events
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetPage = link.getAttribute('data-target-page');
      window.location.hash = targetPage;
      switchPage(targetPage);
    });
  });

  // Handle initial hash or hash changes
  function handleHashChange() {
    const hash = window.location.hash.replace('#', '') || 'home';
    switchPage(hash);
  }

  window.addEventListener('hashchange', handleHashChange);
  handleHashChange(); // Run on initial load

  // Mobile Menu Toggle
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navLinksContainer.classList.toggle('mobile-open');
    });
  }
}

/* -------------------------------------------------------------------------- */
/* 2. Interactive Timetable Switcher                                          */
/* -------------------------------------------------------------------------- */
const timetableData = {
  primary: [
    { time: '08:30 - 09:15', monday: 'Математика', tuesday: 'Русский язык', wednesday: 'Окружающий мир', thursday: 'Математика', friday: 'Английский язык', type: 'stem' },
    { time: '09:30 - 10:15', monday: 'Русский язык', tuesday: 'Математика', wednesday: 'Русский язык', thursday: 'Чтение', friday: 'Математика', type: 'lang' },
    { time: '10:35 - 11:20', monday: 'Логика & IT', tuesday: 'Английский язык', wednesday: 'Робототехника', thursday: 'Изобразительное искусство', friday: 'Физкультура', type: 'it' },
    { time: '11:40 - 12:25', monday: 'Физкультура', tuesday: 'Конструирование', wednesday: 'Музыка', thursday: 'Программирование Scratch', friday: 'Проектный час', type: 'art' }
  ],
  middle: [
    { time: '08:30 - 09:15', monday: 'Алгебра', tuesday: 'Физика', wednesday: 'Информатика & Python', thursday: 'Геометрия', friday: 'Физика', type: 'stem' },
    { time: '09:30 - 10:15', monday: 'Английский язык', tuesday: 'Алгебра', wednesday: 'Химия (Lab)', thursday: 'Русский язык', friday: 'Информатика', type: 'lang' },
    { time: '10:35 - 11:20', monday: '3D-Моделирование', tuesday: 'Биология', wednesday: 'История', thursday: 'Робототехника', friday: 'Английский язык', type: 'it' },
    { time: '11:40 - 12:25', monday: 'Литература', tuesday: 'Геометрия', wednesday: 'Обществознание', thursday: 'Спорт & Бассейн', friday: 'Инженерное дело', type: 'art' },
    { time: '12:45 - 13:30', monday: 'Проектная лаборатория', tuesday: 'Английский язык', wednesday: 'Алгебра', thursday: 'Литература', friday: 'Секция по выбору', type: 'stem' }
  ],
  senior: [
    { time: '08:30 - 09:15', monday: 'Высшая математика', tuesday: 'Машинное обучение (AI)', wednesday: 'Олимпиадная физика', thursday: 'Алгоритмы & Структуры данных', friday: 'Английский (C1 Advanced)', type: 'it' },
    { time: '09:30 - 10:15', monday: 'Веб-разработка & Fullstack', tuesday: 'Алгебра и начала анализа', wednesday: 'Машинное обучение (AI)', thursday: 'Олимпиадная физика', friday: 'Алгебра и начала анализа', type: 'it' },
    { time: '10:35 - 11:20', monday: 'Физический практикум', tuesday: 'Информационная безопасность', wednesday: 'Английский язык', thursday: 'История', friday: 'Управление IT-проектами', type: 'stem' },
    { time: '11:40 - 12:25', monday: 'Литература', tuesday: 'Химия & Биотех', wednesday: 'Геометрия', thursday: 'Обществознание', friday: 'Практикум в технопарке', type: 'lang' },
    { time: '12:45 - 13:30', monday: 'Подготовка к ЕГЭ / SAT', tuesday: 'Проектный интенсив', wednesday: 'Стартап-лаборатория', thursday: 'Подготовка к ЕГЭ', friday: 'Спортивные секции', type: 'art' }
  ]
};

function initTimetable() {
  const tabBtns = document.querySelectorAll('.schedule-tabs .tab-btn');
  const tbody = document.getElementById('timetable-tbody');

  if (!tbody) return;

  function renderTable(level) {
    const rows = timetableData[level] || [];
    tbody.innerHTML = rows.map(row => `
      <tr>
        <td style="font-weight: 700; color: var(--primary-900);">${row.time}</td>
        <td><span class="subject-badge badge-${row.type}">${row.monday}</span></td>
        <td>${row.tuesday}</td>
        <td>${row.wednesday}</td>
        <td>${row.thursday}</td>
        <td>${row.friday}</td>
      </tr>
    `).join('');
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const level = btn.getAttribute('data-schedule');
      renderTable(level);
    });
  });

  // Render initial tab
  renderTable('middle');
}

/* -------------------------------------------------------------------------- */
/* 3. Faculty Search and Filter                                               */
/* -------------------------------------------------------------------------- */
function initFacultySearch() {
  const searchInput = document.getElementById('teacher-search');
  const teacherCards = document.querySelectorAll('.teacher-card');

  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase().trim();

    teacherCards.forEach(card => {
      const name = card.querySelector('h4').textContent.toLowerCase();
      const role = card.querySelector('.teacher-role').textContent.toLowerCase();
      const desc = card.querySelector('p').textContent.toLowerCase();

      if (name.includes(term) || role.includes(term) || desc.includes(term)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
}

/* -------------------------------------------------------------------------- */
/* 4. FAQ Accordion Logic                                                    */
/* -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close other accordion items
      faqItems.forEach(i => i.classList.remove('active'));

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* -------------------------------------------------------------------------- */
/* 5. Online Admission Form Logic & Modal                                      */
/* -------------------------------------------------------------------------- */
function initApplicationForm() {
  const form = document.getElementById('admission-form');
  const modal = document.getElementById('success-modal');
  const modalClose = document.getElementById('modal-close-btn');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Collect data & simple validation trigger
    const studentName = document.getElementById('student-name').value.trim();
    const grade = document.getElementById('target-grade').value;
    const parentPhone = document.getElementById('parent-phone').value.trim();
    const parentName = document.getElementById('parent-name').value.trim();
    const parentEmail = document.getElementById('parent-email').value.trim();
    const comments = document.getElementById('comments').value.trim();

    if (!studentName || !grade || !parentPhone) {
      alert('Пожалуйста, заполните все обязательные поля!');
      return;
    }

    const message = [
      '📝 Новая заявка на поступление',
      `👤 Ученик: ${studentName}`,
      `🎓 Класс: ${grade}`,
      `👨‍👩‍👧 Родитель: ${parentName || 'не указан'}`,
      `📞 Телефон: ${parentPhone}`,
      `📧 Email: ${parentEmail || 'не указан'}`,
      `💬 Дополнительные пожелания / увлечения: ${comments || 'не указаны'}`
    ].join('\n');

    try {
      await sendTelegramMessage(message);
    } catch (error) {
      console.error(error);
      alert('Не удалось отправить заявку. Проверьте, что сервер запущен.');
      return;
    }

    // Set dynamic text in modal if element exists
    const modalDetail = document.getElementById('modal-detail-text');
    if (modalDetail) {
      modalDetail.textContent = `Заявка для ${studentName} (${grade}) успешно зарегистрирована. Мы свяжемся с вами по номеру ${parentPhone} в течение 1 рабочего дня.`;
    }

    // Show modal & clear form
    if (modal) modal.classList.add('active');
    form.reset();
  });

  if (modalClose && modal) {
    modalClose.addEventListener('click', () => {
      modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  }
}

/* -------------------------------------------------------------------------- */
/* 6. Sticky Navbar Shadow Effect                                             */
/* -------------------------------------------------------------------------- */
function initScrollEffects() {
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}
