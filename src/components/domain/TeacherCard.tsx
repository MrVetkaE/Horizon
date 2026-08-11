import React from 'react';
import { Mail, BookOpen, Award } from 'lucide-react';
import { Teacher } from '../../types';
import { Card } from '../common/Card';
import './TeacherCard.css';

interface TeacherCardProps {
  teacher: Teacher;
  onSelect?: (teacher: Teacher) => void;
}

export const TeacherCard: React.FC<TeacherCardProps> = ({ teacher, onSelect }) => {
  return (
    <Card padding="none" className="teacher-card" onClick={() => onSelect && onSelect(teacher)}>
      <div className="teacher-card-avatar-wrap">
        <img src={teacher.photo} alt={teacher.name} className="teacher-card-avatar" loading="lazy" />
        <span className="teacher-card-subject-tag">{teacher.subject}</span>
      </div>
      <div className="teacher-card-content">
        <h3 className="teacher-card-name">{teacher.name}</h3>
        <p className="teacher-card-role">{teacher.role}</p>
        
        <div className="teacher-card-details">
          <div className="detail-row">
            <Award size={16} className="detail-icon" />
            <span>Стаж: <strong>{teacher.experience}</strong></span>
          </div>
          <div className="detail-row">
            <BookOpen size={16} className="detail-icon" />
            <span>{teacher.education}</span>
          </div>
        </div>

        <p className="teacher-card-bio">{teacher.bio}</p>

        {teacher.email && (
          <a href={`mailto:${teacher.email}`} className="teacher-card-email" onClick={(e) => e.stopPropagation()}>
            <Mail size={14} />
            <span>{teacher.email}</span>
          </a>
        )}
      </div>
    </Card>
  );
};
