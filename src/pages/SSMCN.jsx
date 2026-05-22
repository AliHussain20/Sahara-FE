import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { STORAGE_URL } from '../services/config';

const facilities = [
    { icon: '🏥', title: 'General OPD', description: 'Daily outpatient services for hundreds of patients from Narowal and surrounding areas.' },
    { icon: '🔬', title: 'Diagnostic Lab', description: 'State of the art pathology laboratory with modern equipment for accurate diagnostics.' },
    { icon: '☢️', title: 'Radiology', description: 'X-Ray, Ultrasound, CT Scan and MRI services available for all patients free of cost.' },
    { icon: '🔪', title: 'Operation Theatres', description: 'Multiple modern operation theatres performing hundreds of surgeries every month.' },
    { icon: '👶', title: 'Maternity Ward', description: 'Complete maternity services including prenatal care, delivery and postnatal support.' },
    { icon: '🛏️', title: '600 Bed Facility', description: 'A fully equipped 600-bed hospital providing indoor care to patients across the region.' },
    { icon: '🚑', title: 'Emergency Unit', description: '24/7 emergency services with trained staff ready to handle all medical emergencies.' },
    { icon: '❤️', title: 'Cardiac Unit', description: 'Specialized cardiac care unit serving heart patients from across Punjab and beyond.' },
];

