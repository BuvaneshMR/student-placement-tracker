import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import DashboardStats from './components/DashboardStats';
import PlacementForm from './components/PlacementForm';
import FilterBar from './components/FilterBar';
import PlacementCard from './components/PlacementCard';
import './styles/App.css';

function App() {
  // Initialize state from localStorage or empty array
  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem('placementEntries');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [filter, setFilter] = useState('All');

  // Persist to localStorage whenever entries change
  useEffect(() => {
    localStorage.setItem('placementEntries', JSON.stringify(entries));
  }, [entries]);

  // Derived state: Statistics
  const stats = useMemo(() => {
    return entries.reduce((acc, entry) => {
      acc.applied += entry.status === 'Applied' ? 1 : 0;
      acc.interview += entry.status === 'Interview' ? 1 : 0;
      acc.selected += entry.status === 'Selected' ? 1 : 0;
      acc.rejected += entry.status === 'Rejected' ? 1 : 0;
      return acc;
    }, { applied: 0, interview: 0, selected: 0, rejected: 0 });
  }, [entries]);

  // Derived state: Filtered Entries
  const filteredEntries = useMemo(() => {
    if (filter === 'All') return entries;
    return entries.filter(entry => entry.status === filter);
  }, [entries, filter]);

  // Handlers
  const addEntry = (newEntry) => {
    setEntries(prev => [newEntry, ...prev]);
  };

  const deleteEntry = (id) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      setEntries(prev => prev.filter(entry => entry.id !== id));
    }
  };

  return (
    <div className="app-wrapper">
      <Navbar />

      <main className="app-container">
        <DashboardStats stats={stats} />

        <div className="content-grid">
          <PlacementForm onAddEntry={addEntry} />

          <div>
            <FilterBar currentFilter={filter} onFilterChange={setFilter} />

            <div className="entries-grid-container">
              {filteredEntries.length > 0 ? (
                filteredEntries.map(entry => (
                  <PlacementCard
                    key={entry.id}
                    entry={entry}
                    onDelete={deleteEntry}
                  />
                ))
              ) : (
                <div className="empty-state">
                  <p>No entries found. Start by adding a new application!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
