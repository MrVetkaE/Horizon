import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { NewsItem } from '../../types';
import { Card } from '../common/Card';
import './NewsCard.css';

interface NewsCardProps {
  news: NewsItem;
}

export const NewsCard: React.FC<NewsCardProps> = ({ news }) => {
  return (
    <Card padding="none" className="news-card">
      <div className="news-card-image-wrap">
        <img src={news.image} alt={news.title} className="news-card-image" loading="lazy" />
        <span className="news-card-badge">{news.category}</span>
      </div>
      <div className="news-card-body">
        <div className="news-card-meta">
          <span className="meta-item"><Calendar size={14} /> {news.date}</span>
          {news.readTime && <span className="meta-item"><Clock size={14} /> {news.readTime}</span>}
        </div>
        <h3 className="news-card-title">{news.title}</h3>
        <p className="news-card-summary">{news.summary}</p>
        <Link to={`/news/${news.id}`} className="news-card-link">
          <span>Читать полностью</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </Card>
  );
};
