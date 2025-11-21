import React from 'react';
import { motion } from 'framer-motion';
import styles from './Packages.module.css';

const Packages = () => {
    const packages = [
        {
            name: "BASIC",
            price: "290",
            features: [
                "Professional ads manager for precision targeting",
                "1 video shooting session",
                "2 professionally edited videos",
                "Content roadmap creation",
                "$20 Meta Ads sponsorship",
                "Marketing strategy development",
                "Optimal posting schedule analysis"
            ],
            popular: false
        },
        {
            name: "MOST POPULAR",
            price: "460",
            features: [
                "Professional ads manager",
                "1 video shooting session",
                "4 professionally edited videos",
                "Content roadmap creation",
                "$40 Meta Ads sponsorship",
                "Marketing strategy development",
                "Optimal posting schedule analysis",
                "Social media monitoring & reporting",
                "**FREE Professional Website** for enhanced reach and event subscriptions"
            ],
            popular: true,
            bonus: true
        },
        {
            name: "ULTIMATE",
            price: "850",
            features: [
                "Professional ads manager",
                "2 video shooting sessions",
                "10 professionally edited videos",
                "Content roadmap creation",
                "$60 Meta Ads sponsorship",
                "Scripting + video ideas (Redix guidance)",
                "Content upload & social media management",
                "You only respond to messages & comments",
                "Marketing strategy development",
                "Optimal posting schedule analysis",
                "Social media monitoring & reporting"
            ],
            popular: false
        }
    ];

    const websiteAdvantages = [
        "🌐 Professional online presence 24/7",
        "📅 Direct event registration and bookings",
        "📊 Advanced analytics and visitor tracking",
        "🎫 Integrated ticketing system",
        "📱 Mobile-responsive design",
        "🔍 SEO optimization for local search",
        "📧 Email list building and newsletters",
        "💳 Secure payment integration"
    ];

    return (
        <section id="packages" className={styles.packages}>
            <div className={styles.container}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.header}
                >
                    <h2>Choose Your <span>Package</span></h2>
                    <p>Flexible solutions tailored to your goals and budget</p>
                </motion.div>

                <div className={styles.packagesGrid}>
                    {packages.map((pkg, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            whileHover={{ y: -15 }}
                            className={`${styles.packageCard} ${pkg.popular ? styles.mostPopular : ''}`}
                        >
                            {pkg.popular && <div className={styles.popularBadge}>BEST VALUE</div>}

                            <h3>{pkg.name}</h3>
                            <div className={styles.price}>
                                <span className={styles.amount}>{pkg.price}</span>
                                <span className={styles.currency}>TND</span>
                            </div>

                            <ul className={styles.featuresList}>
                                {pkg.features.map((feature, i) => (
                                    <li key={i}>
                                        {feature.includes('**') ? (
                                            <strong>{feature.replace(/\*\*/g, '')}</strong>
                                        ) : (
                                            feature
                                        )}
                                    </li>
                                ))}
                            </ul>

                            <motion.a
                                href="#contact"
                                className={styles.selectButton}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Get Started
                            </motion.a>
                        </motion.div>
                    ))}
                </div>

                {/* Website Advantages */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.websiteSection}
                >
                    <h3>Why a Professional Website Matters</h3>
                    <div className={styles.advantagesGrid}>
                        {websiteAdvantages.map((advantage, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={styles.advantageItem}
                            >
                                {advantage}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Hosting */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.hostingSection}
                >
                    <h3>Website Hosting</h3>
                    <p className={styles.hostingNote}>Website hosting is not included in the packages above</p>
                    <div className={styles.hostingOptions}>
                        <div className={styles.hostingCard}>
                            <h4>Monthly</h4>
                            <p className={styles.hostingPrice}>40 <span>TND/month</span></p>
                        </div>
                        <div className={`${styles.hostingCard} ${styles.bestDeal}`}>
                            <div className={styles.saveBadge}>SAVE 40%</div>
                            <h4>Annual</h4>
                            <p className={styles.hostingPrice}>199 <span>TND/year</span></p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Packages;
