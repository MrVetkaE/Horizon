import React, { useState } from 'react';
import { Container } from '../../components/common/Container';
import { SectionTitle } from '../../components/common/SectionTitle';
import { NewsCard } from '../../components/domain/NewsCard';
import { EventCard } from '../../components/domain/EventCard';
import { MOCK_NEWS } from '../../data/newsData';
import { MOCK_EVENTS } from '../../data/eventsData';
import './News.css';

export const NewsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Все новости' },
    { id: 'Победы и достижения', label: 'Победы и достижения' },
    { id: 'Инновации', label: 'Инновации' },
    { id: 'Мероприятия', label: 'Мероприятия' },
    { id: 'Объявления', label: 'Объявления' },
    { id: 'Спорт', label: 'Спорт' }
  ];

  const filteredNews = selectedCategory === 'all'
    ? MOCK_NEWS
    : MOCK_NEWS.filter(n => n.category === selectedCategory);

  const featuredNews = MOCK_NEWS.find(n => n.featured) || MOCK_NEWS[0];

  return (
    <div className="news-page">
      {/* PAGE HEADER */}
      <section className="page-header">
        <Container>
          <span className="badge badge-hero">Пресс-центр</span>
          <h1 className="page-title">Новости и события Лицея «Прогресс»</h1>
          <p className="page-subtitle">
            Будьте в курсе главных школьных достижений, научных открытий и анонсов предстоящих соревнований.
          </p>
        </Container>
      </section>

      {/* FEATURED NEWS BANNER */}
      <section className="section-padding" style={{ paddingBottom: 0 }}>
        <Container>
          <div className="featured-news-banner">
            <div className="featured-image-wrap">
              <img src={featuredNews.image} alt={featuredNews.title} className="featured-img" />
              <span className="featured-badge">Главная новость</span>
            </div>
            <div className="featured-content">
              <div className="featured-meta">
                <span>📅 {featuredNews.date}</span>
                <span>•</span>
                <span>⏱️ {featuredNews.readTime}</span>
              </div>
              <h2 className="featured-title">{featuredNews.title}</h2>
              <p className="featured-summary">{featuredNews.summary}</p>
              <a href={`/news/${featuredNews.id}`} className="featured-read-btn">
                <span>Читать далее</span> →
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* NEWS LIST & FILTER */}
      <section className="section-padding">
        <Container>
          <div className="news-filter-bar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`filter-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="news-grid">
            {filteredNews.map((news) => (
              <NewsCard key={news.id} news={news} />
            ))}
          </div>
        </Container>
      </section>

      {/* EVENT CALENDAR SECTION */}
      <section className="section-padding bg-alt">
        <Container>
          <SectionTitle
            badge="Афиша"
            title="Календарь школьных мероприятий"
            subtitle="Планируйте участие в научных конференциях, спектаклях и спортивных турнирах."
          />
          <div className="events-grid">
            {MOCK_EVENTS.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
};
