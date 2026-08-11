export interface NewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  image: string;
  summary: string;
  content: string;
  author?: string;
  readTime?: string;
  featured?: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  month: string;
  day: string;
  time: string;
  location: string;
  category: string;
  description: string;
  image?: string;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  role: string;
  photo: string;
  experience: string;
  education: string;
  category: string; // 'math' | 'humanities' | 'science' | 'art' | 'it' | 'foreign'
  bio: string;
  email?: string;
  awards?: string[];
}

export interface EducationalProgram {
  id: string;
  title: string;
  grades: string;
  description: string;
  features: string[];
  iconName: string;
  focus: string;
}

export interface StudyDirection {
  id: string;
  title: string;
  description: string;
  subjects: string[];
  color: string;
  iconName: string;
  partners: string[];
}

export interface Extracurricular {
  id: string;
  name: string;
  category: string;
  ageGroup: string;
  schedule: string;
  description: string;
  image: string;
}

export interface Achievement {
  id: string;
  year: string;
  title: string;
  description: string;
  badge: string;
}

export interface AdminPerson {
  id: string;
  name: string;
  role: string;
  photo: string;
  phone: string;
  email: string;
  hours: string;
}

export interface StatItem {
  value: string;
  label: string;
  icon: string;
  sublabel?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}
