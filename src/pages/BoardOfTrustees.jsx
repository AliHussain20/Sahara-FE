import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { STORAGE_URL } from '../services/config';

// Global Data Store Array containing official profiles
const trusteesData = [
    {
        name: 'Abrar Ul Haq',
        role: 'Founder & Chairman',
        image: 'images/AbrarUlHaq.jpg',
        bio: "Sitara-e-Eisar, Tamgha-e-Imtiaz. Renowned Pakistani singer, philanthropist, and OIC's first ever Humanitarian Ambassador.",
        country: 'Pakistan',
        flag: '🇵🇰'
    },
    {
        name: 'Major (R) Israr Ul Haq',
        role: 'Executive Director',
        image: 'images/IsrarUlHaq.jpg',
        bio: 'An active social worker and administrator playing a pivotal role in the operational management and expansion of the trust.',
        country: 'Pakistan',
        flag: '🇵🇰'
    },
    {
        name: 'Dr. Muhammad Amjad',
        role: 'Medical Director / Trustee',
        image: 'images/hospital-main.webp',
        bio: 'Leading medical operations and clinical standards at Sughra Shafi Medical Complex with extensive experience in healthcare delivery.',
        country: 'Pakistan',
        flag: '🇵🇰'
    },
    {
        name: 'Prof. Dr. Sameera Kahlon',
        role: 'Trustee',
        image: 'images/trustee-sameera.jpg',
        bio: 'Dedicated medical professional and academic contributing critical healthcare insights and governance to the hospital boards.',
        country: 'Pakistan',
        flag: '🇵🇰'
    },
    {
        name: 'Mr. Muhammad Ejaz',
        role: 'Trustee',
        image: 'images/trustee-ejaz.jpg',
        bio: 'Corporate leader advising on administrative framework alignments, resource allocations, and operational compliance setups.',
        country: 'Pakistan',
        flag: '🇵🇰'
    },
    {
        name: 'Sheikh Muhammad Younas',
        role: 'Trustee',
        image: 'images/trustee-younas.jpg',
        bio: 'Prominent industrialist and long-term philanthropist supporting structural welfare outreach programs across regional networks.',
        country: 'Pakistan',
        flag: '🇵🇰'
    },
    {
        name: 'Mr. Javaid Kahlon',
        role: 'Trustee',
        image: 'images/trustee-javaid.jpg',
        bio: 'Business executive focusing on developmental strategy oversight, transparent resource tracking, and field infrastructure audits.',
        country: 'Pakistan',
        flag: '🇵🇰'
    },
    {
        name: 'Mr. Muhammad Ramzan',
        role: 'Trustee',
        image: 'images/trustee-ramzan.jpg',
        bio: 'Strategic project development consultant tracking local community needs to optimize target-based aid delivery schemes.',
        country: 'Pakistan',
        flag: '🇵🇰'
    },
    {
        name: 'Mr. Selva Abbas',
        role: 'UK Representative / Trustee',
        image: 'images/trustee-4.jpg',
        bio: 'Senior Manager Banking. Heading UK structural operations and coordinating overseas mobilization drives and international campaigns.',
        country: 'United Kingdom',
        flag: '🇬🇧'
    },
    {
        name: 'Mr. Waleed Saleem',
        role: 'Finance Advisor / Trustee',
        image: 'images/trustee-5.jpg',
        bio: 'Senior Consultant in Finance Strategy, ensuring fiscal transparency, international auditing alignment, and strategic asset distributions.',
        country: 'UAE',
        flag: '🇦🇪'
    },
    {
        name: 'Mr. Fahad Khan',
        role: 'Youth Ambassador / Trustee',
        image: 'images/trustee-3.jpg',
        bio: 'Driving global advocacy frameworks, institutional charity alliances, and next-generation philanthropic outreach in North America.',
        country: 'USA',
        flag: '🇺🇸'
    }
];

// Fallback path handler mapping internal resource routes securely
const getTrusteeAssetUrl = (imagePath) => {
    if (!imagePath) return 'https://saharaforlife.org/wp-content/uploads/2022/06/DSC_2672.webp';
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) return imagePath;
    const cleanPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
    return STORAGE_URL ? `${STORAGE_URL}${cleanPath}` : `http://127.0.0.1:8000/storage${cleanPath}`;
};

