// import React, { useRef } from 'react';
// import { motion, useInView } from 'framer-motion';
// import { STORAGE_URL } from '../services/config';

// const departments = [
//     { icon: '❤️', name: 'Cardiology', patients: '50,000+' },
//     { icon: '🧠', name: 'Neurology', patients: '30,000+' },
//     { icon: '👁️', name: 'Ophthalmology', patients: '80,000+' },
//     { icon: '🦷', name: 'Dentistry', patients: '40,000+' },
//     { icon: '🤰', name: 'Gynecology', patients: '90,000+' },
//     { icon: '🧒', name: 'Pediatrics', patients: '120,000+' },
//     { icon: '🦴', name: 'Orthopedics', patients: '45,000+' },
//     { icon: '🔬', name: 'Pathology', patients: '200,000+' },
//     { icon: '☢️', name: 'Radiology', patients: '150,000+' },
//     { icon: '🏥', name: 'Emergency', patients: '300,000+' },
//     { icon: '💊', name: 'General Medicine', patients: '500,000+' },
//     { icon: '🔪', name: 'General Surgery', patients: '60,000+' },
// ];

// // Grid layout orchestration variants
// const containerVariants = {
//     hidden: { opacity: 0 },
//     show: {
//         opacity: 1,
//         transition: {
//             staggerChildren: 0.05,
//         },
//     },
// };

// const itemVariants = {
//     hidden: { opacity: 0, y: 30 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
// };

// const HealthCare = () => {
//     const mainRef = useRef(null);
//     const mainInView = useInView(mainRef, { once: true, margin: '-100px' });
    
//     const deptRef = useRef(null);
//     const deptInView = useInView(deptRef, { once: true, margin: '-100px' });

//     return (
//         <div className="pt-[112px]">

//             {/* Page Hero */}
//             <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ duration: 0.8 }}
//                 className="relative h-64 flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-950 to-blue-900"
//             >
//                 <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
//                 <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-600/10 rounded-full translate-x-1/2 translate-y-1/2" />
//                 <div className="text-center relative z-10">
//                     <motion.p
//                         initial={{ opacity: 0, y: -20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.2 }}
//                         className="text-red-400 font-semibold text-sm uppercase tracking-widest mb-3"
//                     >
//                         Our Services
//                     </motion.p>
//                     <motion.h1
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.3 }}
//                         className="text-5xl font-bold text-white mb-4"
//                     >
//                         Health Care
//                     </motion.h1>
//                     <motion.div
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         transition={{ delay: 0.4 }}
//                         className="flex items-center justify-center gap-2 text-blue-300 text-sm"
//                     >
//                         <span>Home</span>
//                         <span>›</span>
//                         <span className="text-white">Health Care</span>
//                     </motion.div>
//                 </div>
//             </motion.div>

//             {/* Main Section */}
//             <section ref={mainRef} className="py-20 px-6 md:px-20 bg-white overflow-hidden">
//                 <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">

//                     {/* Left Image */}
//                     <motion.div
//                         initial={{ opacity: 0, x: -80 }}
//                         animate={mainInView ? { opacity: 1, x: 0 } : {}}
//                         transition={{ duration: 0.8 }}
//                         style={{ perspective: '1000px' }}
//                         className="flex-1 relative w-full"
//                     >
//                         <motion.div
//                             whileHover={{
//                                 rotateY: -5,
//                                 rotateX: 3,
//                                 scale: 1.02,
//                                 boxShadow: '0 40px 80px rgba(0,0,0,0.2)',
//                             }}
//                             transition={{ type: 'spring', stiffness: 200 }}
//                             style={{ transformStyle: 'preserve-3d' }}
//                             className="rounded-2xl overflow-hidden shadow-2xl"
//                         >
//                             <img
//                                 src={`${STORAGE_URL}/healthcare.jpg`}
//                                 alt="Sughra Shafi Medical Complex facilities"
//                                 className="w-full h-[420px] object-cover"
//                             />
//                         </motion.div>

