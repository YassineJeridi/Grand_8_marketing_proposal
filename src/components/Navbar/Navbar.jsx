import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './Navbar.module.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const menuItems = [
        { label: 'Home', href: '#home' },
        { label: 'Why Us', href: '#whyus' },
        { label: 'Market Analysis', href: '#market' },
        { label: 'Strategy', href: '#strategy' },
        { label: 'Packages', href: '#packages' },
        { label: 'Contact', href: '#contact' }
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}
        >
            <div className={styles.navContainer}>
                <div className={styles.logo}>
                    <img src="/Grand_8_marketing_proposal/redix.png" alt="Redix Digital Solutions" />
                </div>

                <ul className={`${styles.navMenu} ${mobileMenuOpen ? styles.active : ''}`}>
                    {menuItems.map((item, index) => (
                        <motion.li
                            key={index}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <a href={item.href} onClick={() => setMobileMenuOpen(false)}>
                                {item.label}
                            </a>
                        </motion.li>
                    ))}
                </ul>

                <div
                    className={`${styles.hamburger} ${mobileMenuOpen ? styles.active : ''}`}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