const TrusteeCard = ({ trustee, index }) => {
    const cardRef = useRef(null);
    const isCardInView = useInView(cardRef, { once: true, margin: '-40px' });

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 50, rotateX: -10 }}
            animate={isCardInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
            transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
            style={{ perspective: '1000px' }}
            className="h-full"
        >
            <motion.div
                whileHover={{ y: -8, boxShadow: '0 30px 60px rgba(0,0,0,0.12)' }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden h-full flex flex-col justify-between"
            >
                <div>
                    <div className="relative overflow-hidden h-64 bg-gray-100 group">
                        <img
                            src={getTrusteeAssetUrl(trustee.image)}
                            alt={trustee.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = 'https://saharaforlife.org/wp-content/uploads/2022/06/DSC_2672.webp';
                            }}
                        />
                        <div className="absolute inset-0 bg-blue-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-bold text-gray-800 shadow-sm flex items-center gap-1.5">
                            <span>{trustee.flag}</span> {trustee.country}
                        </div>
                    </div>

                    <div className="p-6">
                        <h3 className="font-bold text-gray-900 text-lg mb-1">{trustee.name}</h3>
                        <p className="text-red-600 font-semibold text-xs tracking-wider uppercase mb-3.5">{trustee.role}</p>
                        <p className="text-gray-500 text-sm leading-relaxed line-clamp-4">{trustee.bio}</p>
                    </div>
                </div>

                <motion.div 
                    initial={{ width: 0 }}
                    animate={isCardInView ? { width: '100%' } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="h-1 bg-gradient-to-r from-blue-950 to-red-600 w-full" 
                />
            </motion.div>
        </motion.div>
    );
};

