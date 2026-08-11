import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, MapPin, Phone, Mail, Clock, ArrowRight, ShieldCheck, FileText } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { Container } from '../common/Container';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="footer-root">
      <div className="footer-main">
        <Container>
          <div className="footer-grid">
            {/* Col 1: About & Credentials */}
            <div className="footer-col brand-col">
              <Link to="/" className="footer-logo">
                <div className="footer-logo-icon">
                  <GraduationCap size={24} />
                </div>
                <span className="footer-logo-title">{SCHOOL_INFO.name}</span>
              </Link>
              <p className="footer-description">
                {SCHOOL_INFO.fullName}. Городское государственное общеобразовательное учреждение Останкинского района СВАО г. Москвы.
              </p>
              <div className="footer-credentials">
                <p><strong>ИНН:</strong> {SCHOOL_INFO.inn} | <strong>ОГРН:</strong> {SCHOOL_INFO.ogrn}</p>
                <p><strong>Лицензия:</strong> {SCHOOL_INFO.license}</p>
                <p><strong>Аккредитация:</strong> {SCHOOL_INFO.accreditation}</p>
              </div>
            </div>

            {/* Col 2: Fast Navigation */}
            <div className="footer-col">
              <h4 className="footer-heading">Разделы сайта</h4>
              <ul className="footer-links">
                <li><Link to="/"><ArrowRight size={12} /> Главная страница</Link></li>
                <li><Link to="/about"><ArrowRight size={12} /> Сведения об организации</Link></li>
                <li><Link to="/education"><ArrowRight size={12} /> Образовательные стандарты</Link></li>
                <li><Link to="/teachers"><ArrowRight size={12} /> Педагогический состав</Link></li>
                <li><Link to="/news"><ArrowRight size={12} /> Новости и объявления</Link></li>
                <li><Link to="/contacts"><ArrowRight size={12} /> Контакты и приёмная</Link></li>
              </ul>
            </div>

            {/* Col 3: Official Documents */}
            <div className="footer-col">
              <h4 className="footer-heading">Документы и ресурсы</h4>
              <ul className="footer-links">
                <li><a href="https://dnevnik.mos.ru" target="_blank" rel="noopener noreferrer"><FileText size={12} /> Электронный журнал МЭШ</a></li>
                <li><Link to="/about"><FileText size={12} /> Устав и лицензия лицея</Link></li>
                <li><Link to="/education"><FileText size={12} /> Учебный план 2025-2026</Link></li>
                <li><Link to="/contacts"><FileText size={12} /> Положение о приеме</Link></li>
                <li><a href="https://edu.mos.ru" target="_blank" rel="noopener noreferrer"><ShieldCheck size={12} /> Департамент образования Москвы</a></li>
              </ul>
            </div>

            {/* Col 4: Contacts */}
            <div className="footer-col">
              <h4 className="footer-heading">Приёмная комиссия</h4>
              <div className="footer-contact-list">
                <div className="footer-contact-item">
                  <MapPin size={18} className="contact-icon" />
                  <span>{SCHOOL_INFO.contacts.address}</span>
                </div>
                <div className="footer-contact-item">
                  <Phone size={18} className="contact-icon" />
                  <a href={`tel:${SCHOOL_INFO.contacts.phone}`}>{SCHOOL_INFO.contacts.phone}</a>
                </div>
                <div className="footer-contact-item">
                  <Mail size={18} className="contact-icon" />
                  <a href={`mailto:${SCHOOL_INFO.contacts.email}`}>{SCHOOL_INFO.contacts.email}</a>
                </div>
                <div className="footer-contact-item">
                  <Clock size={18} className="contact-icon" />
                  <span>{SCHOOL_INFO.contacts.workHours}</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Bottom Copyright */}
      <div className="footer-bottom">
        <Container className="footer-bottom-container">
          <p>© 1998–{new Date().getFullYear()} {SCHOOL_INFO.fullName}. Все права защищены.</p>
          <div className="footer-bottom-links">
            <Link to="/contacts">Политика обработки персональных данных</Link>
            <span>•</span>
            <Link to="/contacts">Карта сайта</Link>
          </div>
        </Container>
      </div>
    </footer>
  );
};
