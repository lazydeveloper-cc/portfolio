import React from 'react';
import { motion } from 'framer-motion';
import Section from '../components/Section';

const Contact = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{ paddingTop: '100px', minHeight: '100vh' }}
        >
            <Section className="contact">
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 style={{ marginBottom: '40px' }}>Get In <span className="neon-text" style={{ color: 'var(--secondary-color)' }}>Touch</span></h1>
                    <p style={{ fontSize: '1.2rem', marginBottom: '60px', color: '#ccc' }}>
                        Interested in working together? Let's connect.
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' }}>
                        {['GitHub', 'LinkedIn', 'Twitter', 'Email'].map((social) => (
                            <a key={social} href="#" className="glass-panel" style={{
                                width: '150px',
                                height: '150px',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                alignItems: 'center',
                                textDecoration: 'none',
                                transition: 'transform 0.3s ease'
                            }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                            >
                                <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>{social}</span>
                            </a>
                        ))}
                    </div>
                </div>
            </Section>
        </motion.div>
    );
};

export default Contact;
