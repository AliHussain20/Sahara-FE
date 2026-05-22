import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { STORAGE_URL } from '../services/config';

const programs = [
    {
        icon: '🏫',
        title: 'Sahara Model School',
        description: 'Providing quality primary and secondary education to children in remote areas of Narowal at minimal cost.',
        students: '500+',
        color: 'from-blue-950 to-blue-800',
    },
    {
        icon: '🎓',
        title: 'SMCN Medical College',
        description: 'Sughra Shafi Medical College Narowal — training the next generation of doctors to serve rural Pakistan.',
        students: '200+',
        color: 'from-red-600 to-red-500',
    },
    {
        icon: '👩‍⚕️',
        title: 'Nursing School',
        description: 'Training skilled nurses and paramedics to support healthcare delivery across underserved communities.',
        students: '150+',
        color: 'from-blue-950 to-blue-800',
    },
    {
        icon: '💻',
        title: 'Vocational Training',
        description: 'Empowering youth with practical skills and vocational training to become self-sufficient members of society.',
        students: '300+',
        color: 'from-red-600 to-red-500',
    },
];

// Animation variants for cleaner JSX
const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.15 }
    }
};

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const Education = () => {
    const mainSectionRef = useRef(null);
    const isInView = useInView(mainSectionRef, { once: true, margin: '-100px' });
    
    const programsRef = useRef(null);
    const programsInView = useInView(programsRef, { once: true, margin: '-100px' });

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
                        Our Services
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold text-white mb-4"
                    >
                        Education
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-sm"
                    >
                        <span>Home</span>
                        <span>›</span>
                        <span className="text-white">Education</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Main Section */}
            <section ref={mainSectionRef} className="py-20 px-6 md:px-20 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">

                    {/* Left Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -80 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8 }}
                        className="flex-1"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Empowering Communities
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
                            Education For A <span className="text-blue-950">Better Tomorrow</span>
                        </h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            Sahara For Life Trust firmly believes that education is the most
                            powerful tool for breaking the cycle of poverty. We are committed
                            to expanding and improving educational institutions for marginalized
                            communities across Pakistan.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            From primary schools to medical colleges, our educational initiatives
                            are designed to give every child and young adult the opportunity to
                            reach their full potential regardless of their financial background.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-8">
                            Our flagship educational project, <strong>Sughra Shafi Medical Complex Narowal</strong>,
                            is training the next generation of doctors who will serve the most
                            underserved communities of Pakistan.
                        </p>

                        {/* Feature List */}
                        <div className="space-y-3">
                            {[
                                'Subsidized Quality Education',
                                'PMDC Affiliated Medical College',
                                'Nursing & Paramedic Training',
                                'Vocational Skills Development',
                                'Scholarships for Deserving Students',
                                'Modern Learning Facilities',
                            ].map((feature, index) => (
                                <motion.div
                                    key={feature}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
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
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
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
                                src={`${STORAGE_URL}/education.jpg`} 
                                alt="Education Initiatives"
                                className="w-full h-[420px] object-cover"
                            />
                        </motion.div>

                        {/* Floating Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 0.6, type: 'spring' }}
                            whileHover={{ scale: 1.1, rotate: -5 }}
                            className="absolute -bottom-6 -left-6 bg-blue-950 text-white rounded-2xl shadow-2xl px-6 py-4 text-center select-none"
                        >
                            <div className="text-2xl font-bold">1000+</div>
                            <div className="text-xs opacity-80">Students Enrolled</div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Programs Section */}
            <section ref={programsRef} className="py-20 px-6 md:px-20 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={programsInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-14"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            What We Offer
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900">
                            Our <span className="text-blue-950">Programs</span>
                        </h2>
                    </motion.div>

                    <motion.div 
                        variants={containerVariants}
                        initial="hidden"
                        animate={programsInView ? "show" : "hidden"}
                        className="grid grid-cols-1 md:grid-cols-2 gap-8"
                    >
                        {programs.map((program) => (
                            <motion.div
                                key={program.title}
                                variants={cardVariants}
                                whileHover={{
                                    y: -10,
                                    boxShadow: '0 30px 60px rgba(0,0,0,0.12)',
                                    scale: 1.02,
                                }}
                                transition={{ type: 'spring', stiffness: 300 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col"
                            >
                                <div className={`h-2 bg-gradient-to-r ${program.color}`} />
                                <div className="p-8 flex items-start gap-6 flex-1">
                                    <motion.div
                                        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.2 }}
                                        transition={{ duration: 0.5 }}
                                        className="text-5xl flex-shrink-0 select-none inline-block will-change-transform"
                                    >
                                        {program.icon}
                                    </motion.div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start gap-4 mb-2">
                                            <h3 className="font-bold text-gray-900 text-lg">{program.title}</h3>
                                            <span className="bg-red-50 text-red-600 text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                                                {program.students} Students
                                            </span>
                                        </div>
                                        <p className="text-gray-500 text-sm leading-relaxed">{program.description}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-6 md:px-20 bg-gradient-to-br from-blue-950 to-blue-900">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-bold text-white mb-6"
                    >
                        Invest In <span className="text-red-400">Education</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-blue-200 mb-8 text-lg"
                    >
                        Your donation helps us provide quality education to deserving students
                        who cannot afford it.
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

export default Education;