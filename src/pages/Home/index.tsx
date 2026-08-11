import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Award,
  Users,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  GraduationCap,
  Star,
  Compass
} from 'lucide-react';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Reveal } from '../../components/common/Reveal';
import { NewsCard } from '../../components/domain/NewsCard';
import { EventCard } from '../../components/domain/EventCard';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { MOCK_NEWS } from '../../data/newsData';
import { MOCK_EVENTS } from '../../data/eventsData';
import './Home.css';

export const HomePage: React.FC = () => {
  const latestNews = MOCK_NEWS.slice(0, 3);
  const upcomingEvents = MOCK_EVENTS.slice(0, 3);

  const advantages = [
    {
      icon: <Award size={30} />,
      title: 'Высокое качество знаний',
      description: '98% наших выпускников ежегодно поступают на бюджетные места ведущих ВУЗов страны.'
    },
    {
      icon: <BookOpen size={30} />,
      title: 'Инновационные профили',
      description: 'IT-инженерный, медицинский и гуманитарный классы с практикой на кафедрах партнеров.'
    },
    {
      icon: <Users size={30} />,
      title: 'Сильный педколлектив',
      description: '85 педагогов, более 75% из которых имеют высшую квалификационную категорию.'
    },
    {
      icon: <ShieldCheck size={30} />,
      title: 'Безопасная среда',
      description: 'Замкнутый охраняемый периметр, видеонаблюдение, медицинский блок и поддержка.'
    }
  ];

  return (
    <div className="home-page">
      {/* HERO SECTION WITH ANIMATED AMBIENT BLOBS */}
      <section className="hero-section">
        <div className="bg-mesh-decor">
          <div className="blob-sphere blob-1"></div>
          <div className="blob-sphere blob-2"></div>
        </div>
        
        <Container>
          <div className="hero-grid">
            <div className="hero-content">
              <Reveal animation="fade-down" delay={100}>
                <span className="badge badge-hero animate-fade-in">
                  <Sparkles size={15} /> {SCHOOL_INFO.heroTag}
                </span>
              </Reveal>

              <Reveal animation="fade-up" delay={200}>
                <h1 className="hero-title">
                  Раскрываем потенциал каждого ученика в <span className="text-highlight">{SCHOOL_INFO.name}</span>
                </h1>
              </Reveal>

              <Reveal animation="fade-up" delay={300}>
                <p className="hero-subtitle">
                  {SCHOOL_INFO.slogan}. Фундаментальные знания, современные цифровые лаборатории и гармоничное развитие вашей личности.
                </p>
              </Reveal>

              <Reveal animation="fade-up" delay={400}>
                <div className="hero-cta-buttons">
                  <Link to="/about">
                    <Button variant="primary" size="lg" icon={<ArrowRight size={18} />}>
                      Узнать больше
                    </Button>
                  </Link>
                  <Link to="/contacts">
                    <Button variant="outline" size="lg">
                      Связаться с нами
                    </Button>
                  </Link>
                </div>
              </Reveal>

              {/* Dynamic Stats Row */}
              <Reveal animation="zoom-in" delay={500}>
                <div className="hero-stats-row glass-card">
                  {SCHOOL_INFO.stats.slice(0, 3).map((stat, idx) => (
                    <div key={idx} className="hero-stat-item">
                      <span className="stat-value">{stat.value}</span>
                      <span className="stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="hero-visual">
              <Reveal animation="zoom-in" delay={350}>
                <div className="hero-visual-frame">
                  <div className="hero-card-decoration"></div>
                  <img
                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80"
                    alt="Учащиеся Лицея Прогресс"
                    className="hero-image"
                  />
                  
                  {/* Floating Glowing Badge 1 */}
                  <div className="floating-badge animate-float">
                    <div className="floating-badge-icon">
                      <GraduationCap size={24} />
                    </div>
                    <div>
                      <div className="floating-badge-title">Топ-50 лицеев</div>
                      <div className="floating-badge-sub">по качеству образования</div>
                    </div>
                  </div>

                  {/* Floating Badge 2 */}
                  <div className="floating-badge-top animate-float" style={{ animationDelay: '-3s' }}>
                    <Star size={18} className="star-icon" />
                    <span>98% Поступление в ВУЗы</span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* QUICK ABOUT SECTION */}
      <section className="section-padding bg-alt">
        <Container>
          <div className="quick-about-grid">
            <Reveal animation="fade-right" delay={150}>
              <div className="quick-about-visual">
                <div className="visual-glow-backdrop"></div>
                <img
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"
                  alt="Учебный процесс в лицее"
                  className="rounded-img"
                />
              </div>
            </Reveal>

            <Reveal animation="fade-left" delay={250}>
              <div className="quick-about-content">
                <SectionTitle
                  badge="О лицее"
                  title="Школа, где хочется учиться и побеждать"
                  align="left"
                />
                <p className="text-body-lg">
                  Лицей «Прогресс» работает с {SCHOOL_INFO.foundingYear} года. Мы создали среду, в которой сочетаются дисциплина, академические стандарты и творческая свобода.
                </p>
                <ul className="quick-about-list">
                  <li><CheckCircle2 size={20} className="check-icon" /> Собственный цифровой STEM-кластер и 3D-лаборатории</li>
                  <li><CheckCircle2 size={20} className="check-icon" /> Сотрудничество с ведущими ВУЗами: МГУ, МФТИ, НИУ ВШЭ</li>
                  <li><CheckCircle2 size={20} className="check-icon" /> Более 25 бесплатных секций, клубов и проектных лабораторий</li>
                </ul>
                <div style={{ marginTop: '2rem' }}>
                  <Link to="/about">
                    <Button variant="secondary" icon={<ChevronRight size={16} />}>
                      Подробнее об истории и миссии
                    </Button>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* PRINCIPAL WELCOME BLOCK */}
      <section className="section-padding bg-white">
        <Container>
          <Reveal animation="zoom-in">
            <Card padding="lg" className="principal-quote-card">
              <div className="principal-quote-grid">
                <img
                  src={SCHOOL_INFO.principal.photo}
                  alt={SCHOOL_INFO.principal.name}
                  className="principal-avatar"
                />
                <div className="principal-quote-body">
                  <span className="badge badge-gold">Слово директору</span>
                  <blockquote className="principal-quote-text">
                    «{SCHOOL_INFO.principal.quote}»
                  </blockquote>
                  <div className="principal-author">
                    <h4 className="principal-name">{SCHOOL_INFO.principal.name}</h4>
                    <p className="principal-title">{SCHOOL_INFO.principal.title}</p>
                    <p className="principal-hours">Приемные часы: {SCHOOL_INFO.principal.hours}</p>
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>
        </Container>
      </section>

      {/* ADVANTAGES SECTION */}
      <section className="section-padding">
        <Container>
          <Reveal animation="fade-up">
            <SectionTitle
              badge="Наши преимущества"
              title="Почему родители и ученики выбирают нас"
              subtitle="Мы предлагаем комплексный подход к развитию личности, ориентированный на успешное будущее."
            />
          </Reveal>
          <div className="advantages-grid">
            {advantages.map((adv, idx) => (
              <Reveal key={idx} animation="fade-up" delay={idx * 120}>
                <Card className="advantage-card">
                  <div className="advantage-icon">{adv.icon}</div>
                  <h3 className="advantage-title">{adv.title}</h3>
                  <p className="advantage-desc">{adv.description}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* LATEST NEWS SECTION */}
      <section className="section-padding bg-alt">
        <Container>
          <div className="section-header-flex">
            <Reveal animation="fade-right">
              <SectionTitle
                badge="Пресс-центр"
                title="Последние новости школы"
                align="left"
              />
            </Reveal>
            <Reveal animation="fade-left">
              <Link to="/news">
                <Button variant="outline" size="sm" icon={<ArrowRight size={16} />}>
                  Все новости
                </Button>
              </Link>
            </Reveal>
          </div>
          <div className="news-grid">
            {latestNews.map((news, idx) => (
              <Reveal key={news.id} animation="fade-up" delay={idx * 150}>
                <NewsCard news={news} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* UPCOMING EVENTS SECTION */}
      <section className="section-padding">
        <Container>
          <div className="section-header-flex">
            <Reveal animation="fade-right">
              <SectionTitle
                badge="Календарь"
                title="Ближайшие события лицея"
                align="left"
              />
            </Reveal>
            <Reveal animation="fade-left">
              <Link to="/news">
                <Button variant="text" icon={<ArrowRight size={16} />}>
                  Смотреть все мероприятия
                </Button>
              </Link>
            </Reveal>
          </div>
          <div className="events-list-stack">
            {upcomingEvents.map((event, idx) => (
              <Reveal key={event.id} animation="fade-up" delay={idx * 120}>
                <EventCard event={event} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA BANNER */}
      <section className="cta-section">
        <Container>
          <Reveal animation="zoom-in">
            <div className="cta-banner">
              <div className="cta-content">
                <span className="cta-badge"><Compass size={14} /> Начните обучение</span>
                <h2 className="cta-title">Присоединяйтесь к семье Лицея «Прогресс»</h2>
                <p className="cta-subtitle">
                  Запишитесь на экскурсию по школе или получите подробную консультацию приемной комиссии уже сегодня.
                </p>
              </div>
              <div className="cta-buttons">
                <Link to="/contacts">
                  <Button variant="gold" size="lg" icon={<ArrowRight size={18} />}>
                    Подать заявку
                  </Button>
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
};