//                         {/* Floating Badge */}
//                         <motion.div
//                             initial={{ opacity: 0, scale: 0 }}
//                             animate={mainInView ? { opacity: 1, scale: 1 } : {}}
//                             transition={{ delay: 0.6, type: 'spring' }}
//                             whileHover={{ scale: 1.1, rotate: 5 }}
//                             className="absolute -bottom-6 -right-6 bg-red-600 text-white rounded-2xl shadow-2xl px-6 py-4 text-center select-none"
//                         >
//                             <div className="text-2xl font-bold">24/7</div>
//                             <div className="text-xs opacity-80">Emergency Care</div>
//                         </motion.div>
//                     </motion.div>

//                     {/* Right Text */}
//                     <motion.div
//                         initial={{ opacity: 0, x: 80 }}
//                         animate={mainInView ? { opacity: 1, x: 0 } : {}}
//                         transition={{ duration: 0.8, delay: 0.2 }}
//                         className="flex-1"
//                     >
//                         <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
//                             Free Healthcare
//                         </span>
//                         <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
//                             World Class Care <span className="text-blue-950">For Everyone</span>
//                         </h2>
//                         <p className="text-gray-600 leading-relaxed mb-4">
//                             Healthcare is essential for the survival of all — it is not a luxury.
//                             Sahara For Life Trust believes that every human being deserves access
//                             to quality medical care regardless of their financial status.
//                         </p>
//                         <p className="text-gray-600 leading-relaxed mb-4">
//                             Our flagship project, <strong>Sughra Shafi Medical Complex Narowal</strong>,
//                             is a 600-bed ISO-certified general teaching hospital providing state-of-the-art
//                             healthcare facilities to over 4.5 million people in remote areas of Pakistan.
//                         </p>
//                         <p className="text-gray-600 leading-relaxed mb-8">
//                             All medical and surgical services including emergencies are offered
//                             <strong> 24/7 free of cost</strong>, maintaining the highest quality
//                             of healthcare standards.
//                         </p>

//                         {/* Feature List */}
//                         <div className="space-y-3">
//                             {[
//                                 'ISO Certified 600-Bed Hospital',
//                                 '24/7 Emergency Services',
//                                 'Free OPD & Indoor Treatment',
//                                 'State of the Art Diagnostic Lab',
//                                 'Modern Operation Theatres',
//                                 'Free Medicines for All Patients',
//                             ].map((feature, index) => (
//                                 <motion.div
//                                     key={feature}
//                                     initial={{ opacity: 0, x: 20 }}
//                                     animate={mainInView ? { opacity: 1, x: 0 } : {}}
//                                     transition={{ delay: index * 0.1 + 0.4 }}
//                                     className="flex items-center gap-3"
//                                 >
//                                     <div className="w-5 h-5 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
//                                         <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
//                                             <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
//                                         </svg>
//                                     </div>
//                                     <span className="text-gray-700 text-sm">{feature}</span>
//                                 </motion.div>
//                             ))}
//                         </div>
//                     </motion.div>
//                 </div>
//             </section>

//             {/* Departments Section */}
//             <section ref={deptRef} className="py-20 px-6 md:px-20 bg-gray-50">
//                 <div className="max-w-7xl mx-auto">
//                     <motion.div
//                         initial={{ opacity: 0, y: 40 }}
//                         animate={deptInView ? { opacity: 1, y: 0 } : {}}
//                         transition={{ duration: 0.6 }}
//                         className="text-center mb-14"
//                     >
//                         <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
//                             Specialties
//                         </span>
//                         <h2 className="text-4xl font-bold text-gray-900">
//                             Our <span className="text-blue-950">Departments</span>
//                         </h2>
//                     </motion.div>

