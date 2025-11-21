import React from 'react';
import { motion } from 'framer-motion';
import { FaTiktok, FaFacebook, FaInstagram, FaBullseye, FaChartBar, FaDollarSign, FaSync, FaMagic, FaClock, FaVideo, FaCut, FaCalendarAlt, FaComments } from 'react-icons/fa';
import styles from './Strategy.module.css';

const Strategy = () => {
    const platforms = [
        {
            name: "TikTok",
            icon: FaTiktok,
            benefits: ["Viral short-form content", "Younger demographic reach", "4.86% avg engagement"]
        },
        {
            name: "Facebook",
            icon: FaFacebook,
            benefits: ["Community building", "Event promotion", "5.07% avg engagement"]
        },
        {
            name: "Instagram",
            icon: FaInstagram,
            benefits: ["Visual storytelling", "Reels & Stories", "Brand awareness"]
        }
    ];

    const adStrategies = [
        { icon: FaBullseye, text: "Advanced audience targeting based on interests, demographics, and behaviors" },
        { icon: FaChartBar, text: "A/B testing campaigns to optimize performance and ROI" },
        { icon: FaDollarSign, text: "Budget optimization across platforms for maximum reach" },
        { icon: FaSync, text: "Retargeting strategies to convert engaged viewers" },
        { icon: FaMagic, text: "Dynamic creative optimization for personalized ad delivery" },
        { icon: FaClock, text: "Strategic scheduling aligned with peak engagement times" }
    ];

    const contentItems = [
        { icon: FaVideo, title: "Production Quality", description: "Cinematic filming with multiple camera angles, professional lighting, and crystal-clear audio" },
        { icon: FaCut, title: "Expert Editing", description: "Dynamic cuts, engaging transitions, and highlight reels that capture every thrilling moment" },
        { icon: FaCalendarAlt, title: "Strategic Planning", description: "Customized content calendar with optimal posting times for maximum engagement" },
        { icon: FaComments, title: "Community Management", description: "Active engagement with your audience, building loyal fanbase and driving conversations" }
    ];

    return (
        <section id="strategy" className={styles.strategy}>
            <div className={styles.container}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.header}
                >
                    <h2>Marketing <span>Strategy</span></h2>
                    <p>Comprehensive multi-platform approach engineered for growth</p>
                </motion.div>

                {/* Platforms */}
                <div className={styles.platformsSection}>
                    <h3>Multi-Platform Distribution</h3>
                    <div className={styles.platformsGrid}>
                        {platforms.map((platform, index) => {
                            const IconComponent = platform.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.2 }}
                                    whileHover={{ scale: 1.05 }}
                                    className={styles.platformCard}
                                >
                                    <IconComponent className={styles.platformIcon} />
                                    <h4>{platform.name}</h4>
                                    <ul>
                                        {platform.benefits.map((benefit, i) => (
                                            <li key={i}>{benefit}</li>
                                        ))}
                                    </ul>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Meta Ads Strategy */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.adsSection}
                >
                    <h3>Meta Ads Strategy</h3>
                    <p className={styles.adsIntro}>
                        Leveraging cutting-edge advertising technology to amplify your reach and drive measurable results
                    </p>
                    <div className={styles.adsGrid}>
                        {adStrategies.map((strategy, index) => {
                            const IconComponent = strategy.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className={styles.adItem}
                                >
                                    <IconComponent className={styles.adIcon} />
                                    <span>{strategy.text}</span>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Content Strategy */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.contentSection}
                >
                    <h3>Content Excellence Framework</h3>
                    <div className={styles.contentGrid}>
                        {contentItems.map((item, index) => {
                            const IconComponent = item.icon;
                            return (
                                <div key={index} className={styles.contentItem}>
                                    <IconComponent className={styles.contentIcon} />
                                    <h4>{item.title}</h4>
                                    <p>{item.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Strategy;
