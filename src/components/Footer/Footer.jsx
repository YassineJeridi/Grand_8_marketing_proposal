import React from 'react';
import { FaFacebook, FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';
import styles from './Footer.module.css';

const Footer = () => {
    const services = [
        "Social Media Marketing",
        "Branding & Design",
        "Content Creation",
        "Web & Mobile Development",
        "Digital Advertising",
        "SEO Optimization",
        "Event Coverage",
        "Video Production"
    ];

    const quickLinks = [
        { label: "About Us", href: "#about" },
        { label: "Why Us", href: "#whyus" },
        { label: "Market Analysis", href: "#market" },
        { label: "Strategy", href: "#strategy" },
        { label: "Packages", href: "#packages" },
        { label: "Contact", href: "#contact" }
    ];

    const socialLinks = [
        {
            icon: FaWhatsapp,
            url: 'https://wa.me/21692861655',
            label: 'WhatsApp',
            color: '#25D366'
        },
        {
            icon: FaFacebook,
            url: 'https://www.facebook.com/profile.php?id=61560535962106',
            label: 'Facebook',
            color: '#1877F2'
        },
        {
            icon: FaInstagram,
            url: 'https://www.instagram.com/redixdigitalsolutions/',
            label: 'Instagram',
            color: '#E4405F'
        },
        {
            icon: FaLinkedin,
            url: 'https://www.linkedin.com/company/redix-digital-solutions/posts/?feedView=all',
            label: 'LinkedIn',
            color: '#0A66C2'
        }
    ];

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    {/* Company Info */}
                    <div className={styles.column}>
                        <img src="/Grand_8_marketing_proposal/redix.png" alt="Redix Digital Solutions" className={styles.logo} />
                        <h3 className={styles.tagline}>
                            Redix <span>Digital Solutions</span>
                        </h3>
                        <p className={styles.motto}>Your Growth, Our Strategy</p>
                        <p className={styles.description}>
                            Redix Digital Solutions helps brands grow with tailored digital strategies,
                            creative content, and innovative technology that deliver measurable results.
                        </p>

                        <div className={styles.socialIcons}>
                            {socialLinks.map((social, index) => {
                                const IconComponent = social.icon;
                                return (
                                    <motion.a
                                        key={index}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.label}
                                        className={styles.socialIcon}
                                        whileHover={{ scale: 1.1, y: -5 }}
                                        whileTap={{ scale: 0.95 }}
                                        style={{ '--hover-color': social.color }}
                                    >
                                        <IconComponent />
                                    </motion.a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Services */}
                    <div className={styles.column}>
                        <h4>Services</h4>
                        <ul>
                            {services.map((service, index) => (
                                <li key={index}>{service}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div className={styles.column}>
                        <h4>Quick Links</h4>
                        <ul>
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <a href={link.href}>{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className={styles.column}>
                        <h4>Contact</h4>
                        <ul className={styles.contactList}>
                            <li>
                                <span className={styles.contactIcon}>📍</span>
                                Smart Technopark Manouuba, Tunisia
                            </li>
                            <li>
                                <span className={styles.contactIcon}>📧</span>
                                <a href="mailto:contact@redixsolutions.pro">contact@redixsolutions.pro</a>
                            </li>
                            <li>
                                <span className={styles.contactIcon}>🌐</span>
                                <a href="https://redixsolutions.pro" target="_blank" rel="noopener noreferrer">
                                    redixsolutions.pro
                                </a>
                            </li>
                            <li>
                                <span className={styles.contactIcon}>📱</span>
                                <a href="tel:+21692861655">+216 92 861 655</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className={styles.divider}></div>

                <div className={styles.bottom}>
                    <p className={styles.prepared}>
                        Prepared for <strong>Le Grand 8 Billard</strong> by Redix Digital Solutions
                    </p>
                    <p className={styles.copyright}>
                        © 2025 Redix Digital Solutions. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
