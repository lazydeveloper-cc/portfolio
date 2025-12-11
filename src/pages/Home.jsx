import React from 'react';
import { motion } from 'framer-motion';
import Section from '../components/Section';

const Home = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{ paddingTop: '80px' }}
        >
            {/* Hero Section */}
            <Section className="hero">
                <div className="container">
                    <motion.h1
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        Welcome to <span className="neon-text" style={{ color: 'var(--primary-color)' }}>My World</span>
                    </motion.h1>
                    <motion.p
                        style={{ fontSize: '1.5rem', maxWidth: '600px', marginBottom: '40px', color: '#aaa' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        Crafting digital experiences with neon dreams and code.
                    </motion.p>
                    <motion.a
                        href="/work"
                        className="btn"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                    >
                        View Work
                    </motion.a>
                </div>
            </Section>

            {/* Wise Words Section */}
            <Section className="wise-words">
                <div className="container">
                    <h2>Wise Words</h2>
                    <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
                        <p style={{ fontSize: '2rem', fontStyle: 'italic', marginBottom: '20px' }}>
                            "The only way to do great work is to love what you do."
                        </p>
                        <p style={{ color: 'var(--secondary-color)', fontWeight: 'bold' }}>- Steve Jobs</p>
                    </div>
                </div>
            </Section>

            {/* Achievements Section */}
            <Section className="achievements">
                <div className="container">
                    <h2>Achievements</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
                        {[
                            { title: 'Best Developer 2024', desc: 'Awarded by TechCorp' },
                            { title: '50+ Projects', desc: 'Delivered successfully' },
                            { title: 'Open Source', desc: 'Top contributor' }
                        ].map((item, index) => (
                            <div key={index} className="glass-panel neon-box" style={{ padding: '30px' }}>
                                <h3 style={{ color: 'var(--accent-color)', marginBottom: '10px' }}>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </Section>

            {/* Projects Section (Preview) */}
            <Section className="projects-preview">
                <div className="container">
                    <h2>Featured Projects</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="glass-panel" style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(45deg, transparent, rgba(0, 243, 255, 0.1))` }}></div>
                                <h3>Project {i}</h3>
                            </div>
                        ))}
                    </div>
                    <div style={{ marginTop: '40px', textAlign: 'center' }}>
                        <a href="/work" className="btn">See All Projects</a>
                    </div>
                </div>
            </Section>
        </motion.div>
    );
};

export default Home;
