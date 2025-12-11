import React from 'react';
import { motion } from 'framer-motion';
import Section from '../components/Section';

const Work = () => {
    const experiences = [
        {
            role: 'Senior Frontend Developer',
            company: 'Tech Innovators',
            period: '2022 - Present',
            desc: 'Leading the frontend team, building scalable React applications.'
        },
        {
            role: 'UI/UX Designer',
            company: 'Creative Studio',
            period: '2020 - 2022',
            desc: 'Designed intuitive user interfaces for mobile and web apps.'
        },
        {
            role: 'Web Developer',
            company: 'Freelance',
            period: '2018 - 2020',
            desc: 'Developed custom websites for various clients.'
        }
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{ paddingTop: '100px' }}
        >
            <Section>
                <div className="container">
                    <h2>Experience</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                        {experiences.map((exp, index) => (
                            <div key={index} className="glass-panel" style={{ padding: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                                <div>
                                    <h3 style={{ color: 'var(--primary-color)', marginBottom: '5px' }}>{exp.role}</h3>
                                    <h4 style={{ color: '#aaa', marginBottom: '10px' }}>{exp.company}</h4>
                                    <p>{exp.desc}</p>
                                </div>
                                <div style={{ background: 'var(--glass-bg)', padding: '10px 20px', borderRadius: '20px', border: '1px solid var(--glass-border)' }}>
                                    {exp.period}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Section>

            <Section>
                <div className="container">
                    <h2>All Projects</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="glass-panel neon-box" style={{ height: '250px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '20px', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}></div>
                                <div style={{ position: 'relative', zIndex: 1 }}>
                                    <h3>Project {i}</h3>
                                    <p style={{ fontSize: '0.9rem', color: '#ccc' }}>A cool project description goes here.</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Section>
        </motion.div>
    );
};

export default Work;
