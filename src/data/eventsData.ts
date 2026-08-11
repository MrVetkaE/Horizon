import { EventItem } from '../types';

export const MOCK_EVENTS: EventItem[] = [
  {
    id: 'event-1',
    title: 'День открытых дверей для абитуриентов и родителей',
    date: '2026-03-22',
    day: '22',
    month: 'МАР',
    time: '11:00 – 14:00',
    location: 'Актовый зал, Главный корпус',
    category: 'Приемная кампания',
    description: 'Презентация образовательных программ, экскурсии по цифровым лабораториям и мастер-классы от ведущих учителей.',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'event-2',
    title: 'Весенняя научная конференция «Шаг в будущее»',
    date: '2026-04-05',
    day: '05',
    month: 'АПР',
    time: '10:00 – 16:00',
    location: 'Конференц-зал & STEM-центр',
    category: 'Наука',
    description: 'Защита исследовательских и проектных работ учащихся 5–11 классов перед экспертной комиссией ВУЗов.',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'event-3',
    title: 'Школьный турнир по шахматам на Кубок Директора',
    date: '2026-04-18',
    day: '18',
    month: 'АПР',
    time: '12:30 – 16:30',
    location: 'Шахматный клуб лицея',
    category: 'Спорт',
    description: 'Открытые соревнования по быстрым шахматам среди лицеистов 1–11 классов. Сеанс одновременной игры.',
    image: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'event-4',
    title: 'Театральный фестиваль «Шекспировская весна»',
    date: '2026-05-12',
    day: '12',
    month: 'МАЙ',
    time: '16:00 – 18:30',
    location: 'Большая сцена лицея',
    category: 'Культура',
    description: 'Постановки на английском и французском языках в исполнении участников школьной драматической студии.',
    image: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=800&q=80'
  }
];
