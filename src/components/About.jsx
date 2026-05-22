import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { STORAGE_URL } from '../services/config';

const stats = [
    { number: '600+', label: 'Hospital Beds' },
    { number: '6M+', label: 'Patients Treated' },
    { number: '18+', label: 'Years of Service' },
    { number: '50+', label: 'Departments' },
];

const team = [
    {
        name: 'Abrar Ul Haq',
        role: 'Founder & Chairman',
        image: 'images/AbrarUlHaq.jpg', // Pointing to local database paths
        bio: 'Sitar-e-Eisar, Tamgha-e-Imtiaz. Founder of Sahara For Life Trust, renowned Pakistani singer, philanthropist and OIC\'s first ever Humanitarian Ambassador.',
    },
    {
        name: 'Major (R) Israr Ul Haq Kahlon',
        role: 'Executive Director',
        image: 'images/IsrarUlHaq.jpg', // Pointing to local database paths
        bio: 'An active politician and social worker from Narowal, playing a pivotal role in the operations and expansion of Sahara For Life Trust.',
    },
    {
        name: 'Dr. Muhamad Amjad',
        role: 'Medical Director',
        image: 'images/hospital-main.webp', // Pointing to local database paths
        bio: 'Leading the medical operations at Sughra Shafi Medical Complex with decades of experience in healthcare management.',
    },
];

const About = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const teamRef = useRef(null);
    const teamInView = useInView(teamRef, { once: true, margin: '-100px' });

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
                        Who We Are
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold text-white mb-4"
                    >
                        About Us
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-sm"
                    >
                        <span>Home</span>
                        <span>›</span>
                        <span className="text-white">About Us</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* About Section */}
            <section ref={ref} className="py-20 px-20 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">

                    {/* Left - Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -80, rotateY: -15 }}
                        animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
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
                            {/* UPDATED: Dynamic background image */}
                            <img
                                src={`${STORAGE_URL}/hospital-main.webp`}
                                alt="Sughra Shafi Medical Complex"
                                className="w-full h-[450px] object-cover"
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
                            <div className="text-2xl font-bold">ISO</div>
                            <div className="text-xs opacity-80">Certified</div>
                        </motion.div>
                    </motion.div>

                    {/* Right - Text */}
                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Our Story
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
                            About <span className="text-blue-950">Sahara For Life</span> Trust
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed mb-4">
                            SAHARA for Life Trust is a leading charitable organization in Pakistan,
                            providing free healthcare through the <strong>"Sughra Shafi Medical Complex Narowal"</strong>,
                            a 600-bed ISO-certified hospital.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            Affiliated internationally, it has treated over <strong>6 million patients</strong>,
                            upholding high-quality standards. We are dedicated to proactive engagement in
                            crisis response, assisting the nation and the global community.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-8">
                            SAHARA for Life Trust is registered with Pakistan Centre for Philanthropy
                            and affiliated with charity commissions of UK, Europe, USA, Australia and Japan.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-4">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: index * 0.1 + 0.5 }}
                                    whileHover={{
                                        scale: 1.05,
                                        y: -5,
                                        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                                    }}
                                    className="bg-blue-50 rounded-xl px-6 py-4 border border-blue-100"
                                >
                                    <div className="text-2xl font-bold text-blue-950">{stat.number}</div>
                                    <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20 px-20 bg-gray-50">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                        {
                            icon: '🎯',
                            title: 'Our Mission',
                            color: 'from-blue-950 to-blue-800',
                            text: 'To provide free and subsidized healthcare to the poor and marginalized communities of Pakistan, ensuring that no one is denied medical care due to financial constraints.',
                        },
                        {
                            icon: '👁️',
                            title: 'Our Vision',
                            color: 'from-red-600 to-red-500',
                            text: 'A Pakistan where every citizen has access to quality healthcare regardless of their financial status, and where communities are empowered to lead healthy and productive lives.',
                        },
                    ].map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            whileHover={{
                                y: -8,
                                boxShadow: '0 30px 60px rgba(0,0,0,0.12)',
                            }}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg"
                        >
                            <div className={`h-2 bg-gradient-to-r ${item.color}`} />
                            <div className="p-8">
                                <div className="text-5xl mb-4">{item.icon}</div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{item.text}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Team Section */}
            <section ref={teamRef} className="py-20 px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={teamInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-14"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Leadership
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900">
                            Our <span className="text-blue-950">Team</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {team.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 60 }}
                                animate={teamInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: index * 0.2 }}
                                whileHover={{
                                    y: -10,
                                    boxShadow: '0 30px 60px rgba(0,0,0,0.12)',
                                }}
                                style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
                                className="bg-white rounded-2xl shadow-lg overflow-hidden text-center"
                            >
                                <div className="relative overflow-hidden h-64 group">
                                    {/* UPDATED: Dynamic dynamic team images using state mapping */}
                                    <img
                                        src={`${STORAGE_URL}/${member.image}`}
                                        alt={member.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-blue-950/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                                    <p className="text-red-600 font-semibold text-sm mb-3">{member.role}</p>
                                    <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;