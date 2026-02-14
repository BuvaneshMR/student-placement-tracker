import React from 'react';
import { Layers, Briefcase, CheckCircle, XCircle } from 'lucide-react';
import '../styles/Stats.css';

const StatCard = ({ title, value, icon: Icon, type }) => (
    <div className={`stat-card stat-${type}`}>
        <div className="stat-icon">
            <Icon size={24} />
        </div>
        <div className="stat-content">
            <span className="stat-value">{value}</span>
            <span className="stat-label">{title}</span>
        </div>
    </div>
);

const DashboardStats = ({ stats }) => {
    return (
        <div className="stats-container">
            <StatCard
                title="Total Applied"
                value={stats.applied}
                icon={Layers}
                type="primary"
            />
            <StatCard
                title="Interviews"
                value={stats.interview}
                icon={Briefcase}
                type="warning"
            />
            <StatCard
                title="Selected"
                value={stats.selected}
                icon={CheckCircle}
                type="success"
            />
            <StatCard
                title="Rejected"
                value={stats.rejected}
                icon={XCircle}
                type="danger"
            />
        </div>
    );
};

export default DashboardStats;
