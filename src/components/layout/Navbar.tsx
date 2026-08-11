import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { GraduationCap, Menu, X, Phone, ArrowRight, ExternalLink, ShieldCheck } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import './Navbar.css';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/', label: 'Главная' },
    { path: '/about', label: 'О лицее' },
    { path: '/education', label: 'Образование' },
    { path: '/teachers', label: 'Педагоги' },
    { path: '/news', label: 'Новости' },
    { path: '/contacts', label: 'Контакты' },
  ];

  return (
    <header className={`navbar-header ${scrolled ? 'scrolled' : ''}`}>
      {/* Official Government Top Info Bar */}
      <div className="navbar-topbar">
        <Container className="topbar-container">
          <div className="topbar-left">
            <span className="topbar-item"><ShieldCheck size={13} className="inline-icon" /> {SCHOOL_INFO.heroTag}</span>
            <span className="topbar-divider">|</span>
            <span className="topbar-item">📍 {SCHOOL_INFO.contacts.address}</span>
          </div>
          <div className="topbar-right">
            <a
              href="https://dnevnik.mos.ru"
              target="_blank"
              rel="noopener noreferrer"
              className="topbar-mesh-link"
              title="Электронный дневник МЭШ"
            >
              <ExternalLink size={12} />
              <span>Электронный журнал МЭШ</span>
            </a>
            <span className="topbar-divider">|</span>
            <a href={`tel:${SCHOOL_INFO.contacts.phone}`} className="topbar-phone">
              <Phone size={13} />
              <span>{SCHOOL_INFO.contacts.phone}</span>
            </a>
          </div>
        </Container>
      </div>

      {/* Main Navigation */}
      <div className="navbar-main">
        <Container className="navbar-container">
          <Link to="/" className="navbar-logo">
            <div className="logo-icon-wrap">
              <GraduationCap size={28} className="logo-icon" />
            </div>
            <div className="logo-text-group">
              <span className="logo-title">{SCHOOL_INFO.name}</span>
              <span className="logo-subtitle">Государственное лицейское образование</span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="navbar-nav desktop-only">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                end={link.path === '/'}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Call/Contact CTA */}
          <div className="navbar-actions desktop-only">
            <Link to="/contacts">
              <Button variant="primary" size="sm" icon={<ArrowRight size={14} />}>
                Приемная
              </Button>
            </Link>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <button
            className="mobile-toggle-btn mobile-only"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Переключить меню"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </Container>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="mobile-drawer animate-fade-in">
          <div className="mobile-drawer-body">
            <nav className="mobile-nav">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}
                  end={link.path === '/'}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="mobile-drawer-footer">
              <a
                href="https://dnevnik.mos.ru"
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-mesh-btn"
              >
                <ExternalLink size={16} />
                <span>Электронный дневник МЭШ</span>
              </a>
              <a href={`tel:${SCHOOL_INFO.contacts.phone}`} className="mobile-phone-btn">
                <Phone size={16} />
                <span>{SCHOOL_INFO.contacts.phone}</span>
              </a>
              <Link to="/contacts" className="mobile-cta-wrap">
                <Button variant="primary" fullWidth icon={<ArrowRight size={16} />}>
                  Связаться с приемной
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
