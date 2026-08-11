import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/Home';
import { AboutPage } from './pages/About';
import { EducationPage } from './pages/Education';
import { TeachersPage } from './pages/Teachers';
import { NewsPage } from './pages/News';
import { NewsDetailPage } from './pages/News/NewsDetailPage';
import { ContactsPage } from './pages/Contacts';

// Auto scroll to top on page change
const ScrollToTopHelper: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }, [pathname]);

  return null;
};

// Floating Back-to-Top Button Component
const ScrollToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisible = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisible);
    return () => window.removeEventListener('scroll', toggleVisible);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <button
      className={`scroll-to-top-btn ${visible ? 'visible' : ''}`}
      onClick={scrollToTop}
      aria-label="Наверх"
      title="Наверх"
    >
      <ArrowUp size={20} />
    </button>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollToTopHelper />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="education" element={<EducationPage />} />
          <Route path="teachers" element={<TeachersPage />} />
          <Route path="news" element={<NewsPage />} />
          <Route path="news/:id" element={<NewsDetailPage />} />
          <Route path="contacts" element={<ContactsPage />} />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
      <ScrollToTopButton />
    </BrowserRouter>
  );
};
