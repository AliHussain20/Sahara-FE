import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const trustees = [
    {
        name: 'Abrar Ul Haq',
        role: 'Founder & Chairman',
        image: 'https://pbs.twimg.com/media/D6gkuS_VUAImRy0.jpg',
        bio: 'Sitara-e-Eisar, Tamgha-e-Imtiaz. Founder of Sahara For Life Trust and OIC\'s first ever Humanitarian Ambassador.',
        country: '🇵🇰 Pakistan',
    },
    {
        name: 'Major (R) Israr Ul Haq Kahlon',
        role: 'Executive Director',
        image: 'https://scontent.flhe33-1.fna.fbcdn.net/v/t1.6435-9/93933282_1108205332911795_1086932518969540608_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=VuFKECnqHfkQ7kNvwGMt0ew&_nc_oc=Adrx3j01rTnsh_ofpVBxgFy-xQVUKUvltwudc72kq4wX8b26lCe5a_kcuNl2dKL3Wqk&_nc_zt=23&_nc_ht=scontent.flhe33-1.fna&_nc_gid=5dIUxRl_-3-X-SfWOhC7FQ&_nc_ss=7b289&oh=00_Af70rEtY_g_NKzpa1E-hoKpQcH9Dh-C-JAw4wTBMWkuwng&oe=6A338B82',
        bio: 'An active politician and social worker from Narowal playing a pivotal role in operations of Sahara For Life Trust.',
        country: '🇵🇰 Pakistan',
    },
    {
        name: 'Dr. Muhammad Amjad',
        role: 'Medical Director',
        image: 'https://saharaforlife.org/wp-content/uploads/2019/05/abrar.jpg',
        bio: 'Leading the medical operations at Sughra Shafi Medical Complex with decades of experience in healthcare management.',
        country: '🇵🇰 Pakistan',
    },
    {
        name: 'Selva Abbas',
        role: 'UK Representative',
        image: 'https://saharaforlife.org/wp-content/uploads/2022/06/DSC_2672.webp',
        bio: 'Senior Manager Banking. Proud volunteer for the UK team, supporting Sahara\'s mission across the United Kingdom.',
        country: '🇬🇧 United Kingdom',
    },
    {
        name: 'Waleed Saleem',
        role: 'Finance Advisor',
        image: 'https://saharaforlife.org/wp-content/uploads/2023/09/IMG_7453-1024x683.jpg',
        bio: 'Senior Consultant in Finance Strategy. Witnessed first-hand how donations are deployed to areas of greatest need.',
        country: '🇦🇪 UAE',
    },
    {
        name: 'Fahad Khan',
        role: 'Youth Ambassador',
        image: 'https://saharaforlife.org/wp-content/uploads/2023/09/369191240_766300315506314_7255617930391248957_n-1.jpg',
        bio: 'Dedicated to spreading awareness about Sahara\'s mission among the youth and next generation of philanthropists.',
        country: '🇺🇸 USA',
    },
];

const TrusteeCard = ({ trustee, index }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 60, rotateX: -15 }}
            animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.12 }}
            style={{ perspective: '1000px' }}
        >
            <motion.div
                whileHover={{
                    y: -12,
                    boxShadow: '0 40px 80px rgba(0,0,0,0.15)',
                    scale: 1.02,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden h-full"
            >
                {/* Image */}
                <div className="relative overflow-hidden h-64 group">
                    <img
                        src={trustee.image}
                        alt={trustee.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={e => e.target.src = 'https://saharaforlife.org/wp-content/uploads/2022/06/DSC_2672.webp'}
                    />
                    <div className="absolute inset-0 bg-blue-950/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Country Badge */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-gray-700">
                        {trustee.country}
                    </div>
                </div>

                {/* Content */}
                <div className="p-6">
                    <h3 className="font-bold text-gray-900 text-lg mb-1">{trustee.name}</h3>
                    <p className="text-red-600 font-semibold text-sm mb-3">{trustee.role}</p>
                    <p className="text-gray-500 text-sm leading-relaxed">{trustee.bio}</p>
                </div>

                {/* Bottom accent */}
                <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: '100%' } : {}}
                    transition={{ duration: 0.8, delay: index * 0.12 + 0.4 }}
                    className="h-1 bg-gradient-to-r from-blue-950 to-red-600"
                />
            </motion.div>
        </motion.div>
    );
};

const BoardOfTrustees = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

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
                        Our Leadership
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold text-white mb-4"
                    >
                        Board of Trustees
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-sm"
                    >
                        <span>Home</span>
                        <span>›</span>
                        <span>About</span>
                        <span>›</span>
                        <span className="text-white">Board of Trustees</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Intro Section */}
            <section className="py-16 px-20 bg-white">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        ref={ref}
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            The People Behind The Mission
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900 mb-6">
                            Meet Our <span className="text-blue-950">Board</span>
                        </h2>
                        <p className="text-gray-500 text-lg leading-relaxed">
                            Sahara For Life Trust is governed by a dedicated board of trustees
                            from Pakistan, UK, USA and Australia — all united by a single mission
                            to bring quality healthcare and education to the most underserved
                            communities of Pakistan.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Trustees Grid */}
            <section className="py-10 px-20 pb-20 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {trustees.map((trustee, index) => (
                            <TrusteeCard
                                key={trustee.name}
                                trustee={trustee}
                                index={index}
                            />
                        ))}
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
                        Join Our <span className="text-red-400">Mission</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-blue-200 mb-8 text-lg"
                    >
                        Whether as a donor, volunteer or trustee — there are many ways
                        to be part of the Sahara For Life Trust family.
                    </motion.p>
                    <div className="flex gap-4 justify-center">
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
                        <motion.a
                            href="/contact"
                            whileHover={{
                                scale: 1.05,
                                boxShadow: '0 15px 35px rgba(255,255,255,0.1)',
                                y: -3,
                            }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-block bg-white/10 border border-white/30 text-white px-10 py-4 rounded-xl font-bold text-lg"
                        >
                            Contact Us →
                        </motion.a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BoardOfTrustees;