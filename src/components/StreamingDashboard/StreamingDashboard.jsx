import React from 'react';
import { motion } from 'framer-motion';
import { FaGamepad, FaLaptop, FaBook, FaExternalLinkAlt } from 'react-icons/fa';
import styles from './StreamingDashboard.module.css';

const StreamingDashboard = () => {
    return (
        <section className={styles.dashboard}>
            <div className={styles.container}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.content}
                >
                    <div className={styles.textContent}>
                        <h2>Professional <span>Streaming Dashboard</span></h2>
                        <p className={styles.description}>
                            Take full control of your live streams with our comprehensive streaming management solution.
                            Designed for seamless operation and maximum efficiency.
                        </p>

                        <div className={styles.features}>
                            <div className={styles.feature}>
                                <FaGamepad className={styles.icon} />
                                <div>
                                    <h4>Complete Stream Control</h4>
                                    <p>Manage all your streams from one intuitive dashboard</p>
                                </div>
                            </div>
                            <div className={styles.feature}>
                                <FaLaptop className={styles.icon} />
                                <div>
                                    <h4>Local Deployment</h4>
                                    <p>Runs locally for enhanced security and performance</p>
                                </div>
                            </div>
                            <div className={styles.feature}>
                                <FaBook className={styles.icon} />
                                <div>
                                    <h4>Full Setup Guide</h4>
                                    <p>Comprehensive documentation for easy installation</p>
                                </div>
                            </div>
                        </div>

                        <div className={styles.pricing}>
                            <div className={styles.priceTag}>
                                <span className={styles.priceAmount}>199</span>
                                <span className={styles.priceCurrency}>TND</span>
                            </div>
                            <p className={styles.oneTime}>One-time payment • Lifetime access</p>
                        </div>

                        <div className={styles.buttonGroup}>
                            <motion.a
                                href="https://yassinejeridi.github.io/controle_panel_dashboard/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.demoButton}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <FaExternalLinkAlt /> Test Dashboard
                            </motion.a>

                            <motion.a
                                href="#contact"
                                className={styles.ctaButton}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Get Streaming Dashboard
                            </motion.a>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className={styles.imageWrapper}
                    >
                        <img src="/Grand_8_marketing_proposal/streaming_dashboard.png" alt="Streaming Dashboard" />
                        <div className={styles.imageGlow}></div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default StreamingDashboard;