const BoardOfTrustees = () => {
    const mainSectionRef = useRef(null);
    const isMainInView = useInView(mainSectionRef, { once: true });
    const [selectedFilter, setSelectedFilter] = useState('All');

    const uniqueCountries = ['All', 'Pakistan', 'United Kingdom', 'USA', 'UAE'];

    const filteredTrustees = selectedFilter === 'All' 
        ? trusteesData 
        : trusteesData.filter(t => t.country === selectedFilter);

    return (
        <div className="pt-[112px] bg-white">
            {/* ========== PAGE HERO HEADER ========== */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative h-64 flex items-center justify-center overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)' }}
            >
                <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-600/10 rounded-full translate-x-1/2 translate-y-1/2 pointer-events-none" />
                
                <div className="text-center relative z-10 px-4">
                    <motion.p
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-red-400 font-semibold text-sm uppercase tracking-widest mb-2"
                    >
                        Our Leadership
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-4xl sm:text-5xl font-bold text-white mb-4"
                    >
                        Board of Trustees
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-sm font-medium"
                    >
                        <span>Home</span>
                        <span className="text-blue-400/50">›</span>
                        <span>About</span>
                        <span className="text-blue-400/50">›</span>
                        <span className="text-white">Board of Trustees</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* ========== INTRO TEXT BLOCK ========== */}
            <section className="py-16 px-6 sm:px-12 max-w-4xl mx-auto text-center">
                <span className="text-red-600 font-bold text-xs uppercase tracking-widest mb-2 block">
                    The People Behind The Mission
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-5">
                    Meet Our <span className="text-blue-950">International Board</span>
                </h2>
                <p className="text-gray-500 text-base sm:text-lg leading-relaxed">
                    Sahara For Life Trust is governed globally across corporate, financial, and clinical legal matrix structures. 
                    Our representatives ensure fiscal precision, operational balance alignment, and sustainable welfare delivery 
                    to the core remote regions of Pakistan.
                </p>
            </section>

            {/* ========== GLOBAL REGISTRY DIRECTORIES (GRID CARD SECTION) ========== */}
            <section className="py-12 bg-gray-50 border-t border-b border-gray-100 px-6 sm:px-12 lg:px-20">
                <div className="max-w-7xl mx-auto">
                    
                    {/* Country Navigation Filter Hub */}
                    <div className="flex flex-wrap justify-center gap-2.5 mb-12">
                        {uniqueCountries.map((country) => (
                            <button
                                key={country}
                                onClick={() => setSelectedFilter(country)}
                                className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
                                    selectedFilter === country
                                        ? 'bg-blue-950 text-white shadow-md shadow-blue-950/10'
                                        : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
                                }`}
                            >
                                {country === 'All' ? '🌐 View All Chapters' : country}
                            </button>
                        ))}
                    </div>

                    {/* Active Roster Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 items-stretch">
                        {filteredTrustees.map((trustee, idx) => (
                            <TrusteeCard key={trustee.name} trustee={trustee} index={idx} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== DETAILED REGIONAL REGISTRY BLOCKS ========== */}
            <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-20" ref={mainSectionRef}>
                
                {/* PAKISTAN & UK */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                    {/* Pakistan Registry Box */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isMainInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex flex-col items-center text-center mb-6">
                            <div className="w-16 h-16 rounded-full bg-emerald-50 text-3xl flex items-center justify-center mb-3 shadow-inner">🇵🇰</div>
                            <h2 className="text-2xl font-bold text-blue-950">Trustees Registry — Pakistan</h2>
                            <span className="text-xs text-gray-400 mt-1 font-mono tracking-tight">REG# DDSW, WD&BM-LD(REGD)/90-1135</span>
                        </div>
                        <p className="text-center text-xs font-medium text-gray-500 bg-gray-50 rounded-lg py-2.5 px-4 mb-6">
                            📍 50, Bridge Colony, Lahore Cantt, Punjab, Pakistan | Head Office
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700 font-medium pl-2">
                            <li className="flex items-center gap-2">🔹 Abrar-Ul-Haq</li>
                            <li className="flex items-center gap-2">🔹 Ch. Israr-Ul-Haq</li>
                            <li className="flex items-center gap-2">🔹 Ch. Anwar-Ul-Haq</li>
                            <li className="flex items-center gap-2">🔹 Shaista Zia</li>
                            <li className="flex items-center gap-2">🔹 Nasreen Akram Nawaz</li>
                            <li className="flex items-center gap-2">🔹 Hareem Abrar</li>
                            <li className="flex items-center gap-2">🔹 Fozia Israr</li>
                        </ul>
                    </motion.div>

                    {/* UK Charity Box */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isMainInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex flex-col items-center text-center mb-6">
                            <div className="w-16 h-16 rounded-full bg-blue-50 text-3xl flex items-center justify-center mb-3 shadow-inner">🇬🇧</div>
                            <h2 className="text-2xl font-bold text-blue-950">Trustees Registry — United Kingdom</h2>
                            <span className="text-xs text-gray-400 mt-1 font-mono tracking-tight">CHARITY COMMISSION REG# 1088219</span>
                        </div>
                        <p className="text-center text-xs font-medium text-gray-500 bg-gray-50 rounded-lg py-2.5 px-4 mb-6">
                            📍 Flat 7, The Lindens, Great Austin's, Farnham, GU9 8LA
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700 font-medium pl-2">
                            <li className="flex items-center gap-2">🔹 Abrar-Ul-Haq</li>
                            <li className="flex items-center gap-2">🔹 Ch. Israr-Ul-Haq</li>
                            <li className="flex items-center gap-2">🔹 Naeem Javeed</li>
                            <li className="flex items-center gap-2">🔹 Sara Mumtaz</li>
                        </ul>
                    </motion.div>
                </div>

                {/* AUSTRALIA & USA */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
                    {/* Australia Foundation Box */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isMainInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex flex-col items-center text-center mb-6">
                            <div className="w-16 h-16 rounded-full bg-slate-50 text-3xl flex items-center justify-center mb-3 shadow-inner">🇦🇺</div>
                            <h2 className="text-2xl font-bold text-blue-950">Sahara For Life Foundation Inc</h2>
                            <span className="text-xs text-gray-400 mt-1 font-mono tracking-tight">ABN REGISTERED: 51704647410</span>
                        </div>
                        <p className="text-center text-xs font-medium text-gray-500 bg-gray-50 rounded-lg py-2.5 px-4 mb-6">
                            📍 13 Central Gr, Broadmeadows, VIC 3047, Australia
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700 font-medium pl-2">
                            <li className="flex items-center gap-2">🔹 Ahsan Rana</li>
                            <li className="flex items-center gap-2">🔹 Ali Awan</li>
                            <li className="flex items-center gap-2">🔹 M. Aslam Kahlo</li>
                            <li className="flex items-center gap-2">🔹 Sidra Abid</li>
                            <li className="flex items-center gap-2">🔹 Usman Rana</li>
                        </ul>
                    </motion.div>

                    {/* USA Non-Profit Box */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isMainInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex flex-col items-center text-center mb-6">
                            <div className="w-16 h-16 rounded-full bg-red-50 text-3xl flex items-center justify-center mb-3 shadow-inner">🇺🇸</div>
                            <h2 className="text-2xl font-bold text-blue-950">Sahara For Life Foundation USA</h2>
                            <span className="text-xs text-gray-400 mt-1 font-mono tracking-tight">FEDERAL TAX ID / EIN: 33-1011467</span>
                        </div>
                        <p className="text-center text-xs font-medium text-gray-500 bg-gray-50 rounded-lg py-2.5 px-4 mb-6">
                            📍 10866 Washington Blvd, Suite 323, Culver City, CA, 90232
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700 font-medium pl-2">
                            <li className="flex items-center gap-2">🔹 Abrar-Ul-Haq</li>
                            <li className="flex items-center gap-2">🔹 Ch. Israr-Ul-Haq</li>
                            <li className="flex items-center gap-2">🔹 Yousaf K.K Ebrahimi</li>
                        </ul>
                    </motion.div>
                </div>

                {/* ========== EXECUTIVE MANAGEMENT COMMITTEE TABLE ========== */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isMainInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="mb-20 bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden"
                >
                    <div className="bg-gradient-to-r from-blue-950 to-blue-900 p-6 text-center text-white">
                        <h2 className="text-2xl font-bold">Senior Management Executive Committee</h2>
                        <p className="text-xs text-blue-200 mt-1">Operational Governance & Accountability Matrix</p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Executive Member</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Assigned Strategic Portfolio Role</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-100 text-sm text-gray-700">
                                <tr className="hover:bg-gray-50/60 transition-colors">
                                    <td className="px-6 py-4.5 font-bold text-gray-900">Abrar Ul Haq</td>
                                    <td className="px-6 py-4.5 font-medium text-gray-600">Chairman & Founder</td>
                                </tr>
                                <tr className="hover:bg-gray-50/60 transition-colors">
                                    <td className="px-6 py-4.5 font-bold text-gray-900">Chaudhary Israr Ul Haq</td>
                                    <td className="px-6 py-4.5 font-medium text-gray-600">Executive Director</td>
                                </tr>
                                <tr className="hover:bg-gray-50/60 transition-colors">
                                    <td className="px-6 py-4.5 font-bold text-gray-900">Chaudhary Anwar Ul Haq</td>
                                    <td className="px-6 py-4.5 font-medium text-gray-600">Chief Executive Officer (CEO)</td>
                                </tr>
                                <tr className="hover:bg-gray-50/60 transition-colors">
                                    <td className="px-6 py-4.5 font-bold text-gray-900">Dr. Rizwan Rabbani Baig</td>
                                    <td className="px-6 py-4.5 font-medium text-gray-600">General Manager Operations</td>
                                </tr>
                                <tr className="hover:bg-gray-50/60 transition-colors">
                                    <td className="px-6 py-4.5 font-bold text-gray-900">Abdul Rahim</td>
                                    <td className="px-6 py-4.5 font-medium text-gray-600">Chief Financial Officer (CFO)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </motion.div>

                {/* ========== STRUCTURAL ORGANOGRAM MAPPING ========== */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={isMainInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="text-center border border-gray-100 rounded-3xl p-6 bg-gray-50/50 shadow-inner"
                >
                    <h3 className="text-xl font-bold text-blue-950 mb-1">Corporate Hierarchy Map</h3>
                    <p className="text-xs text-gray-400 mb-6 font-medium">Sahara For Life Trust Departmental Communication Tree</p>
                    <div className="bg-white p-4 rounded-xl shadow-sm inline-block max-w-full">
                        <img
                            src={getTrusteeAssetUrl('images/organogram.jpg')}
                            alt="Structural Organogram Hierarchy Tree of Sahara For Life Trust"
                            className="max-w-full h-auto mx-auto rounded-lg"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = 'https://saharaforlife.org/wp-content/uploads/2022/06/DSC_2672.webp';
                            }}
                        />
                    </div>
                </motion.div>
            </div>

            {/* ========== CTA MARKETING REDIRECT BANNER ========== */}
            <section
                className="py-20 px-6 sm:px-12 lg:px-20"
                style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)' }}
            >
                <div className="max-w-4xl mx-auto text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl sm:text-4xl font-bold text-white mb-5"
                    >
                        Join Our Global <span className="text-red-400">Humanitarian Mission</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-blue-100 mb-8 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
                    >
                        Whether supporting as an international structural corporate donor, local volunteer coordinator, or technical development adviser—your alignment empowers medical healthcare expansions.
                    </motion.p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <motion.a
                            href="/donate-pkr"
                            whileHover={{ scale: 1.04, boxShadow: '0 15px 35px rgba(220,38,38,0.35)', y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            className="bg-red-600 text-white px-8 py-3.5 rounded-xl font-bold text-base transition-colors hover:bg-red-700"
                        >
                            Donate Now →
                        </motion.a>
                        <motion.a
                            href="/contact"
                            whileHover={{ scale: 1.04, boxShadow: '0 15px 35px rgba(255,255,255,0.08)', y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            className="bg-white/10 border border-white/20 text-white px-8 py-3.5 rounded-xl font-bold text-base transition-colors hover:bg-white/15"
                        >
                            Contact Head Office
                        </motion.a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BoardOfTrustees;