import React, { useState } from 'react';
import { PlusCircle, Building, Briefcase, Calendar, CheckCircle } from 'lucide-react';
import '../styles/Form.css';

const PlacementForm = ({ onAddEntry }) => {
    const [formData, setFormData] = useState({
        company: '',
        role: '',
        status: 'Applied',
        date: new Date().toISOString().split('T')[0]
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.company || !formData.role) return;

        onAddEntry({
            ...formData,
            id: crypto.randomUUID(),
            date: new Date(formData.date).toISOString() // Normalize date
        });

        // Reset form
        setFormData({
            company: '',
            role: '',
            status: 'Applied',
            date: new Date().toISOString().split('T')[0]
        });
    };

    return (
        <div className="placement-form-card">
            <div className="form-header">
                <h2><PlusCircle size={20} className="text-primary" /> Add New Entry</h2>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="form-grid">
                    <div className="form-group">
                        <label className="form-label" htmlFor="company">Company Name</label>
                        <div className="input-with-icon">
                            <input
                                type="text"
                                id="company"
                                name="company"
                                className="form-input"
                                placeholder="e.g. Google, Amazon"
                                value={formData.company}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="role">Role</label>
                        <input
                            type="text"
                            id="role"
                            name="role"
                            className="form-input"
                            placeholder="e.g. SDE Intern"
                            value={formData.role}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="status">Status</label>
                        <select
                            id="status"
                            name="status"
                            className="form-select"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            <option value="Applied">Applied</option>
                            <option value="Interview">Interview</option>
                            <option value="Selected">Selected</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="date">Date</label>
                        <input
                            type="date"
                            id="date"
                            name="date"
                            className="form-input"
                            value={formData.date}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                        <PlusCircle size={18} /> Add Entry
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PlacementForm;
