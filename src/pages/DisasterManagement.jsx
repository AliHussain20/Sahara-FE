import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const efforts = [
    {
        icon: '🌊',
        title: 'Flood Relief 2022',
        description: 'Sahara For Life Trust provided emergency medical care, food packages and clean water to over 50,000 flood affected families across Pakistan.',
        image: 'https://saharaforlife.org/wp-content/uploads/2022/08/WhatsApp-Image-2022-08-03-at-12.08.28-PM-2.jpeg',
    },
    {
        icon: '🏕️',
        title: 'Relief Camps',
        description: 'We established mobile medical camps in the most devastated flood hit areas providing free treatment to thousands of displaced families.',
        image: 'https://saharaforlife.org/wp-content/uploads/2022/08/WhatsApp-Image-2022-08-03-at-12.08.28-PM-2.jpeg',
    },
    {
        icon: '💊',
        title: 'Medical Aid',
        description: 'Our teams distributed essential medicines, clean drinking water and emergency food supplies to communities cut off by disasters.',
        image: 'https://saharaforlife.org/wp-content/uploads/2022/08/WhatsApp-Image-2022-08-03-at-12.08.28-PM-2.jpeg',
    },
];

const stats = [
    { number: '50,000+', label: 'Families Helped', icon: '👨‍👩‍👧‍👦' },
    { number: '100+', label: 'Relief Camps', icon: '🏕️' },
    { number: '5+', label: 'Disasters Responded', icon: '🚨' },
    { number: '1M+', label: 'Meals Distributed', icon: '🍱' },
];

const DisasterManagement = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const effortsRef = useRef(null);
    const effortsInView = useInView(effortsRef, { once: true, margin: '-100px' });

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
                        Emergency Response
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold text-white mb-4"
                    >
                        Disaster Management
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-sm"
                    >
                        <span>Home</span>
                        <span>›</span>
                        <span className="text-white">Disaster Management</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Main Section */}
            <section ref={ref} className="py-20 px-20 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">

                    {/* Left Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -80 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8 }}
                        style={{ perspective: '1000px' }}
                        className="flex-1 relative"
                    >
                        <motion.div
                            whileHover={{
                                rotateY: -5,
                                rotateX: 3,
                                scale: 1.02,
                                boxShadow: '0 40px 80px rgba(0,0,0,0.2)',
                            }}
                            transition={{ type: 'spring', stiffness: 200 }}
                            style={{ transformStyle: 'preserve-3d' }}
                            className="rounded-2xl overflow-hidden shadow-2xl"
                        >
                            <img
                                src="https://saharaforlife.org/wp-content/uploads/2022/08/WhatsApp-Image-2022-08-03-at-12.08.28-PM-2.jpeg"
                                alt="Disaster Management"
                                className="w-full h-[420px] object-cover"
                            />
                        </motion.div>

                        {/* Floating Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 0.6, type: 'spring' }}
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            className="absolute -bottom-6 -right-6 bg-red-600 text-white rounded-2xl shadow-2xl px-6 py-4 text-center"
                        >
                            <div className="text-2xl font-bold">24/7</div>
                            <div className="text-xs opacity-80">Emergency Response</div>
                        </motion.div>
                    </motion.div>

                    {/* Right Text */}
                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Always Ready
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
                            Responding When <span className="text-blue-950">It Matters Most</span>
                        </h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            Sahara For Life Trust has been pivotal in extending support and relief
                            to communities affected by various calamities across Pakistan. When
                            disaster strikes, we are among the first to respond.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            During the devastating floods of 2022, our teams were deployed across
                            the most affected regions of Pakistan, providing emergency medical care,
                            food, clean water and shelter to tens of thousands of families.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-8">
                            Our disaster response capacity is built on our existing healthcare
                            infrastructure at Sughra Shafi Medical Complex and our network of
                            dedicated volunteers and donors worldwide.
                        </p>

                        {/* Feature List */}
                        <div className="space-y-3">
                            {[
                                'Rapid Emergency Response Teams',
                                'Mobile Medical Camps',
                                'Food & Clean Water Distribution',
                                'Emergency Shelter Support',
                                'Post-Disaster Rehabilitation',
                                'Coordination with Government Agencies',
                            ].map((feature, index) => (
                                <motion.div
                                    key={feature}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ delay: index * 0.1 + 0.4 }}
                                    className="flex items-center gap-3"
                                >
                                    <div className="w-5 h-5 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span className="text-gray-700 text-sm">{feature}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section
                className="py-20 px-20"
                style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)' }}
            >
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
                            Disaster Relief <span className="text-red-400">By Numbers</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                whileHover={{
                                    y: -10,
                                    scale: 1.05,
                                    boxShadow: '0 30px 60px rgba(0,0,0,0.3)',
                                }}
                                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20"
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
                    </div>
                </div>
            </section>

            {/* Relief Efforts */}
            <section ref={effortsRef} className="py-20 px-20 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={effortsInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-14"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            On The Ground
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900">
                            Our Relief <span className="text-blue-950">Efforts</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {efforts.map((effort, index) => (
                            <motion.div
                                key={effort.title}
                                initial={{ opacity: 0, y: 60 }}
                                animate={effortsInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: index * 0.15, duration: 0.6 }}
                                whileHover={{
                                    y: -12,
                                    boxShadow: '0 40px 80px rgba(0,0,0,0.15)',
                                    scale: 1.02,
                                }}
                                transition={{ type: 'spring', stiffness: 300 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group"
                            >
                                <div className="relative overflow-hidden h-48">
                                    <img
                                        src={effort.image}
                                        alt={effort.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-blue-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>
                                <div className="p-6">
                                    <div className="text-3xl mb-3">{effort.icon}</div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-2">{effort.title}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed">{effort.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-20 bg-white">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-bold text-gray-900 mb-6"
                    >
                        Help Us <span className="text-red-600">Respond Faster</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-500 mb-8 text-lg"
                    >
                        Your donation helps us maintain emergency response capacity
                        so we can reach disaster victims faster.
                    </motion.p>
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
                </div>
            </section>
        </div>
    );
};

export default DisasterManagement;