const SSMCN = () => {
    const mainSectionRef = useRef(null);
    const isMainInView = useInView(mainSectionRef, { once: true, margin: '-100px' });
    
    const facilSectionRef = useRef(null);
    const isFacilInView = useInView(facilSectionRef, { once: true, margin: '-100px' });

    return (
        <div className="pt-[112px] bg-white text-gray-900 overflow-x-hidden">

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
                
                <div className="text-center relative z-10 px-4">
                    <motion.p
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="text-red-400 font-semibold text-xs sm:text-sm uppercase tracking-widest mb-2 sm:mb-3"
                    >
                        Our Flagship Project
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="text-2xl sm:text-4xl font-bold text-white mb-3 sm:mb-4"
                    >
                        Sughra Shafi Medical Complex
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.35, duration: 0.4 }}
                        className="text-blue-200 text-xs sm:text-sm mb-3"
                    >
                        Narowal, Punjab, Pakistan
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-xs sm:text-sm"
                    >
                        <span>Home</span>
                        <span>›</span>
                        <span>Projects</span>
                        <span>›</span>
                        <span className="text-white">SSMCN</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Main Section */}
            <section ref={mainSectionRef} className="py-16 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-20 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

                    {/* Left Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -80 }}
                        animate={isMainInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8 }}
                        style={{ perspective: '1000px' }}
                        className="w-full lg:flex-1 relative mb-6 lg:mb-0 max-w-md lg:max-w-none mx-auto"
                    >
                        <motion.div
                            whileHover={{
                                rotateY: -5,
                                rotateX: 3,
                                scale: 1.02,
                                boxShadow: '0 40px 80px rgba(0,0,0,0.2)',
                            }}
                            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                            style={{ transformStyle: 'preserve-3d' }}
                            className="rounded-2xl overflow-hidden shadow-2xl"
                        >
                            <img
                                src={`${STORAGE_URL}/hospital-main.webp`}
                                alt="Sughra Shafi Medical Complex Facility Front View"
                                className="w-full h-[300px] sm:h-[420px] object-cover"
                            />
                        </motion.div>

                        {/* ISO Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={isMainInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-red-600 text-white rounded-2xl shadow-2xl px-4 py-3 sm:px-6 sm:py-4 text-center z-10"
                        >
                            <div className="text-xl sm:text-2xl font-bold">ISO</div>
                            <div className="text-[10px] sm:text-xs opacity-80">Certified</div>
                        </motion.div>

                        {/* Est Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={isMainInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 0.7, type: 'spring', stiffness: 260, damping: 20 }}
                            whileHover={{ scale: 1.1, rotate: -5 }}
                            className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 bg-blue-950 text-white rounded-2xl shadow-2xl px-4 py-3 sm:px-6 sm:py-4 text-center z-10"
                        >
                            <div className="text-xl sm:text-2xl font-bold">2003</div>
                            <div className="text-[10px] sm:text-xs opacity-80">Established</div>
                        </motion.div>
                    </motion.div>

                    {/* Right Text Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        animate={isMainInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-full lg:flex-1"
                    >
                        <span className="text-red-600 font-semibold text-xs sm:text-sm uppercase tracking-widest mb-2 block">
                            SSMCN
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
                            600 Bed <span className="text-blue-950">ISO Certified</span> Hospital
                        </h2>
                        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4">
                            Sughra Shafi Medical Complex Narowal is the flagship project of
                            Sahara For Life Trust, established in 2003. It is a 600-bed
                            ISO-certified general teaching hospital providing state-of-the-art
                            healthcare to over 4.5 million people in remote areas of Pakistan.
                        </p>
                        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4">
                            All medical and surgical services including emergencies are offered
                            24/7 completely free of cost. The hospital is PMDC certified and
                            affiliated with leading medical universities across Pakistan.
                        </p>
                        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8">
                            Located at 2-KM Muridke Road, Narowal, the complex serves as a
                            beacon of hope for communities that previously had no access to
                            quality healthcare within hundreds of kilometers.
                        </p>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-3 sm:gap-4">
                            {[
                                { number: '600+', label: 'Hospital Beds' },
                                { number: '6M+', label: 'Patients Treated' },
                                { number: '24/7', label: 'Emergency Care' },
                                { number: '50+', label: 'Departments' },
                            ].map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isMainInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: index * 0.1 + 0.5, duration: 0.5 }}
                                    whileHover={{
                                        scale: 1.05,
                                        y: -4,
                                        boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                                    }}
                                    className="bg-blue-50 rounded-xl px-4 py-3 sm:px-6 sm:py-4 border border-blue-100 transition-colors duration-200"
                                >
                                    <div className="text-xl sm:text-2xl font-bold text-blue-950">{stat.number}</div>
                                    <div className="text-xs sm:text-sm text-gray-500 mt-0.5 sm:mt-1">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Facilities Section */}
            <section ref={facilSectionRef} className="py-16 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-20 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isFacilInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-10 sm:mb-14"
                    >
                        <span className="text-red-600 font-semibold text-xs sm:text-sm uppercase tracking-widest mb-2 block">
                            What We Offer
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                            Hospital <span className="text-blue-950">Facilities</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                        {facilities.map((facility, index) => (
                            <motion.div
                                key={facility.title}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isFacilInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: index * 0.06, duration: 0.5 }}
                                whileHover={{
                                    y: -8,
                                    boxShadow: '0 25px 50px rgba(0,0,0,0.1)',
                                    scale: 1.02,
                                }}
                                className="bg-white rounded-2xl p-5 sm:p-6 text-center shadow-sm border border-gray-100 flex flex-col items-center"
                            >
                                <motion.div
                                    whileHover={
                                        facility.title === 'Cardiac Unit'
                                            ? { scale: [1, 1.25, 1, 1.25, 1], transition: { duration: 1.2, repeat: Infinity } }
                                            : { rotate: [0, -10, 10, 0], scale: 1.15, transition: { duration: 0.4 } }
                                    }
                                    className="text-3xl sm:text-4xl mb-3 select-none"
                                >
                                    {facility.icon}
                                </motion.div>
                                <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1.5 sm:mb-2">{facility.title}</h3>
                                <p className="text-gray-500 text-xs leading-relaxed max-w-[240px]">{facility.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Location Section */}
            <section className="py-16 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-10 sm:mb-14"
                    >
                        <span className="text-red-600 font-semibold text-xs sm:text-sm uppercase tracking-widest mb-2 block">
                            Find Us
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                            Our <span className="text-blue-950">Location</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        {/* Map Container */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.7 }}
                            className="rounded-2xl overflow-hidden shadow-xl h-64 sm:h-80 w-full border border-gray-100"
                        >
                            <iframe
                                src="https://maps.google.com/maps?q=Sughra%20Shafi%20Medical%20Complex%20Narowal&t=&z=13&ie=UTF8&iwloc=&output=embed"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                title="SSMCN Interactive Google Map Location"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </motion.div>

                        {/* Contact Information */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.7 }}
                            className="space-y-4 sm:space-y-5"
                        >
                            {[
                                { icon: '📍', title: 'Address', info: '2-KM Muridke Road, Narowal, Punjab, Pakistan' },
                                { icon: '📞', title: 'Phone', info: '(0542) 413406' },
                                { icon: '✉️', title: 'Email', info: 'info@saharaforlife.org' },
                                { icon: '🕐', title: 'Hours', info: '24/7 — Emergency services always open' },
                            ].map((item, index) => (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.08, duration: 0.4 }}
                                    whileHover={{ x: 6 }}
                                    className="flex items-start gap-4 bg-gray-50 rounded-2xl p-4 sm:p-5 border border-gray-100 transition-colors duration-200"
                                >
                                    <span className="text-2xl sm:text-3xl select-none" role="img" aria-label={item.title}>{item.icon}</span>
                                    <div>
                                        <h3 className="font-bold text-blue-950 text-sm sm:text-base mb-0.5 sm:mb-1">{item.title}</h3>
                                        <p className="text-gray-600 text-xs sm:text-sm">{item.info}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Call To Action Section */}
            <section
                className="py-16 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-20"
                style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)' }}
            >
                <div className="max-w-4xl mx-auto text-center px-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl sm:text-4xl font-bold text-white mb-4 sm:mb-6"
                    >
                        Support <span className="text-red-400">SSMCN</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15, duration: 0.5 }}
                        className="text-blue-200 mb-6 sm:mb-8 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
                    >
                        Your donation directly funds free treatment for millions of patients
                        at Sughra Shafi Medical Complex Narowal.
                    </motion.p>
                    <motion.a
                        href="/donate-pkr"
                        whileHover={{
                            scale: 1.05,
                            boxShadow: '0 15px 35px rgba(220,38,38,0.4)',
                            y: -3,
                        }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                        className="inline-block bg-red-600 text-white px-8 py-3.5 sm:px-10 sm:py-4 rounded-xl font-bold text-base sm:text-lg shadow-md tracking-wide"
                    >
                        Donate Now →
                    </motion.a>
                </div>
            </section>
        </div>
    );
};

export default SSMCN;