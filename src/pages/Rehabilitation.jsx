import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { STORAGE_URL } from '../services/config';

const initiatives = [
    {
        icon: '🏗️',
        title: 'Infrastructure Rebuilding',
        description: 'Sahara actively participates in rebuilding homes, schools and community centers destroyed by natural disasters.',
        color: 'from-blue-950 to-blue-800',
    },
    {
        icon: '🧑‍⚕️',
        title: 'Medical Rehabilitation',
        description: 'Providing long term medical care and physiotherapy to disaster survivors with permanent injuries and disabilities.',
        color: 'from-red-600 to-red-500',
    },
    {
        icon: '🧠',
        title: 'Psychosocial Support',
        description: 'Mental health support and counseling services for communities traumatized by disasters and calamities.',
        color: 'from-blue-950 to-blue-800',
    },
    {
        icon: '💼',
        title: 'Livelihood Restoration',
        description: 'Helping affected families restore their livelihoods through vocational training and financial support programs.',
        color: 'from-red-600 to-red-500',
    },
    {
        icon: '🏫',
        title: 'School Restoration',
        description: 'Rebuilding and restoring schools damaged by floods and earthquakes so children can return to education.',
        color: 'from-blue-950 to-blue-800',
    },
    {
        icon: '💧',
        title: 'Clean Water Access',
        description: 'Installing water pumps and purification systems to restore clean water access to disaster affected communities.',
        color: 'from-red-600 to-red-500',
    },
];

const stats = [
    { number: '10,000+', label: 'Homes Restored', icon: '🏠' },
    { number: '50+', label: 'Schools Rebuilt', icon: '🏫' },
    { number: '25,000+', label: 'Families Supported', icon: '👨‍👩‍👧' },
    { number: '100+', label: 'Villages Reached', icon: '🏘️' },
];

const gridContainerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.06 }
    }
};

const gridItemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

