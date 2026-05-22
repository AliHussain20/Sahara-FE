import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { STORAGE_URL } from '../services/config';

const AboutSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section ref={ref} className="py-20 px-20 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">

                {/* Left - Text */}
                <motion.div
                    initial={{ opacity: 0, x: -80, rotateY: -15 }}
                    animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    style={{ perspective: '1000px' }}
                    className="flex-1"
                >
                    {/* Section Label */}
                    <motion.span
                        initial={{ opacity: 0, y: -20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="text-blue-950 font-semibold text-sm uppercase tracking-widest mb-3 block"
                    >
                        Who We Are
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="text-4xl font-bold text-gray-800 mb-6 leading-tight"
                    >
                        About <span className="text-blue-950">Sahara For Life</span> Trust
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="text-gray-600 text-lg leading-relaxed mb-4"
                    >
                        SAHARA for Life Trust is a leading charitable organization in Pakistan,
                        providing free healthcare through the <strong>"Sughra Shafi Medical Complex Narowal"</strong>,
                        a 600-bed ISO-certified hospital.
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="text-gray-600 text-lg leading-relaxed mb-8"
                    >
                        Affiliated internationally, it has treated over <strong>6 million patients</strong>,
                        upholding high-quality standards. We are dedicated to proactive engagement in
                        crisis response, assisting the nation and the global community.
                    </motion.p>

                    {/* Stats Row */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.6, duration: 0.6 }}
                        className="flex gap-8 mb-8"
                    >
                        {[
                            { number: '600+', label: 'Beds' },
                            { number: '6M+', label: 'Patients Treated' },
                            { number: '18+', label: 'Years of Service' },
                        ].map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                whileHover={{
                                    scale: 1.05,
                                    y: -5,
                                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                                }}
                                transition={{ type: 'spring', stiffness: 300 }}
                                className="bg-blue-50 rounded-xl px-6 py-4 text-center border border-blue-100"
                            >
                                <div className="text-2xl font-bold text-blue-950">{stat.number}</div>
                                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.7, duration: 0.5 }}
                    >
                        <Link
                            to="/about"
                            className="inline-block"
                        >
                            <motion.span
                                whileHover={{
                                    scale: 1.05,
                                    boxShadow: '0 15px 35px rgba(196, 46, 26, 0.4)',
                                    y: -3,
                                }}
                                whileTap={{ scale: 0.95, y: 0 }}
                                transition={{ type: 'spring', stiffness: 400 }}
                                className="bg-blue-950 text-white px-8 py-3 rounded-lg font-semibold inline-block"
                            >
                                Read More →
                            </motion.span>
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Right - Image */}
                <motion.div
                    initial={{ opacity: 0, x: 80, rotateY: 15 }}
                    animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                    style={{ perspective: '1000px' }}
                    className="flex-1 relative"
                >
                    <motion.div
                        whileHover={{
                            rotateY: -5,
                            rotateX: 3,
                            scale: 1.02,
                            boxShadow: '0 40px 80px rgba(196, 42, 42, 0.2)',
                        }}
                        transition={{ type: 'spring', stiffness: 200 }}
                        style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
                        className="rounded-2xl overflow-hidden shadow-2xl"
                    >
                        {/* UPDATED: Dynamic background image URL */}
                        <img
                            src={`${STORAGE_URL}/hospital-main.webp`}                            
                            alt="Sughra Shafi Medical Complex"
                            className="w-full h-[420px] object-cover"
                        />
                        {/* Image Overlay */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileHover={{ opacity: 1 }}
                            className="absolute inset-0 bg-blue-950/20 rounded-2xl"
                        />
                    </motion.div>

                    {/* Floating Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.9, type: 'spring', stiffness: 300 }}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl px-6 py-4 border-l-4 border-blue-950"
                    >
                        <div className="text-2xl font-bold text-blue-950">ISO</div>
                        <div className="text-xs text-gray-500">Certified Hospital</div>
                    </motion.div>

                    {/* Floating Badge 2 */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 1.0, type: 'spring', stiffness: 300 }}
                        whileHover={{ scale: 1.1, rotate: -5 }}
                        className="absolute -top-6 -right-6 bg-blue-950 text-white rounded-2xl shadow-2xl px-6 py-4"
                    >
                        <div className="text-2xl font-bold">600</div>
                        <div className="text-xs opacity-80">Bed Hospital</div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutSection;