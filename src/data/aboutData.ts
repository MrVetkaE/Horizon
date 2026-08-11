import { Achievement, AdminPerson } from '../types';

export const HISTORY_TIMELINE = [
  {
    year: '1998',
    title: 'Основание лицея',
    description: 'Лицей открыл свои двери для первых 200 учеников в новом оборудованном здании.'
  },
  {
    year: '2005',
    title: 'Первый профильный статус',
    description: 'Лицей получил статус базовой школы при ведущих технических университетах Москвы.'
  },
  {
    year: '2015',
    title: 'Победа в рейтинге топ-100 лучших школ',
    description: 'Вхождение в федеральный список лучших образовательных организаций по качеству подготовки.'
  },
  {
    year: '2022',
    title: 'Масштабная цифровизация',
    description: 'Запуск современного цифрового STEM-кластера, 3D-лабораторий и обновление спорткомплекса.'
  },
  {
    year: '2026',
    title: 'Лицей Сегодня',
    description: 'Более 1 250 учащихся, высокие результаты ЕГЭ, международные гранты и партнеры.'
  }
];

export const SCHOOL_VALUES = [
  {
    title: 'Академическая глубина',
    description: 'Мы не просто готовим к экзаменам, а формируем целостное научное мировоззрение.',
    icon: 'BookOpen'
  },
  {
    title: 'Индивидуальный подход',
    description: 'Уважение к уникальности и темпу каждого ребенка, развитие индивидуальных талантов.',
    icon: 'UserCheck'
  },
  {
    title: 'Инновационность',
    description: 'Внедрение передовых технологий, интерактивных методик и STEM-подхода.',
    icon: 'Zap'
  },
  {
    title: 'Безопасная среда',
    description: 'Создание эмоционально комфортной и физически защищенной атмосферы.',
    icon: 'ShieldCheck'
  }
];

export const ADMINISTRATION: AdminPerson[] = [
  {
    id: 'admin-1',
    name: 'Григорьев Анатолий Владимирович',
    role: 'Директор лицея',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    phone: '+7 (495) 800-45-67 (доб. 101)',
    email: 'director@lyceum-progress.edu',
    hours: 'Вт: 15:00 – 18:00'
  },
  {
    id: 'admin-2',
    name: 'Романова Ольга Игоревна',
    role: 'Заместитель директора по УВР (Старшая школа)',
    photo: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80',
    phone: '+7 (495) 800-45-67 (доб. 102)',
    email: 'uvr@lyceum-progress.edu',
    hours: 'Ср: 14:00 – 17:00'
  },
  {
    id: 'admin-3',
    name: 'Васильев Сергей Николаевич',
    role: 'Заместитель директора по безопасности и ИТ',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
    phone: '+7 (495) 800-45-67 (доб. 104)',
    email: 'it-dir@lyceum-progress.edu',
    hours: 'Пн-Пт: 9:00 – 17:00'
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-1',
    year: '2025',
    title: 'Топ-50 школ России по качеству образования',
    description: 'По версии независимого аналитического агентства RAEX.',
    badge: 'Федеральный уровень'
  },
  {
    id: 'ach-2',
    year: '2025',
    title: 'Грант Мэра Москвы 1-й степени',
    description: 'За высокие результаты в создании развивающей образовательной среды.',
    badge: 'Региональный грант'
  },
  {
    id: 'ach-3',
    year: '2024',
    title: 'Победитель конкурса «Лучшая STEM-школа»',
    description: 'Признание высокотехнологичного кластера и лабораторной базы лицея.',
    badge: 'Инновации'
  }
];