const Rehabilitation = () => {
    const mainRef = useRef(null);
    const mainInView = useInView(mainRef, { once: true, margin: '-100px' });
    
    const initRef = useRef(null);
    const initInView = useInView(initRef, { once: true, margin: '-100px' });

    return (
        <div className="pt-[112px]">

            {/* Page Hero */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative h-64 flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-950 to-blue-900"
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
                        Rebuilding Lives
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold text-white mb-4"
                    >
                        Rehabilitation
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-sm"
                    >
                        <span>Home</span>
                        <span>›</span>
                        <span className="text-white">Rehabilitation</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Main Section */}
            <section ref={mainRef} className="py-20 px-6 md:px-20 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">

                    {/* Left Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -80 }}
                        animate={mainInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8 }}
                        className="flex-1"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Long Term Support
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
                            Rebuilding Lives <span className="text-blue-950">After Disaster</span>
                        </h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            Sahara For Life Trust goes beyond immediate disaster relief.
                            We actively participate in the long-term rehabilitation phase
                            by contributing to the rebuilding of infrastructure, restoring
                            livelihoods and providing sustained medical support.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            Our rehabilitation programs are designed to help communities
                            not just survive a disaster but to emerge stronger and more
                            resilient than before. We work hand in hand with local communities
                            and government agencies to ensure lasting impact.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-8">
                            From rebuilding homes and schools to providing psychosocial
                            support and livelihood restoration, our comprehensive approach
                            addresses every aspect of community recovery.
                        </p>

                        {/* Feature List */}
                        <div className="space-y-3">
                            {[
                                'Long Term Community Support',
                                'Infrastructure Reconstruction',
                                'Medical & Psychosocial Care',
                                'Livelihood Restoration Programs',
                                'Clean Water & Sanitation',
                                'Education Continuity Support',
                            ].map((feature, index) => (
                                <motion.div
                                    key={feature}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={mainInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ delay: index * 0.1 + 0.4 }}
                                    className="flex items-center gap-3"
                                >
                                    <div className="w-5 h-5 bg-blue-950 rounded-full flex items-center justify-center flex-shrink-0">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span className="text-gray-700 text-sm">{feature}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        animate={mainInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        style={{ perspective: '1000px' }}
                        className="flex-1 relative w-full"
                    >
                        <motion.div
                            whileHover={{
                                rotateY: 5,
                                rotateX: 3,
                                scale: 1.02,
                                boxShadow: '0 40px 80px rgba(0,0,0,0.2)',
                            }}
                            transition={{ type: 'spring', stiffness: 200 }}
                            style={{ transformStyle: 'preserve-3d' }}
                            className="rounded-2xl overflow-hidden shadow-2xl"
                        >
                            <img
                                src={`${STORAGE_URL}/rehabilitation.jpg`}
                                alt="Post-disaster rebuilding and asset infrastructure reconstruction"
                                className="w-full h-[420px] object-cover"
                            />
                        </motion.div>

                        {/* Floating Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={mainInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 0.6, type: 'spring' }}
                            whileHover={{ scale: 1.1, rotate: -5 }}
                            className="absolute -bottom-6 -left-6 bg-blue-950 text-white rounded-2xl shadow-2xl px-6 py-4 text-center select-none"
                        >
                            <div className="text-2xl font-bold">100+</div>
                            <div className="text-xs opacity-80">Villages Reached</div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 px-6 md:px-20 bg-gradient-to-br from-blue-950 to-blue-900">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-14"
                    >
                        <span className="text-red-400 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Our Impact
                        </span>
                        <h2 className="text-4xl font-bold text-white">
                            Rehabilitation <span className="text-red-400">By Numbers</span>
                        </h2>
                    </motion.div>

                    <motion.div 
                        variants={gridContainerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-8"
                    >
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                variants={gridItemVariants}
                                whileHover={{
                                    y: -10,
                                    scale: 1.05,
                                    boxShadow: '0 30px 60px rgba(0,0,0,0.3)',
                                }}
                                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20 select-none"
                            >
                                <motion.div
                                    animate={{ rotate: [0, -10, 10, 0] }}
                                    transition={{ repeat: Infinity, duration: 3, delay: index * 0.5 }}
                                    className="text-5xl mb-4"
                                >
                                    {stat.icon}
                                </motion.div>
                                <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                                <div className="text-blue-200 text-sm">{stat.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Initiatives Section */}
            <section ref={initRef} className="py-20 px-6 md:px-20 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={initInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-14"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            How We Help
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900">
                            Our <span className="text-blue-950">Initiatives</span>
                        </h2>
                    </motion.div>

                    <motion.div 
                        variants={gridContainerVariants}
                        initial="hidden"
                        animate={initInView ? "show" : "hidden"}
                        className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    >
                        {initiatives.map((item) => (
                            <motion.div
                                key={item.title}
                                variants={gridItemVariants}
                                whileHover={{
                                    y: -12,
                                    boxShadow: '0 40px 80px rgba(0,0,0,0.12)',
                                    scale: 1.02,
                                }}
                                transition={{ type: 'spring', stiffness: 300 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col"
                            >
                                <div className={`h-2 bg-gradient-to-r ${item.color}`} />
                                <div className="p-8 flex-1 flex flex-col justify-between">
                                    <div>
                                        <motion.div
                                            whileHover={{ rotate: [0, -10, 10, 0], scale: 1.2 }}
                                            transition={{ duration: 0.5 }}
                                            className="text-5xl mb-4 select-none w-fit"
                                        >
                                            {item.icon}
                                        </motion.div>
                                        <h3 className="font-bold text-gray-900 text-lg mb-3">{item.title}</h3>
                                        <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-6 md:px-20 bg-white">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-bold text-gray-900 mb-6"
                    >
                        Help Us <span className="text-red-600">Rebuild Lives</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-500 mb-8 text-lg"
                    >
                        Your donation helps us provide long term rehabilitation support
                        to communities devastated by disasters.
                    </motion.p>
                    <motion.a
                        href="/donate-pkr"
                        whileHover={{
                            scale: 1.05,
                            boxShadow: '0 15px 35px rgba(220,38,38,0.4)',
                            y: -3,
                        }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-block bg-red-600 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all"
                    >
                        Donate Now →
                    </motion.a>
                </div>
            </section>
        </div>
    );
};

export default Rehabilitation;