//                     <motion.div 
//                         variants={containerVariants}
//                         initial="hidden"
//                         animate={deptInView ? "show" : "hidden"}
//                         className="grid grid-cols-2 md:grid-cols-4 gap-6"
//                     >
//                         {departments.map((dept) => (
//                             <motion.div
//                                 key={dept.name}
//                                 variants={itemVariants}
//                                 whileHover={{
//                                     y: -10,
//                                     scale: 1.03,
//                                     boxShadow: '0 30px 60px rgba(0,0,0,0.12)',
//                                 }}
//                                 transition={{ type: 'spring', stiffness: 300 }}
//                                 className={`rounded-2xl p-6 text-center shadow-sm border cursor-pointer select-none transition-colors duration-300 ${
//                                     dept.name === 'Emergency' ? 'bg-red-50 border-red-100' : 'bg-white border-gray-100'
//                                 }`}
//                             >
//                                 <motion.div
//                                     whileHover={
//                                         dept.name === 'Cardiology'
//                                             ? { scale: [1, 1.2, 1, 1.2, 1], transition: { duration: 1.2, repeat: Infinity } }
//                                             : dept.name === 'Neurology'
//                                             ? { opacity: [1, 0.4, 1, 0.4, 1], scale: 1.1, transition: { duration: 1.0, repeat: Infinity } }
//                                             : dept.name === 'Ophthalmology'
//                                             ? { scaleY: [1, 0.2, 1, 0.2, 1], transition: { duration: 1.2, repeat: Infinity } }
//                                             : dept.name === 'Dentistry'
//                                             ? { rotate: [0, 8, -8, 0], transition: { duration: 0.9, repeat: Infinity } }
//                                             : dept.name === 'Gynecology'
//                                             ? { y: [0, -6, 0, -3, 0], transition: { duration: 1.4, repeat: Infinity } }
//                                             : dept.name === 'Pediatrics'
//                                             ? { y: [0, -8, 0], scale: [1, 1.15, 1], transition: { duration: 1.0, repeat: Infinity } }
//                                             : dept.name === 'Orthopedics'
//                                             ? { rotate: [0, -10, 10, -10, 0], transition: { duration: 1.0, repeat: Infinity } }
//                                             : dept.name === 'Pathology'
//                                             ? { rotate: 360, transition: { duration: 2.0, ease: "linear", repeat: Infinity } }
//                                             : dept.name === 'Radiology'
//                                             ? { scale: [1, 1.2, 1], opacity: [1, 0.6, 1], transition: { duration: 1.4, repeat: Infinity } }
//                                             : dept.name === 'Emergency'
//                                             ? { scale: [1, 1.2, 1], transition: { duration: 0.8, repeat: Infinity } }
//                                             : dept.name === 'General Medicine'
//                                             ? { rotate: [0, 8, -8, 0], scale: 1.05, transition: { duration: 1.2, repeat: Infinity } }
//                                             : dept.name === 'General Surgery'
//                                             ? { rotate: [0, -15, 15, 0], scale: 1.1, transition: { duration: 1.0, repeat: Infinity } }
//                                             : { scale: 1.1 }
//                                     }
//                                     className="text-4xl mb-3 will-change-transform inline-block"
//                                 >
//                                     {dept.icon}
//                                 </motion.div>
//                                 <h3 className="font-bold text-gray-900 text-sm mb-1">{dept.name}</h3>
//                                 <p className="text-red-600 text-xs font-semibold">{dept.patients}</p>
//                                 <p className="text-gray-400 text-xs">patients treated</p>
//                             </motion.div>
//                         ))}
//                     </motion.div>
//                 </div>
//             </section>

//             {/* CTA Section */}
//             <section className="py-20 px-6 md:px-20 bg-gradient-to-br from-blue-950 to-blue-900">
//                 <div className="max-w-4xl mx-auto text-center">
//                     <motion.h2
//                         initial={{ opacity: 0, y: 40 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         className="text-4xl font-bold text-white mb-6"
//                     >
//                         Help Us Keep Healthcare <span className="text-red-400">Free</span>
//                     </motion.h2>
//                     <motion.p
//                         initial={{ opacity: 0, y: 20 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         transition={{ delay: 0.2 }}
//                         className="text-blue-200 mb-8 text-lg"
//                     >
//                         Your donation directly funds free treatment for patients who cannot afford healthcare.
//                     </motion.p>
//                     <motion.a
//                         href="/donate-pkr"
//                         whileHover={{
//                             scale: 1.05,
//                             boxShadow: '0 15px 35px rgba(220,38,38,0.4)',
//                             y: -3,
//                         }}
//                         whileTap={{ scale: 0.95 }}
//                         className="inline-block bg-red-600 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all"
//                     >
//                         Donate Now →
//                     </motion.a>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default HealthCare;




import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { STORAGE_URL } from '../services/config';

