import React from 'react';
import { Clock, MapPin, Tag } from 'lucide-react';
import { EventItem } from '../../types';
import { Card } from '../common/Card';
import './EventCard.css';

interface EventCardProps {
  event: EventItem;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  return (
    <Card padding="none" className="event-card">
      <div className="event-card-date-badge">
        <span className="date-day">{event.day}</span>
        <span className="date-month">{event.month}</span>
      </div>
      <div className="event-card-content">
        <div className="event-card-meta">
          <span className="event-category"><Tag size={13} /> {event.category}</span>
          <span className="event-time"><Clock size={13} /> {event.time}</span>
        </div>
        <h3 className="event-title">{event.title}</h3>
        <p className="event-desc">{event.description}</p>
        <div className="event-location">
          <MapPin size={15} />
          <span>{event.location}</span>
        </div>
      </div>
    </Card>
  );
};
