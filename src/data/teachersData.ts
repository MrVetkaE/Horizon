import { Teacher } from '../types';

export const MOCK_TEACHERS: Teacher[] = [
  {
    id: 'teacher-1',
    name: 'Елена Сергеевна Воронова',
    subject: 'Математика и Алгебра',
    role: 'Заслуженный учитель РФ, Предметник высшей категории',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    experience: '22 года',
    education: 'МГУ им. М.В. Ломоносова, Мехмат',
    category: 'math',
    bio: 'Автор собственной методики подготовки к профильной математике ЕГЭ. Ее ученики ежегодно получают 90+ баллов и побеждают во Всерос олимпиадах.',
    email: 'voronova@lyceum-progress.edu',
    awards: ['Заслуженный учитель РФ', 'Победитель конкурса "Учитель Года"']
  },
  {
    id: 'teacher-2',
    name: 'Александр Михайлович Соколова',
    subject: 'Физика и Астрономия',
    role: 'Учитель физики, Руководитель научного общества',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
    experience: '15 лет',
    education: 'МФТИ, Кандидат физико-математических наук',
    category: 'science',
    bio: 'Учит видеть физические законы в окружающем мире. Курирует экспериментальную лабораторию и проекты по космическим исследованиям.',
    email: 'sokolov@lyceum-progress.edu',
    awards: ['Почетная грамота Минпросвещения']
  },
  {
    id: 'teacher-3',
    name: 'Ирина Анатольевна Белова',
    subject: 'Русский язык и Литература',
    role: 'Заведующая кафедрой гуманитарных дисциплин',
    photo: 'https://images.unsplash.com/photo-1580894732413-a75151b1406e?auto=format&fit=crop&w=600&q=80',
    experience: '18 лет',
    education: 'МПГУ, Филологический факультет',
    category: 'humanities',
    bio: 'Вдохновляет учеников любить литературу, развивает ораторское мастерство и аналитическое мышление при работе с текстами.',
    email: 'belova@lyceum-progress.edu'
  },
  {
    id: 'teacher-4',
    name: 'Дмитрий Игоревич Морозов',
    subject: 'Информатика и Робототехника',
    role: 'Руководитель IT-кластера, Педагог доп. образования',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    experience: '10 лет',
    education: 'МГТУ им. Н.Э. Бауманка, Информатика и управление',
    category: 'it',
    bio: 'Обучает школьников языкам Python, C++, веб-разработке и алгоритмам. Тренер сборной команды по олимпиадному программированию.',
    email: 'morozov@lyceum-progress.edu'
  },
  {
    id: 'teacher-5',
    name: 'Виктория Робертовна Смирнова',
    subject: 'Английский язык',
    role: 'Учитель английского языка высшей категории (CELTA)',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    experience: '12 лет',
    education: 'МГЛУ, Факультет иностранных языков',
    category: 'foreign',
    bio: 'Проводит интерактивные дебаты и подготовку к международным экзаменам Cambridge ESOL. Свободное владение языком на уровне C2.',
    email: 'smirnova@lyceum-progress.edu'
  },
  {
    id: 'teacher-6',
    name: 'Михаил Юрьевич Кузнецов',
    subject: 'Химия и Биология',
    role: 'Учитель естествознания, куратор био-лаборатории',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    experience: '14 лет',
    education: 'РНИМУ им. Н.И. Пирогова, Биохимия',
    category: 'science',
    bio: 'Готовит будущее поколение врачей и биоинженеров. На его занятиях химические эксперименты превращаются в захватывающее шоу.',
    email: 'kuznetsov@lyceum-progress.edu'
  },
  {
    id: 'teacher-7',
    name: 'Ольга Николаевна Орлова',
    subject: 'История и Обществознание',
    role: 'Учитель истории, руководитель музейного комплекса',
    photo: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=80',
    experience: '16 лет',
    education: 'НИУ ВШЭ, Исторический факультет',
    category: 'humanities',
    bio: 'Учит детей критически оценивать исторические события, пониманию юридических законов и политологии.',
    email: 'orlova@lyceum-progress.edu'
  },
  {
    id: 'teacher-8',
    name: 'Анна Павловна Лебедева',
    subject: 'Изобразительное искусство и Дизайн',
    role: 'Педагог высшей категории, художник-оформитель',
    photo: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80',
    experience: '9 лет',
    education: 'МГХПА им. С.Г. Строганова',
    category: 'art',
    bio: 'Развивает у лицеистов художественный вкус, графический дизайн, академический рисунок и цифровое искусство.',
    email: 'lebedeva@lyceum-progress.edu'
  }
];
