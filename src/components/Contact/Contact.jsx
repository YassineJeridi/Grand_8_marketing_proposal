import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaGlobe, FaFacebook, FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import styles from './Contact.module.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        package: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const messageText = `
🎱 New Proposal Inquiry - Le Grand 8 Billard

👤 Name: ${formData.name}
📧 Email: ${formData.email}
📱 Phone: ${formData.phone}
📦 Package: ${formData.package}
💬 Message: ${formData.message}
    `;

        try {
            await axios.post(
                `https://api.telegram.org/bot8301787587:AAGiIblG1gLO29zEnJIExQh_6K2NNU7LlDA/sendMessage`,
                {
                    chat_id: '-4795125050',
                    text: messageText
                }
            );

            setStatus('success');
            setFormData({ name: '', email: '', phone: '', package: '', message: '' });
        } catch (error) {
            setStatus('error');
        }

        setLoading(false);
        setTimeout(() => setStatus(''), 5000);
    };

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
        <section id="contact" className={styles.contact}>
            <div className={styles.container}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.header}
                >
                    <h2>Let's Start Your <span>Success Story</span></h2>
                    <p>Ready to elevate Le Grand 8 to new heights? Get in touch today</p>
                </motion.div>

                <div className={styles.content}>
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className={styles.formSection}
                    >
                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div className={styles.formGroup}>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Your Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email Address"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Phone Number"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <select
                                    name="package"
                                    value={formData.package}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select a Package</option>
                                    <option value="Basic - 290 TND">Basic - 290 TND</option>
                                    <option value="Most Popular - 460 TND">Most Popular - 460 TND</option>
                                    <option value="Ultimate - 850 TND">Ultimate - 850 TND</option>
                                    <option value="Streaming Dashboard - 199 TND">Streaming Dashboard - 199 TND</option>
                                    <option value="Custom Solution">Custom Solution</option>
                                </select>
                            </div>

                            <div className={styles.formGroup}>
                                <textarea
                                    name="message"
                                    placeholder="Tell us about your project..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    required
                                ></textarea>
                            </div>

                            <motion.button
                                type="submit"
                                className={styles.submitButton}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                disabled={loading}
                            >
                                {loading ? 'Sending...' : 'Send Inquiry'}
                            </motion.button>

                            {status === 'success' && (
                                <p className={styles.successMessage}>✅ Message sent successfully! We'll contact you soon.</p>
                            )}
                            {status === 'error' && (
                                <p className={styles.errorMessage}>❌ Something went wrong. Please try again.</p>
                            )}
                        </form>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className={styles.infoSection}
                    >
                        <div className={styles.infoCard}>
                            <h3>Contact Information</h3>

                            <div className={styles.infoItem}>
                                <FaMapMarkerAlt className={styles.infoIcon} />
                                <div>
                                    <h4>Location</h4>
                                    <p>Smart Technopark Manouuba, Tunisia</p>
                                </div>
                            </div>

                            <div className={styles.infoItem}>
                                <FaEnvelope className={styles.infoIcon} />
                                <div>
                                    <h4>Email</h4>
                                    <a href="mailto:contact@redixsolutions.pro">contact@redixsolutions.pro</a>
                                </div>
                            </div>

                            <div className={styles.infoItem}>
                                <FaPhone className={styles.infoIcon} />
                                <div>
                                    <h4>Phone</h4>
                                    <a href="tel:+21692861655">+216 92 861 655</a>
                                </div>
                            </div>

                            <div className={styles.infoItem}>
                                <FaGlobe className={styles.infoIcon} />
                                <div>
                                    <h4>Website</h4>
                                    <a href="https://redixsolutions.pro" target="_blank" rel="noopener noreferrer">
                                        redixsolutions.pro
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className={styles.socialLinks}>
                            <h4>Connect With Us</h4>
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
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
