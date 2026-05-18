import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

const ways = [
    {
        icon: '🖱️',
        title: 'Give Online',
        description: 'Make a one-time or recurring online donation quickly and securely from anywhere in the world.',
        link: '/appeals',
        buttonText: 'Donate Online',
        color: 'from-blue-950 to-blue-800',
    },
    {
        icon: '📞',
        title: 'Schedule a Pick-up',
        description: 'Call us at 111 800 111 to have your cheque or cash collected from your doorstep in Pakistan.',
        link: 'tel:111800111',
        buttonText: 'Call Now',
        color: 'from-red-600 to-red-500',
        featured: true,
    },
    {
        icon: '🏦',
        title: 'Bank Transfer',
        description: 'Transfer your Zakat and Sadqah directly through our local or international bank accounts.',
        link: '/local-bank-details',
        buttonText: 'View Details',
        color: 'from-blue-950 to-blue-800',
    },
];

const WaysToDonate = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section className="py-20 px-20 bg-gray-50 overflow-hidden">
            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-14"
                >
                    <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                        Support Us
                    </span>
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Ways To <span className="text-blue-950">Donate</span>
                    </h2>
                    <p className="text-gray-500 max-w-xl mx-auto">
                        Choose the most convenient way to support Sahara For Life Trust
                        and help us continue saving lives across Pakistan.
                    </p>
                </motion.div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {ways.map((way, index) => (
                        <motion.div
                            key={way.title}
                            initial={{ opacity: 0, y: 60, rotateX: -15 }}
                            animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            style={{ perspective: '1000px' }}
                        >
                            <motion.div
                                whileHover={{
                                    y: -14,
                                    rotateX: 4,
                                    rotateY: way.featured ? 0 : index === 0 ? -4 : 4,
                                    boxShadow: way.featured
                                        ? '0 40px 80px rgba(220,38,38,0.25)'
                                        : '0 40px 80px rgba(0,0,0,0.12)',
                                    scale: 1.02,
                                }}
                                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                                style={{ transformStyle: 'preserve-3d' }}
                                className={`rounded-2xl overflow-hidden h-full ${
                                    way.featured
                                        ? 'bg-gradient-to-br from-red-600 to-red-700 text-white shadow-xl shadow-red-200'
                                        : 'bg-white shadow-lg'
                                }`}
                            >
                                {/* Top gradient bar */}
                                {!way.featured && (
                                    <div className={`h-1.5 bg-gradient-to-r ${way.color}`} />
                                )}

                                <div className="p-10 flex flex-col items-center text-center h-full">

                                    {/* Icon */}
                                    <motion.div
                                        whileHover={{ rotate: [0, -15, 15, 0], scale: 1.2 }}
                                        transition={{ duration: 0.5 }}
                                        className={`text-6xl mb-6 p-5 rounded-2xl ${
                                            way.featured
                                                ? 'bg-white/20'
                                                : 'bg-blue-50'
                                        }`}
                                    >
                                        {way.icon}
                                    </motion.div>

                                    <h3 className={`text-2xl font-bold mb-4 ${
                                        way.featured ? 'text-white' : 'text-gray-900'
                                    }`}>
                                        {way.title}
                                    </h3>

                                    <p className={`text-sm leading-relaxed mb-8 flex-grow ${
                                        way.featured ? 'text-red-100' : 'text-gray-500'
                                    }`}>
                                        {way.description}
                                    </p>

                                    <Link to={way.link}>
                                        <motion.span
                                            whileHover={{
                                                scale: 1.06,
                                                boxShadow: way.featured
                                                    ? '0 10px 30px rgba(0,0,0,0.2)'
                                                    : '0 10px 30px rgba(220,38,38,0.3)',
                                                y: -3,
                                            }}
                                            whileTap={{ scale: 0.95 }}
                                            transition={{ type: 'spring', stiffness: 400 }}
                                            className={`inline-block px-8 py-3 rounded-xl font-semibold text-sm ${
                                                way.featured
                                                    ? 'bg-white text-red-600'
                                                    : 'bg-red-600 text-white'
                                            }`}
                                        >
                                            {way.buttonText} →
                                        </motion.span>
                                    </Link>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WaysToDonate;