const departments = [
    { icon: '❤️', name: 'Cardiology', patients: '50,000+' },
    { icon: '🧠', name: 'Neurology', patients: '30,000+' },
    { icon: '👁️', name: 'Ophthalmology', patients: '80,000+' },
    { icon: '🦷', name: 'Dentistry', patients: '40,000+' },
    { icon: '🤰', name: 'Gynecology', patients: '90,000+' },
    { icon: '🧒', name: 'Pediatrics', patients: '120,000+' },
    { icon: '🦴', name: 'Orthopedics', patients: '45,000+' },
    { icon: '🔬', name: 'Pathology', patients: '200,000+' },
    { icon: '☢️', name: 'Radiology', patients: '150,000+' },
    { icon: '🏥', name: 'Emergency', patients: '300,000+' },
    { icon: '💊', name: 'General Medicine', patients: '500,000+' },
    { icon: '🔪', name: 'General Surgery', patients: '60,000+' },
];

// Derive slug from name — matches Laravel's Str::slug()
const toSlug = (name) => name.toLowerCase().replace(/\s+/g, '-');

// Grid layout orchestration variants
const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const HealthCare = () => {
    const mainRef = useRef(null);
    const mainInView = useInView(mainRef, { once: true, margin: '-100px' });
    
    const deptRef = useRef(null);
    const deptInView = useInView(deptRef, { once: true, margin: '-100px' });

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
                        Health Care
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-sm"
                    >
                        <span>Home</span>
                        <span>›</span>
                        <span className="text-white">Health Care</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Main Section */}
            <section ref={mainRef} className="py-20 px-6 md:px-20 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">

                    {/* Left Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -80 }}
                        animate={mainInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8 }}
                        style={{ perspective: '1000px' }}
                        className="flex-1 relative w-full"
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
                                src={`${STORAGE_URL}/healthcare.jpg`}
                                alt="Sughra Shafi Medical Complex facilities"
                                className="w-full h-[420px] object-cover"
                            />
                        </motion.div>

                        {/* Floating Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={mainInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 0.6, type: 'spring' }}
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            className="absolute -bottom-6 -right-6 bg-red-600 text-white rounded-2xl shadow-2xl px-6 py-4 text-center select-none"
                        >
                            <div className="text-2xl font-bold">24/7</div>
                            <div className="text-xs opacity-80">Emergency Care</div>
                        </motion.div>
                    </motion.div>

                    {/* Right Text */}
                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        animate={mainInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Free Healthcare
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
                            World Class Care <span className="text-blue-950">For Everyone</span>
                        </h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            Healthcare is essential for the survival of all — it is not a luxury.
                            Sahara For Life Trust believes that every human being deserves access
                            to quality medical care regardless of their financial status.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            Our flagship project, <strong>Sughra Shafi Medical Complex Narowal</strong>,
                            is a 600-bed ISO-certified general teaching hospital providing state-of-the-art
                            healthcare facilities to over 4.5 million people in remote areas of Pakistan.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-8">
                            All medical and surgical services including emergencies are offered
                            <strong> 24/7 free of cost</strong>, maintaining the highest quality
                            of healthcare standards.
                        </p>

                        {/* Feature List */}
                        <div className="space-y-3">
                            {[
                                'ISO Certified 600-Bed Hospital',
                                '24/7 Emergency Services',
                                'Free OPD & Indoor Treatment',
                                'State of the Art Diagnostic Lab',
                                'Modern Operation Theatres',
                                'Free Medicines for All Patients',
                            ].map((feature, index) => (
                                <motion.div
                                    key={feature}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={mainInView ? { opacity: 1, x: 0 } : {}}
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

            {/* Departments Section */}
            <section ref={deptRef} className="py-20 px-6 md:px-20 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={deptInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-14"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Specialties
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900">
                            Our <span className="text-blue-950">Departments</span>
                        </h2>
                    </motion.div>

                    <motion.div 
                        variants={containerVariants}
                        initial="hidden"
                        animate={deptInView ? "show" : "hidden"}
                        className="grid grid-cols-2 md:grid-cols-4 gap-6"
                    >
                        {departments.map((dept) => (
                            // ── Only change from original: wrapped in Link ──
                            <Link
                                key={dept.name}
                                to={`/healthcare/${toSlug(dept.name)}`}
                                className="block no-underline"
                            >
                                <motion.div
                                    variants={itemVariants}
                                    whileHover={{
                                        y: -10,
                                        scale: 1.03,
                                        boxShadow: '0 30px 60px rgba(0,0,0,0.12)',
                                    }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                    className={`rounded-2xl p-6 text-center shadow-sm border cursor-pointer select-none transition-colors duration-300 h-full ${
                                        dept.name === 'Emergency' ? 'bg-red-50 border-red-100' : 'bg-white border-gray-100'
                                    }`}
                                >
                                    <motion.div
                                        whileHover={
                                            dept.name === 'Cardiology'
                                                ? { scale: [1, 1.2, 1, 1.2, 1], transition: { duration: 1.2, repeat: Infinity } }
                                                : dept.name === 'Neurology'
                                                ? { opacity: [1, 0.4, 1, 0.4, 1], scale: 1.1, transition: { duration: 1.0, repeat: Infinity } }
                                                : dept.name === 'Ophthalmology'
                                                ? { scaleY: [1, 0.2, 1, 0.2, 1], transition: { duration: 1.2, repeat: Infinity } }
                                                : dept.name === 'Dentistry'
                                                ? { rotate: [0, 8, -8, 0], transition: { duration: 0.9, repeat: Infinity } }
                                                : dept.name === 'Gynecology'
                                                ? { y: [0, -6, 0, -3, 0], transition: { duration: 1.4, repeat: Infinity } }
                                                : dept.name === 'Pediatrics'
                                                ? { y: [0, -8, 0], scale: [1, 1.15, 1], transition: { duration: 1.0, repeat: Infinity } }
                                                : dept.name === 'Orthopedics'
                                                ? { rotate: [0, -10, 10, -10, 0], transition: { duration: 1.0, repeat: Infinity } }
                                                : dept.name === 'Pathology'
                                                ? { rotate: 360, transition: { duration: 2.0, ease: "linear", repeat: Infinity } }
                                                : dept.name === 'Radiology'
                                                ? { scale: [1, 1.2, 1], opacity: [1, 0.6, 1], transition: { duration: 1.4, repeat: Infinity } }
                                                : dept.name === 'Emergency'
                                                ? { scale: [1, 1.2, 1], transition: { duration: 0.8, repeat: Infinity } }
                                                : dept.name === 'General Medicine'
                                                ? { rotate: [0, 8, -8, 0], scale: 1.05, transition: { duration: 1.2, repeat: Infinity } }
                                                : dept.name === 'General Surgery'
                                                ? { rotate: [0, -15, 15, 0], scale: 1.1, transition: { duration: 1.0, repeat: Infinity } }
                                                : { scale: 1.1 }
                                        }
                                        className="text-4xl mb-3 will-change-transform inline-block"
                                    >
                                        {dept.icon}
                                    </motion.div>
                                    <h3 className="font-bold text-gray-900 text-sm mb-1">{dept.name}</h3>
                                    <p className="text-red-600 text-xs font-semibold">{dept.patients}</p>
                                    <p className="text-gray-400 text-xs">patients treated</p>
                                </motion.div>
                            </Link>
                        ))}
                    </motion.div>
                </div>
            </section>
            {/* Gallery Section */}
<section className="py-20 px-6 md:px-20 bg-white">
    <div className="max-w-7xl mx-auto">
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
        >
            <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                Our Facilities
            </span>
            <h2 className="text-4xl font-bold text-gray-900">
                Inside <span className="text-blue-950">SSMCN</span>
            </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
                'DSC_0030.jpg', 'IMG_7850.jpg', 'DSC_0038.jpg',
                'IMG_7857.jpg', 'DSC_3004.jpg', 'IMG_6777.jpg',
            ].map((img, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.03 }}
                    className="rounded-2xl overflow-hidden aspect-video shadow-sm"
                >
                    <img
                        src={`${STORAGE_URL}/${img}`}
                        alt={`SSMCN facility ${i + 1}`}
                        className="w-full h-full object-cover"
                    />
                </motion.div>
            ))}
        </div>
    </div>
</section>

            {/* CTA Section */}
            <section className="py-20 px-6 md:px-20 bg-gradient-to-br from-blue-950 to-blue-900">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-bold text-white mb-6"
                    >
                        Help Us Keep Healthcare <span className="text-red-400">Free</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-blue-200 mb-8 text-lg"
                    >
                        Your donation directly funds free treatment for patients who cannot afford healthcare.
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

export default HealthCare;