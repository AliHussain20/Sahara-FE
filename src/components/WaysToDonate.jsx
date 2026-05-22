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
        isExternal: false,
    },
    {
        icon: '📞',
        title: 'Schedule a Pick-up',
        description: 'Call us at 111 800 111 to have your cheque or cash collected from your doorstep in Pakistan.',
        link: 'tel:111800111',
        buttonText: 'Call Now',
        color: 'from-red-600 to-red-500',
        featured: true,
        isExternal: true, // Tagged to render standard device anchor layouts
    },
    {
        icon: '🏦',
        title: 'Bank Transfer',
        description: 'Transfer your Zakat and Sadqah directly through our local or international bank accounts.',
        link: '/local-bank-details',
        buttonText: 'View Details',
        color: 'from-blue-950 to-blue-800',
        isExternal: false,
    },
];

const WaysToDonate = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section className="py-20 px-6 sm:px-12 md:px-20 bg-gray-50 overflow-hidden">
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
                    <p className="text-gray-500 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
                        Choose the most convenient way to support Sahara For Life Trust
                        and help us continue saving lives across Pakistan.
                    </p>
                </motion.div>

                {/* Cards Container Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                    {ways.map((way, index) => {
                        // Dynamic styling variables based on active target features
                        const cardBgStyles = way.featured
                            ? 'bg-gradient-to-br from-red-600 to-red-700 text-white shadow-xl shadow-red-100'
                            : 'bg-white shadow-lg border border-gray-100';

                        const iconBgStyles = way.featured ? 'bg-white/20' : 'bg-blue-50';
                        const titleTextStyles = way.featured ? 'text-white' : 'text-gray-900';
                        const descTextStyles = way.featured ? 'text-red-500' : 'text-gray-500';
                        const actionButtonStyles = way.featured ? 'bg-white text-red-600' : 'bg-red-600 text-white';

                        // Shared interactive animation parameters for buttons
                        const buttonHoverAnimations = {
                            scale: 1.05,
                            y: -2,
                            boxShadow: way.featured
                                ? '0 10px 25px rgba(0,0,0,0.2)'
                                : '0 10px 25px rgba(220,38,38,0.25)',
                        };

                        return (
                            <motion.div
                                key={way.title}
                                initial={{ opacity: 0, y: 60, rotateX: -15 }}
                                animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                                transition={{ duration: 0.6, delay: index * 0.15 }}
                                style={{ perspective: '1000px' }}
                                className="h-full"
                            >
                                <motion.div
                                    whileHover={{
                                        y: -12,
                                        rotateX: 4,
                                        rotateY: way.featured ? 0 : index === 0 ? -3 : 3,
                                        boxShadow: way.featured
                                            ? '0 35px 70px rgba(220,38,38,0.2)'
                                            : '0 35px 70px rgba(0,0,0,0.08)',
                                        scale: 1.01,
                                    }}
                                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                                    style={{ transformStyle: 'preserve-3d' }}
                                    className={`rounded-2xl overflow-hidden flex flex-col h-full ${cardBgStyles}`}
                                >
                                    {/* Top Accent Gradient Bar indicator */}
                                    {!way.featured && (
                                        <div className={`h-1.5 bg-gradient-to-r ${way.color}`} />
                                    )}

                                    <div className="p-8 sm:p-10 flex flex-col items-center text-center flex-grow">
                                        {/* Icon Container */}
                                        <motion.div
                                            whileHover={{ rotate: [0, -12, 12, 0], scale: 1.15 }}
                                            transition={{ duration: 0.45 }}
                                            className={`text-5xl mb-6 p-4 rounded-2xl select-none ${iconBgStyles}`}
                                        >
                                            {way.icon}
                                        </motion.div>

                                        {/* Title */}
                                        <h3 className={`text-2xl font-bold mb-4 tracking-tight ${titleTextStyles}`}>
                                            {way.title}
                                        </h3>

                                        {/* Description Paragraph Block */}
                                        <p className={`text-sm leading-relaxed mb-8 flex-grow ${descTextStyles}`}>
                                            {way.description}
                                        </p>

                                        {/* Actions Navigation Switch Wrapper */}
                                        {way.isExternal ? (
                                            <a href={way.link}>
                                                <motion.span
                                                    whileHover={buttonHoverAnimations}
                                                    whileTap={{ scale: 0.96 }}
                                                    transition={{ type: 'spring', stiffness: 400 }}
                                                    className={`inline-flex items-center gap-1.5 px-7 py-3 rounded-xl font-bold text-sm cursor-pointer ${actionButtonStyles}`}
                                                >
                                                    {way.buttonText} <span>→</span>
                                                </motion.span>
                                            </a>
                                        ) : (
                                            <Link to={way.link}>
                                                <motion.span
                                                    whileHover={buttonHoverAnimations}
                                                    whileTap={{ scale: 0.96 }}
                                                    transition={{ type: 'spring', stiffness: 400 }}
                                                    className={`inline-flex items-center gap-1.5 px-7 py-3 rounded-xl font-bold text-sm cursor-pointer ${actionButtonStyles}`}
                                                >
                                                    {way.buttonText} <span>→</span>
                                                </motion.span>
                                            </Link>
                                        )}
                                    </div>
                                </motion.div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default WaysToDonate;