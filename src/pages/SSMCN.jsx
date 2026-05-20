import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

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
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const facilRef = useRef(null);
    const facilInView = useInView(facilRef, { once: true, margin: '-100px' });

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
                        Our Flagship Project
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-4xl font-bold text-white mb-4"
                    >
                        Sughra Shafi Medical Complex
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.35 }}
                        className="text-blue-200 text-sm mb-3"
                    >
                        Narowal, Punjab, Pakistan
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-sm"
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
                                src="https://saharaforlife.org/wp-content/uploads/2022/06/DSC_2672.webp"
                                alt="Sughra Shafi Medical Complex"
                                className="w-full h-[420px] object-cover"
                            />
                        </motion.div>

                        {/* ISO Badge */}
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

                        {/* Est Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 0.7, type: 'spring' }}
                            whileHover={{ scale: 1.1, rotate: -5 }}
                            className="absolute -top-6 -left-6 bg-blue-950 text-white rounded-2xl shadow-2xl px-6 py-4 text-center"
                        >
                            <div className="text-2xl font-bold">2003</div>
                            <div className="text-xs opacity-80">Established</div>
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
                            SSMCN
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
                            600 Bed <span className="text-blue-950">ISO Certified</span> Hospital
                        </h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            Sughra Shafi Medical Complex Narowal is the flagship project of
                            Sahara For Life Trust, established in 2003. It is a 600-bed
                            ISO-certified general teaching hospital providing state-of-the-art
                            healthcare to over 4.5 million people in remote areas of Pakistan.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            All medical and surgical services including emergencies are offered
                            24/7 completely free of cost. The hospital is PMDC certified and
                            affiliated with leading medical universities across Pakistan.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-8">
                            Located at 2-KM Muridke Road, Narowal, the complex serves as a
                            beacon of hope for communities that previously had no access to
                            quality healthcare within hundreds of kilometers.
                        </p>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { number: '600+', label: 'Hospital Beds' },
                                { number: '6M+', label: 'Patients Treated' },
                                { number: '24/7', label: 'Emergency Care' },
                                { number: '50+', label: 'Departments' },
                            ].map((stat, index) => (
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

            {/* Facilities Section */}
            <section ref={facilRef} className="py-20 px-20 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={facilInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-14"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            What We Offer
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900">
                            Hospital <span className="text-blue-950">Facilities</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {facilities.map((facility, index) => (
                            <motion.div
                                key={facility.title}
                                initial={{ opacity: 0, y: 40 }}
                                animate={facilInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: index * 0.08, duration: 0.5 }}
                                whileHover={{
                                    y: -10,
                                    boxShadow: '0 30px 60px rgba(0,0,0,0.12)',
                                    scale: 1.03,
                                }}
                                transition={{ type: 'spring', stiffness: 300 }}
                                className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100"
                            >
                                <motion.div
                                    whileHover={
                                        facility.title === 'Cardiac Unit'
                                            ? { scale: [1, 1.3, 1, 1.3, 1], transition: { duration: 1.2, repeat: Infinity } }
                                            : { rotate: [0, -10, 10, 0], scale: 1.2, transition: { duration: 0.5 } }
                                    }
                                    className="text-4xl mb-3"
                                >
                                    {facility.icon}
                                </motion.div>
                                <h3 className="font-bold text-gray-900 text-sm mb-2">{facility.title}</h3>
                                <p className="text-gray-400 text-xs leading-relaxed">{facility.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Location Section */}
            <section className="py-20 px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-14"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Find Us
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900">
                            Our <span className="text-blue-950">Location</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        {/* Map */}
                        <motion.div
                            initial={{ opacity: 0, x: -60 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="rounded-2xl overflow-hidden shadow-2xl h-80"
                        >
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.123!2d74.364255!3d32.1045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391f2b1234567890%3A0xabcdef1234567890!2sSughra%20Shafi%20Medical%20Complex!5e0!3m2!1sen!2s!4v1234567890"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                title="SSMCN Location"
                            />
                        </motion.div>

                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 60 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            {[
                                { icon: '📍', title: 'Address', info: '2-KM Muridke Road, Narowal, Punjab, Pakistan' },
                                { icon: '📞', title: 'Phone', info: '(0542) 413406' },
                                { icon: '✉️', title: 'Email', info: 'info@saharaforlife.org' },
                                { icon: '🕐', title: 'Hours', info: '24/7 — Emergency services always open' },
                            ].map((item, index) => (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ x: 6 }}
                                    className="flex items-start gap-4 bg-gray-50 rounded-2xl p-5 border border-gray-100"
                                >
                                    <span className="text-3xl">{item.icon}</span>
                                    <div>
                                        <h3 className="font-bold text-blue-950 mb-1">{item.title}</h3>
                                        <p className="text-gray-500 text-sm">{item.info}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section
                className="py-20 px-20"
                style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)' }}
            >
                <div className="max-w-4xl mx-auto text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-bold text-white mb-6"
                    >
                        Support <span className="text-red-400">SSMCN</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-blue-200 mb-8 text-lg"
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

export default SSMCN;