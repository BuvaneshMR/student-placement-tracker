import React from 'react';
import { Briefcase } from 'lucide-react';

const Navbar = () => {
    const styles = {
        header: {
            backgroundColor: 'white',
            borderBottom: '1px solid var(--border-color)',
            padding: '1rem 0',
            marginBottom: '2rem',
            position: 'sticky',
            top: 0,
            zIndex: 10,
            boxShadow: 'var(--shadow-sm)'
        },
        container: {
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
        },
        logo: {
            color: 'var(--primary)',
            display: 'flex',
            alignItems: 'center'
        },
        title: {
            fontSize: '1.25rem',
            fontWeight: 700,
            color: 'var(--text-main)',
            letterSpacing: '-0.025em'
        }
    };

    return (
        <header style={styles.header}>
            <div style={styles.container}>
                <div style={styles.logo}>
                    <Briefcase size={28} strokeWidth={2.5} />
                </div>
                <h1 style={styles.title}>Placement Tracker</h1>
            </div>
        </header>
    );
};

export default Navbar;
