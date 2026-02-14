import React from 'react';

const FilterBar = ({ currentFilter, onFilterChange }) => {
    const filters = ['All', 'Applied', 'Interview', 'Selected', 'Rejected'];

    const styles = {
        container: {
            display: 'flex',
            gap: '0.5rem',
            marginBottom: '1.5rem',
            flexWrap: 'wrap',
            paddingBottom: '0.5rem',
            borderBottom: '1px solid var(--border-color)'
        },
        button: (active) => ({
            padding: '0.5rem 1rem',
            borderRadius: '9999px',
            fontSize: '0.875rem',
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            border: active ? '1px solid var(--primary)' : '1px solid var(--border-color)',
            backgroundColor: active ? 'var(--primary)' : 'white',
            color: active ? 'white' : 'var(--text-secondary)',
            boxShadow: active ? '0 2px 4px rgba(99, 102, 241, 0.2)' : 'none'
        })
    };

    return (
        <div style={styles.container}>
            {filters.map(filter => (
                <button
                    key={filter}
                    onClick={() => onFilterChange(filter)}
                    style={styles.button(currentFilter === filter)}
                >
                    {filter}
                </button>
            ))}
        </div>
    );
};

export default FilterBar;
