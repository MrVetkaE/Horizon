import React, { useState } from 'react';
import {
  BookOpen,
  GraduationCap,
  Award,
  Code,
  Activity,
  Cpu,
  Globe,
  Clock,
  CheckCircle2,
  Calendar,
  Sparkles
} from 'lucide-react';
import { Container } from '../../components/common/Container';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Card } from '../../components/common/Card';
import { Reveal } from '../../components/common/Reveal';
import { EDUCATIONAL_PROGRAMS, STUDY_DIRECTIONS, EXTRACURRICULAR_ACTIVITIES } from '../../data/educationData';
import './Education.css';

export const EducationPage: React.FC = () => {
  const [selectedDirection, setSelectedDirection] = useState<string>(STUDY_DIRECTIONS[0].id);

  const activeDirection = STUDY_DIRECTIONS.find(d => d.id === selectedDirection) || STUDY_DIRECTIONS[0];

  const getProgramIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen': return <BookOpen size={28} />;
      case 'GraduationCap': return <GraduationCap size={28} />;
      case 'Award': return <Award size={28} />;
      default: return <BookOpen size={28} />;
    }
  };

  const getDirectionIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code': return <Code size={24} />;
      case 'Activity': return <Activity size={24} />;
      case 'Cpu': return <Cpu size={24} />;
      case 'Globe': return <Globe size={24} />;
      default: return <Sparkles size={24} />;
    }
  };

  return (
    <div className="education-page">
      {/* PAGE HEADER */}
      <section className="page-header">
        <Container>
          <Reveal animation="fade-down">
            <span className="badge badge-hero">Образовательный процесс</span>
          </Reveal>
          <Reveal animation="fade-up" delay={100}>
            <h1 className="page-title">Фундаментальные знания и современный подход</h1>
          </Reveal>
          <Reveal animation="fade-up" delay={200}>
            <p className="page-subtitle">
              Программы лицея разработаны в соответствии с ФГОС нового поколения и углубленными академическими стандартами.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* EDUCATIONAL STAGES / PROGRAMS */}
      <section className="section-padding">
        <Container>
          <Reveal animation="fade-up">
            <SectionTitle
              badge="Уровни обучения"
              title="Образовательные программы лицея"
              subtitle="Преемственность обучения от 1-го до 11-го класса для всестороннего развития талантов."
            />
          </Reveal>
          <div className="programs-grid">
            {EDUCATIONAL_PROGRAMS.map((prog, idx) => (
              <Reveal key={prog.id} animation="fade-up" delay={idx * 150}>
                <Card className="program-card">
                  <div className="program-header">
                    <div className="program-icon-wrap">{getProgramIcon(prog.iconName)}</div>
                    <span className="program-grades">{prog.grades}</span>
                  </div>
                  <h3 className="program-title">{prog.title}</h3>
                  <p className="program-focus"><strong>Фокус:</strong> {prog.focus}</p>
                  <p className="program-desc">{prog.description}</p>
                  
                  <h4 className="features-heading">Особенности программы:</h4>
                  <ul className="program-features-list">
                    {prog.features.map((feat, fIdx) => (
                      <li key={fIdx}>
                        <CheckCircle2 size={16} className="feature-icon" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* STUDY DIRECTIONS / INTERACTIVE PROFILES */}
      <section className="section-padding bg-alt">
        <Container>
          <Reveal animation="fade-up">
            <SectionTitle
              badge="Профили 10–11 классов"
              title="Учебные направления и специализации"
              subtitle="Выберите направление для глубокого погружения в будущую профессию."
            />
          </Reveal>

          <Reveal animation="zoom-in" delay={100}>
            <div className="direction-tabs">
              {STUDY_DIRECTIONS.map((dir) => (
                <button
                  key={dir.id}
                  className={`direction-tab-btn ${selectedDirection === dir.id ? 'active' : ''}`}
                  onClick={() => setSelectedDirection(dir.id)}
                >
                  {getDirectionIcon(dir.iconName)}
                  <span>{dir.title}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal animation="fade-up" delay={200}>
            <Card padding="lg" className="direction-detail-card">
              <div className="direction-detail-grid">
                <div className="direction-detail-content">
                  <div className="direction-badge" style={{ backgroundColor: activeDirection.color }}>
                    {getDirectionIcon(activeDirection.iconName)}
                    <span>Специализированный профиль</span>
                  </div>
                  <h3 className="direction-detail-title">{activeDirection.title}</h3>
                  <p className="direction-detail-desc">{activeDirection.description}</p>

                  <div className="direction-subjects-block">
                    <h4>Профильные предметы:</h4>
                    <div className="subjects-tags-row">
                      {activeDirection.subjects.map((subj, idx) => (
                        <span key={idx} className="subject-tag">{subj}</span>
                      ))}
                    </div>
                  </div>

                  <div className="partners-block">
                    <h4>ВУЗы и индустриальные партнеры:</h4>
                    <div className="partners-list">
                      {activeDirection.partners.map((partner, idx) => (
                        <span key={idx} className="partner-badge">🎓 {partner}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="direction-detail-visual">
                  <div className="direction-stat-box">
                    <div className="stat-big">100%</div>
                    <div className="stat-label">Практические лабораторные часы</div>
                  </div>
                  <div className="direction-stat-box alt">
                    <div className="stat-big">95+</div>
                    <div className="stat-label">Средний балл профильного ЕГЭ</div>
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>
        </Container>
      </section>

      {/* SCHEDULE & STUDY PROCESS */}
      <section className="section-padding">
        <Container>
          <Reveal animation="fade-up">
            <SectionTitle
              badge="Организация учебы"
              title="Расписание и учебный процесс"
              subtitle="Комфортный режим дня для продуктивного усвоения знаний без переутомления."
            />
          </Reveal>
          <div className="schedule-grid">
            <Reveal animation="fade-right" delay={150}>
              <Card className="schedule-card">
                <div className="schedule-card-header">
                  <Clock size={24} className="sch-icon" />
                  <h3>Режим уроков и звонков</h3>
                </div>
                <ul className="schedule-list">
                  <li><span>1 урок:</span> <strong>08:30 – 09:15</strong></li>
                  <li><span>2 урок:</span> <strong>09:30 – 10:15</strong></li>
                  <li><span>3 урок (Обед 1-4 кл):</span> <strong>10:35 – 11:20</strong></li>
                  <li><span>4 урок (Обед 5-11 кл):</span> <strong>11:40 – 12:25</strong></li>
                  <li><span>5 урок:</span> <strong>12:45 – 13:30</strong></li>
                  <li><span>6 урок:</span> <strong>13:45 – 14:30</strong></li>
                  <li><span>Внеурочная деятельность:</span> <strong>15:00 – 18:30</strong></li>
                </ul>
              </Card>
            </Reveal>

            <Reveal animation="fade-left" delay={250}>
              <Card className="schedule-card">
                <div className="schedule-card-header">
                  <Calendar size={24} className="sch-icon" />
                  <h3>Учебный календарь и каникулы</h3>
                </div>
                <div className="calendar-info">
                  <p>Обучение организовано по <strong>триместровой системе</strong> (5 недель учебы — 1 неделя каникул):</p>
                  <ul className="schedule-list alt">
                    <li><span>Осенние каникулы:</span> <strong>Октябрь & Ноябрь</strong></li>
                    <li><span>Зимние каникулы:</span> <strong>Новогодние & Февраль</strong></li>
                    <li><span>Весенние каникулы:</span> <strong>Апрель</strong></li>
                    <li><span>Летние каникулы:</span> <strong>Июнь – Август</strong></li>
                  </ul>
                </div>
              </Card>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* EXTRACURRICULAR ACTIVITIES */}
      <section className="section-padding bg-alt">
        <Container>
          <Reveal animation="fade-up">
            <SectionTitle
              badge="Дополнительное образование"
              title="Кружки, секции и клубы"
              subtitle="Развитие творческого, спортивного и технического потенциала лицеистов."
            />
          </Reveal>
          <div className="extra-grid">
            {EXTRACURRICULAR_ACTIVITIES.map((extra, idx) => (
              <Reveal key={extra.id} animation="fade-up" delay={idx * 120}>
                <Card padding="none" className="extra-card">
                  <div className="extra-img-wrap">
                    <img src={extra.image} alt={extra.name} className="extra-img" />
                    <span className="extra-category">{extra.category}</span>
                  </div>
                  <div className="extra-body">
                    <span className="extra-age">👥 {extra.ageGroup}</span>
                    <h3 className="extra-name">{extra.name}</h3>
                    <p className="extra-desc">{extra.description}</p>
                    <div className="extra-schedule">
                      <Clock size={14} />
                      <span>{extra.schedule}</span>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
};
