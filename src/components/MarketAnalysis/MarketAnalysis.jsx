import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { FaInstagram, FaExternalLinkAlt } from 'react-icons/fa';
import styles from './MarketAnalysis.module.css';

const MarketAnalysis = () => {
    const platformData = [
        { platform: 'Facebook', engagement: 5.07 },
        { platform: 'TikTok', engagement: 4.86 },
        { platform: 'Instagram', engagement: 3.46 }
    ];

    const viewershipData = [
        { name: 'Age 18-24', value: 35 },
        { name: 'Age 25-34', value: 40 },
        { name: 'Age 35-44', value: 18 },
        { name: 'Age 45+', value: 7 }
    ];

    const COLORS = ['#8B5CF6', '#EC4899', '#A78BFA', '#F9A8D4'];

    const creators = [
        {
            name: "Ronnie O'Sullivan",
            handle: "@ronnie",
            followers: "1.2M",
            instagram: "https://instagram.com/ronnie",
            focus: "7x World Champion, professional snooker content"
        },
        {
            name: "Aaron Vancoppenolle",
            handle: "@aaronthepoolshark",
            followers: "729K",
            instagram: "https://instagram.com/aaronthepoolshark",
            focus: "Pool trick shots, tutorials, entertaining content"
        },
        {
            name: "Ralph G. Eckert",
            handle: "@ralph_g._eckert",
            followers: "325K",
            instagram: "https://instagram.com/ralph_g._eckert",
            focus: "Mosconi Cup Captain, trick shows, world champion"
        },
        {
            name: "Semih Saygıner",
            handle: "@semihsayginerofficial",
            followers: "126K",
            instagram: "https://instagram.com/semihsayginerofficial",
            focus: "Professional billiard player, artistic performances"
        },
        {
            name: "Fedor Gorst",
            handle: "@gorstyanich",
            followers: "97.8K",
            instagram: "https://instagram.com/gorstyanich",
            focus: "Professional pool player, tournament highlights"
        },
        {
            name: "Shane Van Boening",
            handle: "@shanevanboening",
            followers: "67.6K",
            instagram: "https://instagram.com/shanevanboening",
            focus: "5x US Open champion, world 8-9 ball champion"
        }
    ];

    const swotData = {
        strengths: [
            "Growing billiards popularity in Tunisia and globally",
            "Unique local venue with established community",
            "Multi-platform distribution strategy",
            "Professional production quality"
        ],
        weaknesses: [
            "Limited brand awareness initially",
            "Competition from established international channels",
            "Requires consistent content creation"
        ],
        opportunities: [
            "36M+ billiards participants worldwide",
            "Rising youth engagement in billiards (especially 18-34)",
            "Livestreaming market growing at 12.2% CAGR",
            "Social media sports content demand increasing"
        ],
        threats: [
            "Algorithm changes on social platforms",
            "High content saturation in sports streaming",
            "Viewer attention span challenges"
        ]
    };

    return (
        <section id="market" className={styles.marketAnalysis}>
            <div className={styles.container}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.header}
                >
                    <h2>Market <span>Analysis</span></h2>
                    <p>Data-driven insights powering your streaming success</p>
                </motion.div>

                {/* Engagement Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.chartSection}
                >
                    <h3>Social Media Engagement Rates (2025)</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={platformData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                            <XAxis dataKey="platform" stroke="#A0A0A0" />
                            <YAxis stroke="#A0A0A0" />
                            <Tooltip
                                contentStyle={{ background: '#1A1A1A', border: '1px solid #8B5CF6' }}
                                labelStyle={{ color: '#fff' }}
                            />
                            <Bar dataKey="engagement" fill="url(#colorGradient)" radius={[10, 10, 0, 0]} />
                            <defs>
                                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#8B5CF6" />
                                    <stop offset="100%" stopColor="#EC4899" />
                                </linearGradient>
                            </defs>
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Viewership Demographics */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.chartSection}
                >
                    <h3>Billiards Content Viewership Demographics</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={viewershipData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {viewershipData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ background: '#1A1A1A', border: '1px solid #8B5CF6' }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Success Examples - Instagram Creators */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.creatorsSection}
                >
                    <h3>Success Stories: Leading Billiard Content Creators</h3>
                    <div className={styles.creatorsGrid}>
                        {creators.map((creator, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.05 }}
                                className={styles.creatorCard}
                            >
                                <div className={styles.creatorHeader}>
                                    <FaInstagram className={styles.instagramIcon} />
                                    <div>
                                        <h4>{creator.name}</h4>
                                        <p className={styles.handle}>{creator.handle}</p>
                                    </div>
                                </div>
                                <p className={styles.stats}>{creator.followers}</p>
                                <p className={styles.focus}>{creator.focus}</p>
                                <a
                                    href={creator.instagram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.viewProfileBtn}
                                >
                                    View Profile <FaExternalLinkAlt />
                                </a>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* SWOT Analysis */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.swotSection}
                >
                    <h3>SWOT Analysis</h3>
                    <div className={styles.swotGrid}>
                        <div className={`${styles.swotCard} ${styles.strengths}`}>
                            <h4>💪 Strengths</h4>
                            <ul>
                                {swotData.strengths.map((item, i) => <li key={i}>{item}</li>)}
                            </ul>
                        </div>
                        <div className={`${styles.swotCard} ${styles.weaknesses}`}>
                            <h4>⚠️ Weaknesses</h4>
                            <ul>
                                {swotData.weaknesses.map((item, i) => <li key={i}>{item}</li>)}
                            </ul>
                        </div>
                        <div className={`${styles.swotCard} ${styles.opportunities}`}>
                            <h4>🚀 Opportunities</h4>
                            <ul>
                                {swotData.opportunities.map((item, i) => <li key={i}>{item}</li>)}
                            </ul>
                        </div>
                        <div className={`${styles.swotCard} ${styles.threats}`}>
                            <h4>🛡️ Threats</h4>
                            <ul>
                                {swotData.threats.map((item, i) => <li key={i}>{item}</li>)}
                            </ul>
                        </div>
                    </div>
                </motion.div>

                {/* Key Stats */}
                <div className={styles.statsRow}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className={styles.statCard}
                    >
                        <h4>36M+</h4>
                        <p>Billiards Participants Worldwide</p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className={styles.statCard}
                    >
                        <h4>12.2%</h4>
                        <p>Sports Streaming Market Growth (CAGR)</p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className={styles.statCard}
                    >
                        <h4>75%</h4>
                        <p>Audience Age 18-34 (Prime Demographics)</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default MarketAnalysis;
