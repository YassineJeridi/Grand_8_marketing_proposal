import React from 'react';
import { motion } from 'framer-motion';
import { FaBullseye, FaVideo, FaChartLine, FaRocket, FaLightbulb, FaHandshake } from 'react-icons/fa';
import styles from './WhyUs.module.css';

const WhyUs = () => {
    const features = [
        {
            icon: FaBullseye,
            title: "Strategic Excellence",
            description: "Data-driven campaigns tailored to maximize your billiard hall's reach and engagement"
        },
        {
            icon: FaVideo,
            title: "Cinematic Production",
            description: "Professional video shooting and editing that showcases every thrilling moment"
        },
        {
            icon: FaChartLine,
            title: "Performance Analytics",
            description: "Real-time insights and detailed reports to track growth and optimize strategy"
        },
        {
            icon: FaRocket,
            title: "Multi-Platform Mastery",
            description: "Seamless management across TikTok, Instagram, and Facebook for maximum visibility"
        },
        {
            icon: FaLightbulb,
            title: "Creative Innovation",
            description: "Cutting-edge content strategies that set trends and captivate audiences"
        },
        {
            icon: FaHandshake,
            title: "Dedicated Partnership",
            description: "Full-service support from concept to execution, ensuring your success every step"
        }
    ];

    return (
        <section id="whyus" className={styles.whyUs}>
            <div className={styles.container}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.header}
                >
                    <h2>Why Choose <span>Redix Digital Solutions</span></h2>
                    <p>Empowering Le Grand 8 with unmatched expertise and proven results</p>
                </motion.div>

                <div className={styles.grid}>
                    {features.map((feature, index) => {
                        const IconComponent = feature.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -10 }}
                                className={styles.card}
                            >
                                <div className={styles.iconWrapper}>
                                    <IconComponent className={styles.icon} />
                                </div>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default WhyUs;
