import React from 'react';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';

const Hero = () => {
    const words = ["Excellence", "Innovation", "Success"];
    const [currentWord, setCurrentWord] = React.useState(0);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setCurrentWord((prev) => (prev + 1) % words.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="home" className={styles.hero}>
            <div className={styles.heroBackground}>
                <div className={styles.gradient1}></div>
                <div className={styles.gradient2}></div>
            </div>

            <div className={styles.heroContent}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className={styles.heroText}
                >
                    <h1>
                        Elevate Le Grand 8 <br />
                        Through <span className={styles.animatedWord}>
                            {words[currentWord]}
                        </span>
                    </h1>
                    <p>
                        Transform your billiard hall into a streaming powerhouse.
                        Captivate audiences, build community, and dominate the digital arena.
                    </p>
                    <motion.a
                        href="#packages"
                        className={styles.ctaButton}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Discover Our Packages
                    </motion.a>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className={styles.heroVisual}
                >
                    <div className={styles.logoContainer}>
                        <div className={styles.logoGlow}></div>
                        <motion.img
                            src="/Grand_8_marketing_proposal/G8.png"
                            alt="Le Grand 8 Billiard"
                            className={styles.logoImage}
                            animate={{
                                y: [0, -20, 0],
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />

                    </div>
                </motion.div>
            </div>

            <div className={styles.scrollIndicator}>
                <motion.div
                    className={styles.mouse}
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    <div className={styles.wheel}></div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
