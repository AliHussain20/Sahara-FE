import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import api from '../services/api';

// Static fallbacks with uniform keys
const staticStats = [
    { id: 1, label: 'Total Patients Treated', icon: '🏥', number: 6000000 },
    { id: 2, label: 'Hospital Beds', icon: '🛏️', number: 600 },
    { id: 3, label: 'Years of Service', icon: '📅', number: 18 },
    { id: 4, label: 'Departments', icon: '🔬', number: 50 },
];

const CountUp = ({ target, isInView }) => {
    const [count, setCount] = useState(0);
    const started = useRef(false);

    useEffect(() => {
        if (!isInView || started.current) return;
        started.current = true;

        let start = 0;
        const duration = 2000;
        const frameRate = 16; 
        const totalFrames = duration / frameRate;
        const increment = target / totalFrames;

        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, frameRate);

        return () => clearInterval(timer);
    }, [isInView, target]);

    if (count >= 1000000) return <span>{(count / 1000000).toFixed(1)}M+</span>;
    if (count >= 1000) return <span>{(count / 1000).toFixed(0)}K+</span>;
    return <span>{count}+</span>;
};

const StatsSection = () => {
    const [stats, setStats] = useState([]);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    useEffect(() => {
        api.get('/patient-stats')
            .then(res => {
                const data = Array.isArray(res.data) ? res.data : [];
                if (data.length > 0) {
                    // Standardize dynamic incoming key structures seamlessly
                    const normalizedData = data.map((item, idx) => ({
                        id: item.id || idx,
                        label: item.department || item.label || 'Stat Metric',
                        icon: item.icon || staticStats[idx % staticStats.length].icon,
                        number: Number(item.total_patients || item.number || 0)
                    }));
                    setStats(normalizedData);
                } else {
                    setStats(staticStats);
                }
            })
            .catch(() => {
                setStats(staticStats);
            });
    }, []);

    // Provide immediate structural rendering arrays to prevent layouts blinking during dynamic API resolves
    const visibleStats = stats.length > 0 ? stats : staticStats;

    return (
        <section
            ref={ref}
            className="py-20 px-6 sm:px-12 md:px-20 relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 50%, #172554 100%)' }}
        >
            {/* Background Decorative Blobs */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-600/10 rounded-full translate-x-1/2 translate-y-1/2 pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-red-400 font-semibold text-sm uppercase tracking-widest mb-3 block">
                        Our Impact
                    </span>
                    <h2 className="text-4xl font-bold text-white">
                        Numbers That <span className="text-red-400">Speak</span>
                    </h2>
                </motion.div>

                {/* Counter Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                    {visibleStats.map((stat, index) => (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, y: 60, scale: 0.8 }}
                            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                        >
                            <motion.div
                                whileHover={{
                                    y: -10,
                                    scale: 1.05,
                                    boxShadow: '0 30px 60px rgba(0,0,0,0.3)',
                                }}
                                transition={{ type: 'spring', stiffness: 300 }}
                                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20 h-full flex flex-col justify-between"
                            >
                                <div>
                                    {/* Icon With Shaking Motion */}
                                    <motion.div
                                        animate={isInView ? { rotate: [0, -10, 10, 0] } : {}}
                                        transition={{ repeat: Infinity, duration: 3, delay: index * 0.5 }}
                                        className="text-5xl mb-4 select-none"
                                    >
                                        {stat.icon}
                                    </motion.div>

                                    {/* Dynamic Digital Counter Component */}
                                    <div className="text-4xl font-bold text-white mb-2">
                                        <CountUp
                                            target={stat.number}
                                            isInView={isInView}
                                        />
                                    </div>
                                    
                                    <div className="text-blue-200 text-sm font-medium leading-snug">
                                        {stat.label}
                                    </div>
                                </div>

                                {/* Animated Line Tracer Accent */}
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={isInView ? { width: '40%' } : {}}
                                    transition={{ duration: 1, delay: index * 0.15 + 0.5 }}
                                    className="h-1 bg-red-500 rounded-full mx-auto mt-6"
                                />
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsSection;