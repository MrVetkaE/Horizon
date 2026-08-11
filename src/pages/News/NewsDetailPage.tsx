import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User, Share2 } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import { NewsCard } from '../../components/domain/NewsCard';
import { MOCK_NEWS } from '../../data/newsData';
import './News.css';

export const NewsDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const newsItem = MOCK_NEWS.find(n => n.id === id);

  if (!newsItem) {
    return (
      <div className="section-padding text-center">
        <Container>
          <h2>Новость не найдена</h2>
          <p style={{ marginTop: '1rem', marginBottom: '2rem' }}>Запрошенная новость не существует или была удалена.</p>
          <Button variant="primary" onClick={() => navigate('/news')} icon={<ArrowLeft size={16} />}>
            Вернуться к новостям
          </Button>
        </Container>
      </div>
    );
  }

  const relatedNews = MOCK_NEWS.filter(n => n.id !== newsItem.id).slice(0, 3);

  return (
    <div className="news-detail-page">
      {/* HEADER BAR */}
      <div className="detail-top-bar">
        <Container size="narrow">
          <Link to="/news" className="back-link">
            <ArrowLeft size={18} />
            <span>Ко всем новостям</span>
          </Link>
        </Container>
      </div>

      {/* ARTICLE CONTENT */}
      <article className="article-container">
        <Container size="narrow">
          <div className="article-header">
            <span className="badge badge-secondary">{newsItem.category}</span>
            <h1 className="article-title">{newsItem.title}</h1>
            <div className="article-meta">
              <span><Calendar size={15} /> {newsItem.date}</span>
              {newsItem.readTime && <span><Clock size={15} /> Время чтения: {newsItem.readTime}</span>}
              {newsItem.author && <span><User size={15} /> Автор: {newsItem.author}</span>}
            </div>
          </div>

          <div className="article-hero-img-wrap">
            <img src={newsItem.image} alt={newsItem.title} className="article-hero-img" />
          </div>

          <div
            className="article-body"
            dangerouslySetInnerHTML={{ __html: newsItem.content }}
          />

          <div className="article-footer">
            <Button
              variant="outline"
              size="sm"
              icon={<Share2 size={16} />}
              onClick={() => alert('Ссылка на новость скопирована в буфер обмена!')}
            >
              Поделиться новостью
            </Button>
          </div>
        </Container>
      </article>

      {/* RELATED NEWS */}
      <section className="section-padding bg-alt">
        <Container>
          <h3 className="related-news-title">Другие новости лицея</h3>
          <div className="news-grid">
            {relatedNews.map((n) => (
              <NewsCard key={n.id} news={n} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
};
