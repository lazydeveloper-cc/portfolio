import React from 'react';
import { motion } from 'framer-motion';

const Section = ({ children, className, delay = 0 }) => {
    return (
        <motion.div
            className={`section ${className || ''}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay, ease: "easeOut" }}
        >
            {children}
        </motion.div>
    );
};

export default Section;
