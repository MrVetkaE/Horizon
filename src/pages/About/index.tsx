import React from 'react';
import {
  BookOpen,
  UserCheck,
  Zap,
  ShieldCheck,
  Award,
  Phone,
  Mail,
  Clock,
  Sparkles
} from 'lucide-react';
import { Container } from '../../components/common/Container';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Card } from '../../components/common/Card';
import { Reveal } from '../../components/common/Reveal';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { HISTORY_TIMELINE, SCHOOL_VALUES, ADMINISTRATION, ACHIEVEMENTS } from '../../data/aboutData';
import './About.css';

export const AboutPage: React.FC = () => {
  const schoolPhotos = [
    {
      url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
      caption: 'Главный учебный корпус лицея'
    },
    {
      url: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80',
      caption: 'Цифровой STEM-кластер'
    },
    {
      url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80',
      caption: 'Современный спортивный зал'
    },
    {
      url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
      caption: 'Библиотека и медиатека'
    }
  ];

  const getValueIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen': return <BookOpen size={24} />;
      case 'UserCheck': return <UserCheck size={24} />;
      case 'Zap': return <Zap size={24} />;
      case 'ShieldCheck': return <ShieldCheck size={24} />;
      default: return <Sparkles size={24} />;
    }
  };

  return (
    <div className="about-page">
      {/* PAGE HEADER */}
      <section className="page-header">
        <Container>
          <Reveal animation="fade-down">
            <span className="badge badge-hero">О школе</span>
          </Reveal>
          <Reveal animation="fade-up" delay={100}>
            <h1 className="page-title">История, традиции и стремление к будущему</h1>
          </Reveal>
          <Reveal animation="fade-up" delay={200}>
            <p className="page-subtitle">
              Узнайте больше о наших академических стандартах, руководстве и ценностях, сформированных более чем за 25 лет успешной работы.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* QUICK STATS STRIP */}
      <section className="stats-strip">
        <Container>
          <div className="stats-grid">
            {SCHOOL_INFO.stats.map((stat, idx) => (
              <Reveal key={idx} animation="zoom-in" delay={idx * 100}>
                <div className="stat-card">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                  {stat.sublabel && <div className="stat-sublabel">{stat.sublabel}</div>}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* MISSION & VALUES */}
      <section className="section-padding">
        <Container>
          <Reveal animation="fade-up">
            <SectionTitle
              badge="Философия"
              title="Миссия и ключевые ценности"
              subtitle="Каждая деталь в образовательном процессе лицея направлена на создание успешного будущего для наших учеников."
            />
          </Reveal>
          <div className="values-grid">
            {SCHOOL_VALUES.map((val, idx) => (
              <Reveal key={idx} animation="fade-up" delay={idx * 120}>
                <Card className="value-card">
                  <div className="value-icon">{getValueIcon(val.icon)}</div>
                  <h3 className="value-title">{val.title}</h3>
                  <p className="value-desc">{val.description}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* HISTORY TIMELINE */}
      <section className="section-padding bg-alt">
        <Container>
          <Reveal animation="fade-up">
            <SectionTitle
              badge="Летопись"
              title="История нашего лицея"
              subtitle="Этапы становления ведущего образовательного учреждения."
            />
          </Reveal>
          <div className="timeline-container">
            {HISTORY_TIMELINE.map((item, idx) => (
              <Reveal key={idx} animation="fade-right" delay={idx * 150}>
                <div className="timeline-item">
                  <div className="timeline-badge">{item.year}</div>
                  <div className="timeline-content">
                    <h3 className="timeline-title">{item.title}</h3>
                    <p className="timeline-desc">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="section-padding">
        <Container>
          <Reveal animation="fade-up">
            <SectionTitle
              badge="Наши успехи"
              title="Достижения и награды"
              subtitle="Признание наших методик на федеральном и региональном уровне."
            />
          </Reveal>
          <div className="achievements-grid">
            {ACHIEVEMENTS.map((ach, idx) => (
              <Reveal key={ach.id} animation="zoom-in" delay={idx * 150}>
                <Card className="achievement-card">
                  <div className="ach-badge"><Award size={16} /> {ach.badge}</div>
                  <div className="ach-year">{ach.year}</div>
                  <h3 className="ach-title">{ach.title}</h3>
                  <p className="ach-desc">{ach.description}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ADMINISTRATION */}
      <section className="section-padding bg-alt">
        <Container>
          <Reveal animation="fade-up">
            <SectionTitle
              badge="Руководство"
              title="Администрация лицея"
              subtitle="Команда профессиональных управленцев и педагогов."
            />
          </Reveal>
          <div className="admin-grid">
            {ADMINISTRATION.map((admin, idx) => (
              <Reveal key={admin.id} animation="fade-up" delay={idx * 150}>
                <Card padding="none" className="admin-card">
                  <div className="admin-photo-wrap">
                    <img src={admin.photo} alt={admin.name} className="admin-photo" />
                  </div>
                  <div className="admin-info">
                    <h3 className="admin-name">{admin.name}</h3>
                    <p className="admin-role">{admin.role}</p>
                    <div className="admin-contacts">
                      <div className="admin-contact-item">
                        <Phone size={14} /> <span>{admin.phone}</span>
                      </div>
                      <div className="admin-contact-item">
                        <Mail size={14} /> <a href={`mailto:${admin.email}`}>{admin.email}</a>
                      </div>
                      <div className="admin-contact-item">
                        <Clock size={14} /> <span>{admin.hours}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* OFFICIAL DOCUMENTS */}
      <section className="section-padding bg-alt">
        <Container>
          <Reveal animation="fade-up">
            <SectionTitle
              badge="Сведения об организации"
              title="Официальные документы и акты"
              subtitle="Документы лицея в соответствии со статьей 29 Федерального закона «Об образовании в РФ»."
            />
          </Reveal>
          <div className="documents-grid">
            {SCHOOL_INFO.documents.map((doc, idx) => (
              <Reveal key={idx} animation="fade-up" delay={idx * 100}>
                <Card className="document-card">
                  <div className="doc-icon">📄</div>
                  <div className="doc-info">
                    <h4 className="doc-title">{doc.title}</h4>
                    <span className="doc-date">Дата обновления: {doc.date}</span>
                  </div>
                  <button className="doc-download-btn" title="Скачать документ">
                    Скачать
                  </button>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* PHOTO GALLERY */}
      <section className="section-padding">
        <Container>
          <Reveal animation="fade-up">
            <SectionTitle
              badge="Галерея"
              title="Жизнь и инфраструктура лицея"
              subtitle="Посмотрите, в каких условиях учатся наши лицеисты."
            />
          </Reveal>
          <div className="gallery-grid">
            {schoolPhotos.map((photo, idx) => (
              <Reveal key={idx} animation="zoom-in" delay={idx * 100}>
                <div className="gallery-item">
                  <img src={photo.url} alt={photo.caption} className="gallery-img" />
                  <div className="gallery-overlay">
                    <span className="gallery-caption">{photo.caption}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
};
