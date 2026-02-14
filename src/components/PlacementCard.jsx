import React from 'react';
import { Trash2, Calendar, Briefcase, Building2 } from 'lucide-react';
import '../styles/Card.css';

const PlacementCard = ({ entry, onDelete }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case 'Applied': return 'status-applied';
      case 'Interview': return 'status-interview';
      case 'Selected': return 'status-selected';
      case 'Rejected': return 'status-rejected';
      default: return '';
    }
  };

  return (
    <div className="placement-card">
      <div>
        <div className="card-header">
          <div>
            <h3 className="company-name">{entry.company}</h3>
            <div className="role-title">
              <Briefcase size={14} style={{ display: 'inline', marginRight: '4px' }} />
              {entry.role}
            </div>
          </div>
          <span className={`status-badge ${getStatusClass(entry.status)}`}>
            {entry.status}
          </span>
        </div>
      </div>
      
      <div className="card-footer">
        <span className="date-text">
          <Calendar size={14} />
          {new Date(entry.date).toLocaleDateString()}
        </span>
        <button 
          className="delete-btn" 
          onClick={() => onDelete(entry.id)}
          aria-label="Delete entry"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default PlacementCard;
