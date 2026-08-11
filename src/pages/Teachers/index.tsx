import React, { useState, useMemo } from 'react';
import { Search, Filter, GraduationCap, X } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { TeacherCard } from '../../components/domain/TeacherCard';
import { Card } from '../../components/common/Card';
import { MOCK_TEACHERS } from '../../data/teachersData';
import { Teacher } from '../../types';
import './Teachers.css';

export const TeachersPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalTeacher, setActiveModalTeacher] = useState<Teacher | null>(null);

  const categories = [
    { id: 'all', label: 'Все предметы' },
    { id: 'math', label: 'Математика' },
    { id: 'science', label: 'Естествознание (Физика/Химия)' },
    { id: 'humanities', label: 'Гуманитарные науки' },
    { id: 'it', label: 'Информатика & IT' },
    { id: 'foreign', label: 'Иностранные языки' },
    { id: 'art', label: 'Искусство & Дизайн' }
  ];

  const filteredTeachers = useMemo(() => {
    return MOCK_TEACHERS.filter((teacher) => {
      const matchesCategory = selectedCategory === 'all' || teacher.category === selectedCategory;
      const matchesQuery =
        teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        teacher.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        teacher.role.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="teachers-page">
      {/* PAGE HEADER */}
      <section className="page-header">
        <Container>
          <span className="badge badge-hero">Педагогический состав</span>
          <h1 className="page-title">Наши учителя — наша главная гордость</h1>
          <p className="page-subtitle">
            В лицее работают ученые, авторы учебников, эксперты ЕГЭ и вдохновляющие наставники.
          </p>
        </Container>
      </section>

      {/* FILTER & SEARCH BAR */}
      <section className="section-padding">
        <Container>
          <div className="filter-search-container">
            {/* Search Input */}
            <div className="search-input-wrap">
              <Search size={20} className="search-icon" />
              <input
                type="text"
                placeholder="Поиск по имени или предмету..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              {searchQuery && (
                <button className="clear-search-btn" onClick={() => setSearchQuery('')}>
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Subject Filter Pills */}
            <div className="filter-pills-row">
              <span className="filter-label"><Filter size={16} /> Фильтр:</span>
              <div className="pills-scroll">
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
            </div>
          </div>

          {/* TEACHERS GRID */}
          {filteredTeachers.length > 0 ? (
            <div className="teachers-grid">
              {filteredTeachers.map((teacher) => (
                <TeacherCard
                  key={teacher.id}
                  teacher={teacher}
                  onSelect={(t) => setActiveModalTeacher(t)}
                />
              ))}
            </div>
          ) : (
            <Card className="empty-state-card">
              <GraduationCap size={48} className="empty-icon" />
              <h3>Преподаватели не найдены</h3>
              <p>Попробуйте изменить параметры поиска или выбрать другой предметный фильтр.</p>
              <button
                className="filter-pill active"
                style={{ marginTop: '1rem' }}
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
              >
                Сбросить фильтры
              </button>
            </Card>
          )}
        </Container>
      </section>

      {/* DETAILED TEACHER MODAL */}
      {activeModalTeacher && (
        <div className="teacher-modal-backdrop" onClick={() => setActiveModalTeacher(null)}>
          <div className="teacher-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setActiveModalTeacher(null)}>
              <X size={20} />
            </button>
            <div className="modal-grid">
              <img
                src={activeModalTeacher.photo}
                alt={activeModalTeacher.name}
                className="modal-photo"
              />
              <div className="modal-info">
                <span className="badge badge-secondary">{activeModalTeacher.subject}</span>
                <h2 className="modal-name">{activeModalTeacher.name}</h2>
                <p className="modal-role">{activeModalTeacher.role}</p>

                <div className="modal-meta">
                  <p><strong>Педагогический стаж:</strong> {activeModalTeacher.experience}</p>
                  <p><strong>Образование:</strong> {activeModalTeacher.education}</p>
                  {activeModalTeacher.email && (
                    <p><strong>Email:</strong> <a href={`mailto:${activeModalTeacher.email}`}>{activeModalTeacher.email}</a></p>
                  )}
                </div>

                <div className="modal-bio-block">
                  <h4>О преподавателе:</h4>
                  <p>{activeModalTeacher.bio}</p>
                </div>

                {activeModalTeacher.awards && activeModalTeacher.awards.length > 0 && (
                  <div className="modal-awards-block">
                    <h4>Награды и достижения:</h4>
                    <ul>
                      {activeModalTeacher.awards.map((award, idx) => (
                        <li key={idx}>🏆 {award}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
