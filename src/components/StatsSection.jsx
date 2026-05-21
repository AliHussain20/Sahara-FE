// import React, { useRef, useState, useEffect } from 'react';
// import { motion, useInView } from 'framer-motion';
// import api from '../services/api';

// const stats = [
//     { number: 6000000, label: 'Total Patients Treated', icon: '🏥', suffix: '+' },
//     { number: 600, label: 'Hospital Beds', icon: '🛏️', suffix: '+' },
//     { number: 18, label: 'Years of Service', icon: '📅', suffix: '+' },
//     { number: 50, label: 'Departments', icon: '🔬', suffix: '+' },
// ];

// const CountUp = ({ target, isInView, suffix }) => {
//     const [count, setCount] = useState(0);

//     useEffect(() => {
//         if (!isInView) return;
//         let start = 0;
//         const duration = 2000;
//         const increment = target / (duration / 16);
//         const timer = setInterval(() => {
//             start += increment;
//             if (start >= target) {
//                 setCount(target);
//                 clearInterval(timer);
//             } else {
//                 setCount(Math.floor(start));
//             }
//         }, 16);
//         return () => clearInterval(timer);
//     }, [isInView, target]);

//     return (
//         <span>
//             {count >= 1000000
//                 ? (count / 1000000).toFixed(1) + 'M'
//                 : count >= 1000
//                 ? (count / 1000).toFixed(0) + 'K'
//                 : count}
//             {suffix}
//         </span>
//     );
// };

// const StatsSection = () => {
//     const ref = useRef(null);
//     const isInView = useInView(ref, { once: true, margin: '-100px' });

//     return (
//         <section
//             ref={ref}
//             className="py-20 px-20 relative overflow-hidden"
//             style={{
//                 background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 50%, #172554 100%)',
//             }}
//         >
//             {/* Background decorative circles */}
//             <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
//             <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-600/10 rounded-full translate-x-1/2 translate-y-1/2" />

//             <div className="max-w-7xl mx-auto relative z-10">

//                 {/* Heading */}
//                 <motion.div
//                     initial={{ opacity: 0, y: 40 }}
//                     animate={isInView ? { opacity: 1, y: 0 } : {}}
//                     transition={{ duration: 0.6 }}
//                     className="text-center mb-16"
//                 >
//                     <span className="text-red-400 font-semibold text-sm uppercase tracking-widest mb-3 block">
//                         Our Impact
//                     </span>
//                     <h2 className="text-4xl font-bold text-white">
//                         Numbers That <span className="text-red-400">Speak</span>
//                     </h2>
//                 </motion.div>

//                 {/* Stats Grid */}
//                 <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//                     {stats.map((stat, index) => (
//                         <motion.div
//                             key={stat.label}
//                             initial={{ opacity: 0, y: 60, scale: 0.8 }}
//                             animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
//                             transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
//                         >
//                             <motion.div
//                                 whileHover={{
//                                     y: -10,
//                                     scale: 1.05,
//                                     boxShadow: '0 30px 60px rgba(0,0,0,0.3)',
//                                 }}
//                                 transition={{ type: 'spring', stiffness: 300 }}
//                                 className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20"
//                                 style={{ transformStyle: 'preserve-3d' }}
//                             >
//                                 <motion.div
//                                     animate={{ rotate: [0, -10, 10, 0] }}
//                                     transition={{ repeat: Infinity, duration: 3, delay: index * 0.5 }}
//                                     className="text-5xl mb-4"
//                                 >
//                                     {stat.icon}
//                                 </motion.div>

//                                 <div className="text-4xl font-bold text-white mb-2">
//                                     <CountUp
//                                         target={stat.number}
//                                         isInView={isInView}
//                                         suffix={stat.suffix}
//                                     />
//                                 </div>

//                                 <div className="text-blue-200 text-sm font-medium">
//                                     {stat.label}
//                                 </div>

//                                 {/* Bottom accent */}
//                                 <motion.div
//                                     initial={{ width: 0 }}
//                                     animate={isInView ? { width: '40%' } : {}}
//                                     transition={{ duration: 1, delay: index * 0.15 + 0.5 }}
//                                     className="h-1 bg-red-500 rounded-full mx-auto mt-4"
//                                 />
//                             </motion.div>
//                         </motion.div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default StatsSection;



import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import api from '../services/api';

const staticStats = [
    { id: 1, department: 'Total Patients Treated', icon: '🏥', total_patients: 6000000 },
    { id: 2, department: 'Hospital Beds', icon: '🛏️', total_patients: 600 },
    { id: 3, department: 'Years of Service', icon: '📅', total_patients: 18 },
    { id: 4, department: 'Departments', icon: '🔬', total_patients: 50 },
];

const CountUp = ({ target, isInView }) => {
    const [count, setCount] = useState(0);
    const started = useRef(false);

    useEffect(() => {
        if (!isInView || started.current) return;
        started.current = true;
        let start = 0;
        const duration = 2000;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);
        return () => clearInterval(timer);
    }, [isInView, target]);

    if (count >= 1000000) return <span>{(count / 1000000).toFixed(1)}M+</span>;
    if (count >= 1000) return <span>{(count / 1000).toFixed(0)}K+</span>;
    return <span>{count}+</span>;
};

const StatsSection = () => {
    const [stats, setStats] = useState(staticStats);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    useEffect(() => {
        api.get('/patient-stats')
            .then(res => {
                const data = Array.isArray(res.data) ? res.data : [];
                if (data.length > 0) setStats(data);
            })
            .catch(() => setStats(staticStats));
    }, []);

    return (
        <section
            ref={ref}
            className="py-20 px-20 relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 50%, #172554 100%)' }}
        >
            <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-600/10 rounded-full translate-x-1/2 translate-y-1/2" />

            <div className="max-w-7xl mx-auto relative z-10">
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

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.id || index}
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
                                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20"
                            >
                                <motion.div
                                    animate={{ rotate: [0, -10, 10, 0] }}
                                    transition={{ repeat: Infinity, duration: 3, delay: index * 0.5 }}
                                    className="text-5xl mb-4"
                                >
                                    {stat.icon}
                                </motion.div>
                                <div className="text-4xl font-bold text-white mb-2">
                                    <CountUp
                                        target={stat.total_patients || stat.number}
                                        isInView={isInView}
                                    />
                                </div>
                                <div className="text-blue-200 text-sm font-medium">
                                    {stat.department || stat.label}
                                </div>
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={isInView ? { width: '40%' } : {}}
                                    transition={{ duration: 1, delay: index * 0.15 + 0.5 }}
                                    className="h-1 bg-red-500 rounded-full mx-auto mt-4"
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