import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import api from '../services/api';

const AppealCard = ({ appeal, index }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });
    const [hovered, setHovered] = useState(false);
    const percentage = Math.min((appeal.raised_amount / appeal.goal_amount) * 100, 100).toFixed(0);

    const images = {
        Qurbani: 'https://saharaforlife.org/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-05-at-1.02.37-PM.jpeg',
        Zakat: 'https://saharaforlife.org/wp-content/uploads/2026/01/EMAIL-BANNER-1024x320.jpg',
        Cardiac: 'https://saharaforlife.org/wp-content/uploads/2023/07/cardiac-cath-lab-1.jpg',
    };

    const getImage = () => {
        if (appeal.title.includes('Qurbani')) return images.Qurbani;
        if (appeal.title.includes('Zakat')) return images.Zakat;
        return images.Cardiac;
    };

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 60, rotateX: -15 }}
            animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            style={{ perspective: '1000px' }}
        >
            <motion.div
                onHoverStart={() => setHovered(true)}
                onHoverEnd={() => setHovered(false)}
                whileHover={{
                    y: -12,
                    boxShadow: '0 40px 80px rgba(0,0,0,0.15)',
                    scale: 1.02,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden h-full"
            >
                {/* Image */}
                <div className="relative overflow-hidden h-56 group">
                    <img
                        src={getImage()}
                        alt={appeal.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-blue-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={isInView ? { scale: 1 } : {}}
                        transition={{ delay: index * 0.15 + 0.4, type: 'spring' }}
                        className="absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full"
                    >
                        {percentage}% Funded
                    </motion.div>
                </div>

                <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{appeal.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-5">{appeal.description}</p>

                    {/* Progress Bar */}
                    <div className="mb-4">
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                            <span>Raised: <span className="text-blue-950 font-semibold">PKR {Number(appeal.raised_amount).toLocaleString()}</span></span>
                            <span>Goal: <span className="text-blue-950 font-semibold">PKR {Number(appeal.goal_amount).toLocaleString()}</span></span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={isInView ? { width: `${percentage}%` } : {}}
                                transition={{ duration: 1.2, delay: index * 0.15 + 0.3 }}
                                className="h-2.5 rounded-full bg-gradient-to-r from-blue-950 to-red-600"
                            />
                        </div>
                    </div>

                    <motion.button
                        whileHover={{
                            scale: 1.03,
                            boxShadow: '0 10px 30px rgba(220,38,38,0.4)',
                        }}
                        whileTap={{ scale: 0.97 }}
                        className="w-full bg-red-600 text-white py-3 rounded-xl font-semibold hover:bg-red-700 transition-colors duration-200"
                    >
                        Donate Now
                    </motion.button>
                </div>
            </motion.div>
        </motion.div>
    );
};

const Appeals = () => {
    const [appeals, setAppeals] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        window.scrollTo(0, 0);
        api.get('/appeals')
            .then(res => {
                setAppeals(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="pt-[112px]">

            {/* Page Hero */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative h-64 flex items-center justify-center overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)' }}
            >
                {/* Background circles */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-600/10 rounded-full translate-x-1/2 translate-y-1/2" />

                <div className="text-center relative z-10">
                    <motion.p
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-red-400 font-semibold text-sm uppercase tracking-widest mb-3"
                    >
                        Make A Difference
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold text-white mb-4"
                    >
                        Our Appeals
                    </motion.h1>
                    {/* Breadcrumb */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-sm"
                    >
                        <span>Home</span>
                        <span>›</span>
                        <span className="text-white">Appeals</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Appeals Grid */}
            <section className="py-20 px-20 bg-gray-50">
                <div className="max-w-7xl mx-auto">

                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                                className="w-12 h-12 border-4 border-blue-950 border-t-red-600 rounded-full"
                            />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {appeals.map((appeal, index) => (
                                <AppealCard key={appeal.id} appeal={appeal} index={index} />
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Appeals;