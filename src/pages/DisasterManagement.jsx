import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { STORAGE_URL } from '../services/config';

const efforts = [
    {
        icon: '🌊',
        title: 'Flood Relief 2022',
        description: 'Sahara For Life Trust provided emergency medical care, food packages and clean water to over 50,000 flood affected families across Pakistan.',
        image: `${STORAGE_URL}/disaster.jpg`,
    },
    {
        icon: '🏕️',
        title: 'Relief Camps',
        description: 'We established mobile medical camps in the most devastated flood hit areas providing free treatment to thousands of displaced families.',
        image: `${STORAGE_URL}/disaster.jpg`,
    },
    {
        icon: '💊',
        title: 'Medical Aid',
        description: 'Our teams distributed essential medicines, clean drinking water and emergency food supplies to communities cut off by disasters.',
        image: `${STORAGE_URL}/disaster.jpg`,
    },
];

const stats = [
    { number: '50,000+', label: 'Families Helped', icon: '👨‍👩‍👧‍👦' },
    { number: '100+', label: 'Relief Camps', icon: '🏕️' },
    { number: '5+', label: 'Disasters Responded', icon: '🚨' },
    { number: '1M+', label: 'Meals Distributed', icon: '🍱' },
];

const DisasterManagement = () => {
    const mainSectionRef = useRef(null);
    // Adjusted margin threshold to 50px so animations trigger smoothly across shorter mobile screens
    const isMainInView = useInView(mainSectionRef, { once: true, margin: '-50px' });
    
    const effortsSectionRef = useRef(null);
    const isEffortsInView = useInView(effortsSectionRef, { once: true, margin: '-50px' });

    return (
        // FIXED: Added responsive padding-top to compensate for different navigation heights
        <div className="pt-[80px] md:pt-[112px] bg-white font-sans antialiased">

            {/* Page Hero */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative h-72 md:h-64 flex items-center justify-center overflow-hidden px-4"
                style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)' }}
            >
                <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-600/10 rounded-full translate-x-1/2 translate-y-1/2 pointer-events-none" />
                
                <div className="text-center relative z-10 max-w-2xl mx-auto">
                    <motion.p
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-red-400 font-semibold text-xs md:text-sm uppercase tracking-widest mb-2"
                    >
                        Emergency Response
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight"
                    >
                        Disaster Management
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-xs md:text-sm"
                    >
                        <span>Home</span>
                        <span className="text-blue-400">›</span>
                        <span className="text-white">Disaster Management</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Main Section */}
            {/* FIXED: Swapped px-20 out for fluid mobile layout paddings (px-4 md:px-8 lg:px-20) */}
            <section ref={mainSectionRef} className="py-16 md:py-24 px-4 md:px-8 lg:px-20 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

                    {/* Left Image Graphic Container */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }} // Decreased horizontal offsets to eliminate unwanted mobile scroll side-swipes
                        animate={isMainInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7 }}
                        style={{ perspective: '1000px' }}
                        className="w-full lg:flex-1 relative max-w-xl lg:max-w-none mx-auto"
                    >
                        <motion.div
                            whileHover={{
                                rotateY: -4,
                                rotateX: 2,
                                scale: 1.01,
                                boxShadow: '0 30px 60px rgba(0,0,0,0.15)',
                            }}
                            transition={{ type: 'spring', stiffness: 150, damping: 15 }}
                            style={{ transformStyle: 'preserve-3d' }}
                            className="rounded-2xl overflow-hidden shadow-xl border border-gray-100"
                        >
                            <img
                                src={`${STORAGE_URL}/disaster.jpg`}
                                alt="Disaster Management Operations"
                                className="w-full h-[300px] sm:h-[400px] md:h-[450px] object-cover"
                            />
                        </motion.div>

                        {/* Floating Action Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={isMainInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 0.5, type: 'spring', stiffness: 120 }}
                            whileHover={{ scale: 1.05, rotate: 3 }}
                            className="absolute -bottom-4 -right-2 sm:-bottom-6 sm:-right-4 bg-red-600 text-white rounded-2xl shadow-xl px-5 py-3 sm:px-6 sm:py-4 text-center z-10"
                        >
                            <div className="text-xl sm:text-2xl font-bold tracking-tight">24/7</div>
                            <div className="text-[10px] sm:text-xs font-medium uppercase tracking-wider opacity-90">Response</div>
                        </motion.div>
                    </motion.div>

                    {/* Right Narrative Info Panel */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={isMainInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="w-full lg:flex-1 text-left"
                    >
                        <span className="text-red-600 font-bold text-xs md:text-sm uppercase tracking-widest mb-3 block">
                            Always Ready
                        </span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight tracking-tight">
                            Responding When <span className="text-blue-900">It Matters Most</span>
                        </h2>
                        <div className="space-y-4 text-gray-600 text-sm md:text-base leading-relaxed mb-8">
                            <p>
                                Sahara For Life Trust has been pivotal in extending support and relief
                                to communities affected by various calamities across Pakistan. When
                                disaster strikes, we are among the first to respond.
                            </p>
                            <p>
                                During the devastating floods of 2022, our teams were deployed across
                                the most affected regions of Pakistan, providing emergency medical care,
                                food, clean water and shelter to tens of thousands of families.
                            </p>
                            <p>
                                Our disaster response capacity is built on our existing healthcare
                                infrastructure at Sughra Shafi Medical Complex and our network of
                                dedicated volunteers and donors worldwide.
                            </p>
                        </div>

                        {/* Feature Checklist Grid Layout */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {[
                                'Rapid Emergency Response Teams',
                                'Mobile Medical Camps',
                                'Food & Clean Water Distribution',
                                'Emergency Shelter Support',
                                'Post-Disaster Rehabilitation',
                                'Coordination with Government',
                            ].map((feature, index) => (
                                <motion.div
                                    key={feature}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={isMainInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: index * 0.05 + 0.3 }}
                                    className="flex items-start gap-3"
                                >
                                    <div className="w-5 h-5 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span className="text-gray-700 text-sm font-medium">{feature}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Metrics Section */}
            <section
                className="py-16 md:py-20 px-4 md:px-8 lg:px-20"
                style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)' }}
            >
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12 sm:mb-16"
                    >
                        <span className="text-red-400 font-bold text-xs md:text-sm uppercase tracking-widest mb-2 block">
                            Our Impact
                        </span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
                            Disaster Relief <span className="text-red-400">By Numbers</span>
                        </h2>
                    </motion.div>

                    {/* Responsive Grid System */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{
                                    y: -8,
                                    scale: 1.03,
                                    boxShadow: '0 20px 40px rgba(0,0,0,0.25)',
                                }}
                                className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 sm:p-8 text-center border border-white/15 transition-shadow duration-300"
                            >
                                <motion.div
                                    animate={{ rotate: [0, -8, 8, 0] }}
                                    transition={{ repeat: Infinity, duration: 3.5, delay: index * 0.4 }}
                                    className="text-4xl sm:text-5xl mb-3 sm:mb-4 select-none"
                                >
                                    {stat.icon}
                                </motion.div>
                                <div className="text-xl sm:text-3xl font-extrabold text-white mb-1 tracking-tight">{stat.number}</div>
                                <div className="text-blue-200 text-xs sm:text-sm font-medium">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Relief Efforts Block */}
            <section ref={effortsSectionRef} className="py-16 md:py-24 px-4 md:px-8 lg:px-20 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isEffortsInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5 }}
                        className="text-center mb-12 sm:mb-16"
                    >
                        <span className="text-red-600 font-bold text-xs md:text-sm uppercase tracking-widest mb-2 block">
                            On The Ground
                        </span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                            Our Relief <span className="text-blue-900">Efforts</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                        {efforts.map((effort, index) => (
                            <motion.div
                                key={effort.title}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isEffortsInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                whileHover={{
                                    y: -8,
                                    boxShadow: '0 30px 60px rgba(0,0,0,0.12)',
                                }}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200/60 group transition-transform duration-300 ease-out"
                            >
                                <div className="relative overflow-hidden h-48 sm:h-52 bg-gray-200">
                                    <img
                                        src={effort.image}
                                        alt={effort.title}
                                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-blue-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>
                                <div className="p-6">
                                    <div className="text-3xl mb-3 select-none">{effort.icon}</div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-2 tracking-tight">{effort.title}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed">{effort.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call To Action Banner Section */}
            <section className="py-16 md:py-24 px-4 md:px-8 lg:px-20 bg-white">
                <div className="max-w-3xl mx-auto text-center px-2">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 tracking-tight"
                    >
                        Help Us <span className="text-red-600">Respond Faster</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 }}
                        className="text-gray-500 mb-8 text-sm sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed"
                    >
                        Your donation helps us maintain emergency response capacity
                        so we can reach disaster victims faster.
                    </motion.p>
                    <motion.a
                        href="/donate-pkr"
                        whileHover={{
                            scale: 1.03,
                            boxShadow: '0 12px 30px rgba(220,38,38,0.3)',
                            y: -2,
                        }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-block bg-red-600 text-white px-8 py-3.5 sm:px-10 sm:py-4 rounded-xl font-bold text-base sm:text-lg tracking-wide transition-colors duration-200 hover:bg-red-700 shadow-md"
                    >
                        Donate Now →
                    </motion.a>
                </div>
            </section>
        </div>
    );
};

export default DisasterManagement;