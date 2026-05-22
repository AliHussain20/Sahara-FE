import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { STORAGE_URL } from '../services/config';

const certifications = [
    {
        icon: '🏆',
        title: 'Pakistan Centre for Philanthropy',
        description: 'Sahara For Life Trust is certified by Pakistan Centre for Philanthropy (PCP), the premier certification body for non-profit organizations in Pakistan.',
        year: '2005',
        color: 'from-blue-950 to-blue-800',
    },
    {
        icon: '🌍',
        title: 'United Nations DESA',
        description: 'Recognized by the United Nations Department of Economic and Social Affairs under the UN Charter.',
        year: '2008',
        color: 'from-red-600 to-red-500',
    },
    {
        icon: '🇬🇧',
        title: 'UK Charity Commission',
        description: 'Registered with the Charity Commission for England and Wales, allowing UK donors to claim Gift Aid on donations.',
        year: '2006',
        color: 'from-blue-950 to-blue-800',
    },
    {
        icon: '🇺🇸',
        title: 'USA 501(c)(3)',
        description: 'Registered as a 501(c)(3) non-profit organization in the United States, making donations tax-deductible for US donors.',
        year: '2007',
        color: 'from-red-600 to-red-500',
    },
    {
        icon: '🇦🇺',
        title: 'Australia ACNC',
        description: 'Registered with the Australian Charities and Not-for-profits Commission (ACNC) for Australian donors.',
        year: '2010',
        color: 'from-blue-950 to-blue-800',
    },
    {
        icon: '⭐',
        title: 'ISO Certification',
        description: 'Sughra Shafi Medical Complex Narowal is ISO certified, meeting international standards for healthcare quality.',
        year: '2015',
        color: 'from-red-600 to-red-500',
    },
];

const Certification = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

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
                <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-600/10 rounded-full translate-x-1/2 translate-y-1/2" />
                <div className="text-center relative z-10">
                    <motion.p
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-red-400 font-semibold text-sm uppercase tracking-widest mb-3"
                    >
                        Our Credentials
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold text-white mb-4"
                    >
                        Certification
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-sm"
                    >
                        <span>Home</span>
                        <span>›</span>
                        <span>About</span>
                        <span>›</span>
                        <span className="text-white">Certification</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Content */}
            <section ref={ref} className="py-20 px-20 bg-gray-50">
                <div className="max-w-7xl mx-auto">

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-14"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Internationally Recognized
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            Our <span className="text-blue-950">Certifications</span>
                        </h2>
                        <p className="text-gray-500 max-w-xl mx-auto">
                            Sahara For Life Trust is recognized and certified by leading
                            national and international bodies ensuring complete transparency
                            and accountability.
                        </p>
                    </motion.div>

                    {/* Certifications Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {certifications.map((cert, index) => (
                            <motion.div
                                key={cert.title}
                                initial={{ opacity: 0, y: 60 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: index * 0.12, duration: 0.6 }}
                                whileHover={{
                                    y: -12,
                                    boxShadow: '0 40px 80px rgba(0,0,0,0.12)',
                                    scale: 1.02,
                                }}
                                transition={{ type: 'spring', stiffness: 300 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
                            >
                                <div className={`h-2 bg-gradient-to-r ${cert.color}`} />
                                <div className="p-8">
                                    <div className="flex items-start justify-between mb-4">
                                        <motion.div
                                            whileHover={{ rotate: [0, -10, 10, 0], scale: 1.2 }}
                                            transition={{ duration: 0.5 }}
                                            className="text-5xl"
                                        >
                                            {cert.icon}
                                        </motion.div>
                                        <span className="bg-blue-50 text-blue-950 text-xs font-bold px-3 py-1 rounded-full">
                                            Since {cert.year}
                                        </span>
                                    </div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-3">{cert.title}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed">{cert.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Trust Banner */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.8 }}
                        className="mt-16 bg-blue-950 rounded-2xl p-10 text-center text-white"
                    >
                        <motion.div
                            animate={{ rotate: [0, -5, 5, 0] }}
                            transition={{ repeat: Infinity, duration: 3 }}
                            className="text-6xl mb-4"
                        >
                            🏅
                        </motion.div>
                        <h3 className="text-3xl font-bold mb-4">
                            Your Donation Is In Safe Hands
                        </h3>
                        <p className="text-blue-200 max-w-2xl mx-auto mb-8">
                            With certifications from Pakistan, UK, USA, Australia and the United Nations,
                            you can donate with complete confidence knowing your money is being used
                            exactly as intended.
                        </p>
                        <motion.a
                            href="/donate-pkr"
                            whileHover={{
                                scale: 1.05,
                                boxShadow: '0 15px 35px rgba(220,38,38,0.4)',
                                y: -3,
                            }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-block bg-red-600 text-white px-10 py-4 rounded-xl font-bold text-lg"
                        >
                            Donate Now →
                        </motion.a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Certification;