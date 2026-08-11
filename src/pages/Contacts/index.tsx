import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  MessageSquare
} from 'lucide-react';
import { Container } from '../../components/common/Container';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import './Contacts.css';

const sendTelegramMessage = async (text: string) => {
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text })
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      console.error('Contact request failed:', data);
    }
  } catch (error) {
    console.error('Contact request error:', error);
  }
};

export const ContactsPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Общие вопросы',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState<string | null>(SCHOOL_INFO.faqs[0].id);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    const message = [
      '💬 Новое сообщение из формы обратной связи',
      `👤 Имя: ${formData.name}`,
      `📞 Телефон: ${formData.phone}`,
      `📧 Email: ${formData.email || 'не указан'}`,
      `🧭 Тема: ${formData.subject}`,
      `✍️ Сообщение: ${formData.message || 'не указано'}`
    ].join('\n');

    await sendTelegramMessage(message);
    setSubmitted(true);
  };

  const toggleFaq = (id: string) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  return (
    <div className="contacts-page">
      {/* PAGE HEADER */}
      <section className="page-header">
        <Container>
          <span className="badge badge-hero">Связь с нами</span>
          <h1 className="page-title">Контакты и приёмная комиссия</h1>
          <p className="page-subtitle">
            Мы всегда открыты для общения с родителями, абитуриентами и партнерами лицея.
          </p>
        </Container>
      </section>

      {/* CONTACT INFO CARDS */}
      <section className="section-padding">
        <Container>
          <div className="contacts-cards-grid">
            <Card className="contact-info-card">
              <div className="card-icon-wrap"><MapPin size={24} /></div>
              <h3>Наш адрес</h3>
              <p>{SCHOOL_INFO.contacts.address}</p>
              <span className="card-note">Главный учебный корпус & Приемная</span>
            </Card>

            <Card className="contact-info-card">
              <div className="card-icon-wrap"><Phone size={24} /></div>
              <h3>Телефоны</h3>
              <p><a href={`tel:${SCHOOL_INFO.contacts.phone}`}>{SCHOOL_INFO.contacts.phone}</a></p>
              <p><a href={`tel:${SCHOOL_INFO.contacts.phoneSecondary}`}>{SCHOOL_INFO.contacts.phoneSecondary}</a></p>
              <span className="card-note">Секретариат и приемная директора</span>
            </Card>

            <Card className="contact-info-card">
              <div className="card-icon-wrap"><Mail size={24} /></div>
              <h3>Электронная почта</h3>
              <p><a href={`mailto:${SCHOOL_INFO.contacts.email}`}>{SCHOOL_INFO.contacts.email}</a></p>
              <p><a href={`mailto:${SCHOOL_INFO.contacts.admissionsEmail}`}>{SCHOOL_INFO.contacts.admissionsEmail}</a></p>
              <span className="card-note">Отвечаем в течение 24 часов</span>
            </Card>

            <Card className="contact-info-card">
              <div className="card-icon-wrap"><Clock size={24} /></div>
              <h3>Режим работы</h3>
              <p>{SCHOOL_INFO.contacts.workHours}</p>
              <span className="card-note">Прием директора: {SCHOOL_INFO.contacts.principalHours}</span>
            </Card>
          </div>
        </Container>
      </section>

      {/* FEEDBACK FORM & MAP */}
      <section className="section-padding bg-alt">
        <Container>
          <div className="form-map-grid">
            {/* Feedback Form */}
            <Card padding="lg" className="feedback-form-card">
              <div className="form-header">
                <MessageSquare size={26} className="form-header-icon" />
                <div>
                  <h2 className="form-title">Форма обратной связи</h2>
                  <p className="form-subtitle">Задайте вопрос или запишитесь на экскурсию</p>
                </div>
              </div>

              {submitted ? (
                <div className="form-success-state animate-fade-in">
                  <CheckCircle2 size={54} className="success-icon" />
                  <h3>Ваше сообщение успешно отправлено!</h3>
                  <p>Наш администратор свяжется с вами по указанному телефону в ближайшее время.</p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', phone: '', email: '', subject: 'Общие вопросы', message: '' });
                    }}
                  >
                    Отправить еще одно сообщение
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contacts-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Ваше имя *</label>
                      <input
                        id="name"
                        type="text"
                        required
                        placeholder="Иван Иванов"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Телефон для связи *</label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        placeholder="+7 (999) 000-00-00"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email">Электронная почта</label>
                      <input
                        id="email"
                        type="email"
                        placeholder="example@mail.ru"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="subject">Тема обращения</label>
                      <select
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="form-input"
                      >
                        <option>Поступление в 1-й класс</option>
                        <option>Поступление в 10-й профильный класс</option>
                        <option>Запись на экскурсию</option>
                        <option>Вопросы к директору</option>
                        <option>Общие вопросы</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Ваше сообщение</label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Напишите интересующий вас вопрос..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="form-input textarea"
                    />
                  </div>

                  <Button type="submit" variant="primary" size="lg" icon={<Send size={18} />} fullWidth>
                    Отправить обращение
                  </Button>
                </form>
              )}
            </Card>

            {/* Interactive Map Visual */}
            <div className="map-visual-card">
              <div className="map-header">
                <h3>Как к нам проехать</h3>
                <p>Москва, ул. Академика Королева, д. 15 (м. ВДНХ / м. Академика Королева)</p>
              </div>
              <div className="map-placeholder">
                <div className="map-pin-pulse">
                  <MapPin size={36} className="pin-icon" />
                  <span className="pin-label">{SCHOOL_INFO.name}</span>
                </div>
                <div className="map-routes-info">
                  <p>🚍 <strong>Автобусы:</strong> №11, №24, №85 до остановки «Улица Академика Королева»</p>
                  <p>🚇 <strong>Метро:</strong> Станция «ВДНХ» (10 минут пешком через сквер)</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ ACCORDION */}
      <section className="section-padding">
        <Container size="narrow">
          <SectionTitle
            badge="Частые вопросы"
            title="Вопросы и ответы (FAQ)"
            subtitle="Ответы на самые распространенные вопросы родителей и поступивших учеников."
          />
          <div className="faq-accordion">
            {SCHOOL_INFO.faqs.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div key={faq.id} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button className="faq-question-btn" onClick={() => toggleFaq(faq.id)}>
                    <span className="faq-q-text"><HelpCircle size={18} className="q-icon" /> {faq.question}</span>
                    <ChevronDown size={18} className={`arrow-icon ${isOpen ? 'rotate' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="faq-answer-body animate-fade-in">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </div>
  );
};
