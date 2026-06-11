// import React, { useRef, useState } from 'react';
// import { motion, useInView } from 'framer-motion';
// import { STORAGE_URL } from '../services/config';

// // Global Data Store Array containing official profiles
// const trusteesData = [
//     {
//         name: 'Abrar Ul Haq',
//         role: 'Founder & Chairman',
//         image: 'images/AbrarUlHaq.jpg',
//         bio: "Sitara-e-Eisar, Tamgha-e-Imtiaz. Renowned Pakistani singer, philanthropist, and OIC's first ever Humanitarian Ambassador.",
//         country: 'Pakistan',
//         flag: '🇵🇰'
//     },
//     {
//         name: 'Major (R) Israr Ul Haq',
//         role: 'Executive Director',
//         image: 'images/IsrarUlHaq.jpg',
//         bio: 'An active social worker and administrator playing a pivotal role in the operational management and expansion of the trust.',
//         country: 'Pakistan',
//         flag: '🇵🇰'
//     },
//     {
//         name: 'Dr. Muhammad Amjad',
//         role: 'Medical Director / Trustee',
//         image: 'images/hospital-main.webp',
//         bio: 'Leading medical operations and clinical standards at Sughra Shafi Medical Complex with extensive experience in healthcare delivery.',
//         country: 'Pakistan',
//         flag: '🇵🇰'
//     },
//     {
//         name: 'Prof. Dr. Sameera Kahlon',
//         role: 'Trustee',
//         image: 'images/trustee-sameera.jpg',
//         bio: 'Dedicated medical professional and academic contributing critical healthcare insights and governance to the hospital boards.',
//         country: 'Pakistan',
//         flag: '🇵🇰'
//     },
//     {
//         name: 'Mr. Muhammad Ejaz',
//         role: 'Trustee',
//         image: 'images/trustee-ejaz.jpg',
//         bio: 'Corporate leader advising on administrative framework alignments, resource allocations, and operational compliance setups.',
//         country: 'Pakistan',
//         flag: '🇵🇰'
//     },
//     {
//         name: 'Sheikh Muhammad Younas',
//         role: 'Trustee',
//         image: 'images/trustee-younas.jpg',
//         bio: 'Prominent industrialist and long-term philanthropist supporting structural welfare outreach programs across regional networks.',
//         country: 'Pakistan',
//         flag: '🇵🇰'
//     },
//     {
//         name: 'Mr. Javaid Kahlon',
//         role: 'Trustee',
//         image: 'images/trustee-javaid.jpg',
//         bio: 'Business executive focusing on developmental strategy oversight, transparent resource tracking, and field infrastructure audits.',
//         country: 'Pakistan',
//         flag: '🇵🇰'
//     },
//     {
//         name: 'Mr. Muhammad Ramzan',
//         role: 'Trustee',
//         image: 'images/trustee-ramzan.jpg',
//         bio: 'Strategic project development consultant tracking local community needs to optimize target-based aid delivery schemes.',
//         country: 'Pakistan',
//         flag: '🇵🇰'
//     },
//     {
//         name: 'Mr. Selva Abbas',
//         role: 'UK Representative / Trustee',
//         image: 'images/trustee-4.jpg',
//         bio: 'Senior Manager Banking. Heading UK structural operations and coordinating overseas mobilization drives and international campaigns.',
//         country: 'United Kingdom',
//         flag: '🇬🇧'
//     },
//     {
//         name: 'Mr. Waleed Saleem',
//         role: 'Finance Advisor / Trustee',
//         image: 'images/trustee-5.jpg',
//         bio: 'Senior Consultant in Finance Strategy, ensuring fiscal transparency, international auditing alignment, and strategic asset distributions.',
//         country: 'UAE',
//         flag: '🇦🇪'
//     },
//     {
//         name: 'Mr. Fahad Khan',
//         role: 'Youth Ambassador / Trustee',
//         image: 'images/trustee-3.jpg',
//         bio: 'Driving global advocacy frameworks, institutional charity alliances, and next-generation philanthropic outreach in North America.',
//         country: 'USA',
//         flag: '🇺🇸'
//     }
// ];

// // Fallback path handler mapping internal resource routes securely
// const getTrusteeAssetUrl = (imagePath) => {
//     if (!imagePath) return 'https://saharaforlife.org/wp-content/uploads/2022/06/DSC_2672.webp';
//     if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) return imagePath;
//     const cleanPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
//     return STORAGE_URL ? `${STORAGE_URL}${cleanPath}` : `http://127.0.0.1:8000/storage${cleanPath}`;
// };

// const TrusteeCard = ({ trustee, index }) => {
//     const cardRef = useRef(null);
//     const isCardInView = useInView(cardRef, { once: true, margin: '-40px' });

//     return (
//         <motion.div
//             ref={cardRef}
//             initial={{ opacity: 0, y: 50, rotateX: -10 }}
//             animate={isCardInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
//             transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
//             style={{ perspective: '1000px' }}
//             className="h-full"
//         >
//             <motion.div
//                 whileHover={{ y: -8, boxShadow: '0 30px 60px rgba(0,0,0,0.12)' }}
//                 transition={{ type: 'spring', stiffness: 260, damping: 20 }}
//                 className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden h-full flex flex-col justify-between"
//             >
//                 <div>
//                     <div className="relative overflow-hidden h-64 bg-gray-100 group">
//                         <img
//                             src={getTrusteeAssetUrl(trustee.image)}
//                             alt={trustee.name}
//                             className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//                             loading="lazy"
//                             onError={(e) => {
//                                 e.target.onerror = null;
//                                 e.target.src = 'https://saharaforlife.org/wp-content/uploads/2022/06/DSC_2672.webp';
//                             }}
//                         />
//                         <div className="absolute inset-0 bg-blue-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//                         <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-bold text-gray-800 shadow-sm flex items-center gap-1.5">
//                             <span>{trustee.flag}</span> {trustee.country}
//                         </div>
//                     </div>

//                     <div className="p-6">
//                         <h3 className="font-bold text-gray-900 text-lg mb-1">{trustee.name}</h3>
//                         <p className="text-red-600 font-semibold text-xs tracking-wider uppercase mb-3.5">{trustee.role}</p>
//                         <p className="text-gray-500 text-sm leading-relaxed line-clamp-4">{trustee.bio}</p>
//                     </div>
//                 </div>

//                 <motion.div 
//                     initial={{ width: 0 }}
//                     animate={isCardInView ? { width: '100%' } : {}}
//                     transition={{ duration: 0.6, delay: 0.2 }}
//                     className="h-1 bg-gradient-to-r from-blue-950 to-red-600 w-full" 
//                 />
//             </motion.div>
//         </motion.div>
//     );
// };

// const BoardOfTrustees = () => {
//     const mainSectionRef = useRef(null);
//     const isMainInView = useInView(mainSectionRef, { once: true });
//     const [selectedFilter, setSelectedFilter] = useState('All');

//     const uniqueCountries = ['All', 'Pakistan', 'United Kingdom', 'USA', 'UAE'];

//     const filteredTrustees = selectedFilter === 'All' 
//         ? trusteesData 
//         : trusteesData.filter(t => t.country === selectedFilter);

//     return (
//         <div className="pt-[112px] bg-white">
//             {/* ========== PAGE HERO HEADER ========== */}
//             <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ duration: 0.8 }}
//                 className="relative h-64 flex items-center justify-center overflow-hidden"
//                 style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)' }}
//             >
//                 <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
//                 <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-600/10 rounded-full translate-x-1/2 translate-y-1/2 pointer-events-none" />
                
//                 <div className="text-center relative z-10 px-4">
//                     <motion.p
//                         initial={{ opacity: 0, y: -20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.2 }}
//                         className="text-red-400 font-semibold text-sm uppercase tracking-widest mb-2"
//                     >
//                         Our Leadership
//                     </motion.p>
//                     <motion.h1
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.3 }}
//                         className="text-4xl sm:text-5xl font-bold text-white mb-4"
//                     >
//                         Board of Trustees
//                     </motion.h1>
//                     <motion.div
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         transition={{ delay: 0.4 }}
//                         className="flex items-center justify-center gap-2 text-blue-300 text-sm font-medium"
//                     >
//                         <span>Home</span>
//                         <span className="text-blue-400/50">›</span>
//                         <span>About</span>
//                         <span className="text-blue-400/50">›</span>
//                         <span className="text-white">Board of Trustees</span>
//                     </motion.div>
//                 </div>
//             </motion.div>

//             {/* ========== INTRO TEXT BLOCK ========== */}
//             <section className="py-16 px-6 sm:px-12 max-w-4xl mx-auto text-center">
//                 <span className="text-red-600 font-bold text-xs uppercase tracking-widest mb-2 block">
//                     The People Behind The Mission
//                 </span>
//                 <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-5">
//                     Meet Our <span className="text-blue-950">International Board</span>
//                 </h2>
//                 <p className="text-gray-500 text-base sm:text-lg leading-relaxed">
//                     Sahara For Life Trust is governed globally across corporate, financial, and clinical legal matrix structures. 
//                     Our representatives ensure fiscal precision, operational balance alignment, and sustainable welfare delivery 
//                     to the core remote regions of Pakistan.
//                 </p>
//             </section>

//             {/* ========== GLOBAL REGISTRY DIRECTORIES (GRID CARD SECTION) ========== */}
//             <section className="py-12 bg-gray-50 border-t border-b border-gray-100 px-6 sm:px-12 lg:px-20">
//                 <div className="max-w-7xl mx-auto">
                    
//                     {/* Country Navigation Filter Hub */}
//                     <div className="flex flex-wrap justify-center gap-2.5 mb-12">
//                         {uniqueCountries.map((country) => (
//                             <button
//                                 key={country}
//                                 onClick={() => setSelectedFilter(country)}
//                                 className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
//                                     selectedFilter === country
//                                         ? 'bg-blue-950 text-white shadow-md shadow-blue-950/10'
//                                         : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
//                                 }`}
//                             >
//                                 {country === 'All' ? '🌐 View All Chapters' : country}
//                             </button>
//                         ))}
//                     </div>

//                     {/* Active Roster Cards Grid */}
//                     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 items-stretch">
//                         {filteredTrustees.map((trustee, idx) => (
//                             <TrusteeCard key={trustee.name} trustee={trustee} index={idx} />
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             {/* ========== DETAILED REGIONAL REGISTRY BLOCKS ========== */}
//             <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-20" ref={mainSectionRef}>
                
//                 {/* PAKISTAN & UK */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
//                     {/* Pakistan Registry Box */}
//                     <motion.div
//                         initial={{ opacity: 0, y: 30 }}
//                         animate={isMainInView ? { opacity: 1, y: 0 } : {}}
//                         transition={{ duration: 0.5, delay: 0.1 }}
//                         className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
//                     >
//                         <div className="flex flex-col items-center text-center mb-6">
//                             <div className="w-16 h-16 rounded-full bg-emerald-50 text-3xl flex items-center justify-center mb-3 shadow-inner">🇵🇰</div>
//                             <h2 className="text-2xl font-bold text-blue-950">Trustees Registry — Pakistan</h2>
//                             <span className="text-xs text-gray-400 mt-1 font-mono tracking-tight">REG# DDSW, WD&BM-LD(REGD)/90-1135</span>
//                         </div>
//                         <p className="text-center text-xs font-medium text-gray-500 bg-gray-50 rounded-lg py-2.5 px-4 mb-6">
//                             📍 50, Bridge Colony, Lahore Cantt, Punjab, Pakistan | Head Office
//                         </p>
//                         <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700 font-medium pl-2">
//                             <li className="flex items-center gap-2">🔹 Abrar-Ul-Haq</li>
//                             <li className="flex items-center gap-2">🔹 Ch. Israr-Ul-Haq</li>
//                             <li className="flex items-center gap-2">🔹 Ch. Anwar-Ul-Haq</li>
//                             <li className="flex items-center gap-2">🔹 Shaista Zia</li>
//                             <li className="flex items-center gap-2">🔹 Nasreen Akram Nawaz</li>
//                             <li className="flex items-center gap-2">🔹 Hareem Abrar</li>
//                             <li className="flex items-center gap-2">🔹 Fozia Israr</li>
//                         </ul>
//                     </motion.div>

//                     {/* UK Charity Box */}
//                     <motion.div
//                         initial={{ opacity: 0, y: 30 }}
//                         animate={isMainInView ? { opacity: 1, y: 0 } : {}}
//                         transition={{ duration: 0.5, delay: 0.2 }}
//                         className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
//                     >
//                         <div className="flex flex-col items-center text-center mb-6">
//                             <div className="w-16 h-16 rounded-full bg-blue-50 text-3xl flex items-center justify-center mb-3 shadow-inner">🇬🇧</div>
//                             <h2 className="text-2xl font-bold text-blue-950">Trustees Registry — United Kingdom</h2>
//                             <span className="text-xs text-gray-400 mt-1 font-mono tracking-tight">CHARITY COMMISSION REG# 1088219</span>
//                         </div>
//                         <p className="text-center text-xs font-medium text-gray-500 bg-gray-50 rounded-lg py-2.5 px-4 mb-6">
//                             📍 Flat 7, The Lindens, Great Austin's, Farnham, GU9 8LA
//                         </p>
//                         <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700 font-medium pl-2">
//                             <li className="flex items-center gap-2">🔹 Abrar-Ul-Haq</li>
//                             <li className="flex items-center gap-2">🔹 Ch. Israr-Ul-Haq</li>
//                             <li className="flex items-center gap-2">🔹 Naeem Javeed</li>
//                             <li className="flex items-center gap-2">🔹 Sara Mumtaz</li>
//                         </ul>
//                     </motion.div>
//                 </div>

//                 {/* AUSTRALIA & USA */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
//                     {/* Australia Foundation Box */}
//                     <motion.div
//                         initial={{ opacity: 0, y: 30 }}
//                         animate={isMainInView ? { opacity: 1, y: 0 } : {}}
//                         transition={{ duration: 0.5, delay: 0.3 }}
//                         className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
//                     >
//                         <div className="flex flex-col items-center text-center mb-6">
//                             <div className="w-16 h-16 rounded-full bg-slate-50 text-3xl flex items-center justify-center mb-3 shadow-inner">🇦🇺</div>
//                             <h2 className="text-2xl font-bold text-blue-950">Sahara For Life Foundation Inc</h2>
//                             <span className="text-xs text-gray-400 mt-1 font-mono tracking-tight">ABN REGISTERED: 51704647410</span>
//                         </div>
//                         <p className="text-center text-xs font-medium text-gray-500 bg-gray-50 rounded-lg py-2.5 px-4 mb-6">
//                             📍 13 Central Gr, Broadmeadows, VIC 3047, Australia
//                         </p>
//                         <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700 font-medium pl-2">
//                             <li className="flex items-center gap-2">🔹 Ahsan Rana</li>
//                             <li className="flex items-center gap-2">🔹 Ali Awan</li>
//                             <li className="flex items-center gap-2">🔹 M. Aslam Kahlo</li>
//                             <li className="flex items-center gap-2">🔹 Sidra Abid</li>
//                             <li className="flex items-center gap-2">🔹 Usman Rana</li>
//                         </ul>
//                     </motion.div>

//                     {/* USA Non-Profit Box */}
//                     <motion.div
//                         initial={{ opacity: 0, y: 30 }}
//                         animate={isMainInView ? { opacity: 1, y: 0 } : {}}
//                         transition={{ duration: 0.5, delay: 0.4 }}
//                         className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
//                     >
//                         <div className="flex flex-col items-center text-center mb-6">
//                             <div className="w-16 h-16 rounded-full bg-red-50 text-3xl flex items-center justify-center mb-3 shadow-inner">🇺🇸</div>
//                             <h2 className="text-2xl font-bold text-blue-950">Sahara For Life Foundation USA</h2>
//                             <span className="text-xs text-gray-400 mt-1 font-mono tracking-tight">FEDERAL TAX ID / EIN: 33-1011467</span>
//                         </div>
//                         <p className="text-center text-xs font-medium text-gray-500 bg-gray-50 rounded-lg py-2.5 px-4 mb-6">
//                             📍 10866 Washington Blvd, Suite 323, Culver City, CA, 90232
//                         </p>
//                         <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700 font-medium pl-2">
//                             <li className="flex items-center gap-2">🔹 Abrar-Ul-Haq</li>
//                             <li className="flex items-center gap-2">🔹 Ch. Israr-Ul-Haq</li>
//                             <li className="flex items-center gap-2">🔹 Yousaf K.K Ebrahimi</li>
//                         </ul>
//                     </motion.div>
//                 </div>

//                 {/* ========== EXECUTIVE MANAGEMENT COMMITTEE TABLE ========== */}
//                 <motion.div
//                     initial={{ opacity: 0, y: 30 }}
//                     animate={isMainInView ? { opacity: 1, y: 0 } : {}}
//                     transition={{ duration: 0.5, delay: 0.5 }}
//                     className="mb-20 bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden"
//                 >
//                     <div className="bg-gradient-to-r from-blue-950 to-blue-900 p-6 text-center text-white">
//                         <h2 className="text-2xl font-bold">Senior Management Executive Committee</h2>
//                         <p className="text-xs text-blue-200 mt-1">Operational Governance & Accountability Matrix</p>
//                     </div>
//                     <div className="overflow-x-auto">
//                         <table className="min-w-full divide-y divide-gray-200">
//                             <thead className="bg-gray-50">
//                                 <tr>
//                                     <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Executive Member</th>
//                                     <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Assigned Strategic Portfolio Role</th>
//                                 </tr>
//                             </thead>
//                             <tbody className="bg-white divide-y divide-gray-100 text-sm text-gray-700">
//                                 <tr className="hover:bg-gray-50/60 transition-colors">
//                                     <td className="px-6 py-4.5 font-bold text-gray-900">Abrar Ul Haq</td>
//                                     <td className="px-6 py-4.5 font-medium text-gray-600">Chairman & Founder</td>
//                                 </tr>
//                                 <tr className="hover:bg-gray-50/60 transition-colors">
//                                     <td className="px-6 py-4.5 font-bold text-gray-900">Chaudhary Israr Ul Haq</td>
//                                     <td className="px-6 py-4.5 font-medium text-gray-600">Executive Director</td>
//                                 </tr>
//                                 <tr className="hover:bg-gray-50/60 transition-colors">
//                                     <td className="px-6 py-4.5 font-bold text-gray-900">Chaudhary Anwar Ul Haq</td>
//                                     <td className="px-6 py-4.5 font-medium text-gray-600">Chief Executive Officer (CEO)</td>
//                                 </tr>
//                                 <tr className="hover:bg-gray-50/60 transition-colors">
//                                     <td className="px-6 py-4.5 font-bold text-gray-900">Dr. Rizwan Rabbani Baig</td>
//                                     <td className="px-6 py-4.5 font-medium text-gray-600">General Manager Operations</td>
//                                 </tr>
//                                 <tr className="hover:bg-gray-50/60 transition-colors">
//                                     <td className="px-6 py-4.5 font-bold text-gray-900">Abdul Rahim</td>
//                                     <td className="px-6 py-4.5 font-medium text-gray-600">Chief Financial Officer (CFO)</td>
//                                 </tr>
//                             </tbody>
//                         </table>
//                     </div>
//                 </motion.div>

//                 {/* ========== STRUCTURAL ORGANOGRAM MAPPING ========== */}
//                 <motion.div
//                     initial={{ opacity: 0, scale: 0.98 }}
//                     animate={isMainInView ? { opacity: 1, scale: 1 } : {}}
//                     transition={{ duration: 0.6, delay: 0.6 }}
//                     className="text-center border border-gray-100 rounded-3xl p-6 bg-gray-50/50 shadow-inner"
//                 >
//                     <h3 className="text-xl font-bold text-blue-950 mb-1">Corporate Hierarchy Map</h3>
//                     <p className="text-xs text-gray-400 mb-6 font-medium">Sahara For Life Trust Departmental Communication Tree</p>
//                     <div className="bg-white p-4 rounded-xl shadow-sm inline-block max-w-full">
//                         <img
//                             src={getTrusteeAssetUrl('images/organogram.jpg')}
//                             alt="Structural Organogram Hierarchy Tree of Sahara For Life Trust"
//                             className="max-w-full h-auto mx-auto rounded-lg"
//                             onError={(e) => {
//                                 e.target.onerror = null;
//                                 e.target.src = 'https://saharaforlife.org/wp-content/uploads/2022/06/DSC_2672.webp';
//                             }}
//                         />
//                     </div>
//                 </motion.div>
//             </div>

//             {/* ========== CTA MARKETING REDIRECT BANNER ========== */}
//             <section
//                 className="py-20 px-6 sm:px-12 lg:px-20"
//                 style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)' }}
//             >
//                 <div className="max-w-4xl mx-auto text-center">
//                     <motion.h2
//                         initial={{ opacity: 0, y: 30 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         className="text-3xl sm:text-4xl font-bold text-white mb-5"
//                     >
//                         Join Our Global <span className="text-red-400">Humanitarian Mission</span>
//                     </motion.h2>
//                     <motion.p
//                         initial={{ opacity: 0, y: 20 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         transition={{ delay: 0.1 }}
//                         className="text-blue-100 mb-8 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
//                     >
//                         Whether supporting as an international structural corporate donor, local volunteer coordinator, or technical development adviser—your alignment empowers medical healthcare expansions.
//                     </motion.p>
//                     <div className="flex flex-wrap gap-4 justify-center">
//                         <motion.a
//                             href="/donate-pkr"
//                             whileHover={{ scale: 1.04, boxShadow: '0 15px 35px rgba(220,38,38,0.35)', y: -2 }}
//                             whileTap={{ scale: 0.97 }}
//                             className="bg-red-600 text-white px-8 py-3.5 rounded-xl font-bold text-base transition-colors hover:bg-red-700"
//                         >
//                             Donate Now →
//                         </motion.a>
//                         <motion.a
//                             href="/contact"
//                             whileHover={{ scale: 1.04, boxShadow: '0 15px 35px rgba(255,255,255,0.08)', y: -2 }}
//                             whileTap={{ scale: 0.97 }}
//                             className="bg-white/10 border border-white/20 text-white px-8 py-3.5 rounded-xl font-bold text-base transition-colors hover:bg-white/15"
//                         >
//                             Contact Head Office
//                         </motion.a>
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default BoardOfTrustees;




// import React, { useRef, useState } from 'react';
// import { motion, useInView } from 'framer-motion';
// import { STORAGE_URL } from '../services/config';

// const trusteesData = [
//     {
//         name: 'Abrar Ul Haq',
//         role: 'Founder & Chairman',
//         image: 'images/AbrarUlHaq.jpg',
//         bio: "Sitara-e-Eisar, Tamgha-e-Imtiaz. Renowned Pakistani singer, philanthropist, and OIC's first ever Humanitarian Ambassador.",
//         country: 'Pakistan',
//         flag: '🇵🇰'
//     },
//     {
//         name: 'Major (R) Israr Ul Haq',
//         role: 'Executive Director',
//         image: 'images/IsrarUlHaq.jpg',
//         bio: 'An active social worker and administrator playing a pivotal role in the operational management and expansion of the trust.',
//         country: 'Pakistan',
//         flag: '🇵🇰'
//     },
//     {
//         name: 'Dr. Muhammad Amjad',
//         role: 'Medical Director / Trustee',
//         image: 'images/hospital-main.webp',
//         bio: 'Leading medical operations and clinical standards at Sughra Shafi Medical Complex with extensive experience in healthcare delivery.',
//         country: 'Pakistan',
//         flag: '🇵🇰'
//     },
//     {
//         name: 'Prof. Dr. Sameera Kahlon',
//         role: 'Trustee',
//         image: 'images/trustee-sameera.jpg',
//         bio: 'Dedicated medical professional and academic contributing critical healthcare insights and governance to the hospital boards.',
//         country: 'Pakistan',
//         flag: '🇵🇰'
//     },
//     {
//         name: 'Mr. Muhammad Ejaz',
//         role: 'Trustee',
//         image: 'images/trustee-ejaz.jpg',
//         bio: 'Corporate leader advising on administrative framework alignments, resource allocations, and operational compliance setups.',
//         country: 'Pakistan',
//         flag: '🇵🇰'
//     },
//     {
//         name: 'Sheikh Muhammad Younas',
//         role: 'Trustee',
//         image: 'images/trustee-younas.jpg',
//         bio: 'Prominent industrialist and long-term philanthropist supporting structural welfare outreach programs across regional networks.',
//         country: 'Pakistan',
//         flag: '🇵🇰'
//     },
//     {
//         name: 'Mr. Javaid Kahlon',
//         role: 'Trustee',
//         image: 'images/trustee-javaid.jpg',
//         bio: 'Business executive focusing on developmental strategy oversight, transparent resource tracking, and field infrastructure audits.',
//         country: 'Pakistan',
//         flag: '🇵🇰'
//     },
//     {
//         name: 'Mr. Muhammad Ramzan',
//         role: 'Trustee',
//         image: 'images/trustee-ramzan.jpg',
//         bio: 'Strategic project development consultant tracking local community needs to optimize target-based aid delivery schemes.',
//         country: 'Pakistan',
//         flag: '🇵🇰'
//     },
//     {
//         name: 'Mr. Selva Abbas',
//         role: 'UK Representative / Trustee',
//         image: 'images/trustee-4.jpg',
//         bio: 'Senior Manager Banking. Heading UK structural operations and coordinating overseas mobilization drives and international campaigns.',
//         country: 'United Kingdom',
//         flag: '🇬🇧'
//     },
//     {
//         name: 'Mr. Waleed Saleem',
//         role: 'Finance Advisor / Trustee',
//         image: 'images/trustee-5.jpg',
//         bio: 'Senior Consultant in Finance Strategy, ensuring fiscal transparency, international auditing alignment, and strategic asset distributions.',
//         country: 'UAE',
//         flag: '🇦🇪'
//     },
//     {
//         name: 'Mr. Fahad Khan',
//         role: 'Youth Ambassador / Trustee',
//         image: 'images/trustee-3.jpg',
//         bio: 'Driving global advocacy frameworks, institutional charity alliances, and next-generation philanthropic outreach in North America.',
//         country: 'USA',
//         flag: '🇺🇸'
//     }
// ];

// const getTrusteeAssetUrl = (imagePath) => {
//     if (!imagePath) return 'https://saharaforlife.org/wp-content/uploads/2022/06/DSC_2672.webp';
//     if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) return imagePath;
//     const cleanPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
//     return STORAGE_URL ? `${STORAGE_URL}${cleanPath}` : `http://127.0.0.1:8000/storage${cleanPath}`;
// };

// const TrusteeCard = ({ trustee, index }) => {
//     const cardRef = useRef(null);
//     const isCardInView = useInView(cardRef, { once: true, margin: '-40px' });
//     const [imgError, setImgError] = useState(false);

//     return (
//         <motion.div
//             ref={cardRef}
//             initial={{ opacity: 0, y: 50 }}
//             animate={isCardInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
//             className="group"
//         >
//             <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 h-full flex flex-col">
//                 {/* Image Container - Matching Sahara's aspect ratio */}
//                 <div className="relative overflow-hidden aspect-[3/4] bg-gray-100">
//                     <img
//                         src={imgError ? 'https://saharaforlife.org/wp-content/uploads/2022/06/DSC_2672.webp' : getTrusteeAssetUrl(trustee.image)}
//                         alt={trustee.name}
//                         className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                         loading="lazy"
//                         onError={() => setImgError(true)}
//                     />
//                     {/* Overlay on hover */}
//                     <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
//                     {/* Country Badge */}
//                     <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-gray-700 shadow-lg flex items-center gap-1.5">
//                         <span>{trustee.flag}</span>
//                         <span>{trustee.country}</span>
//                     </div>
//                 </div>

//                 {/* Content */}
//                 <div className="p-5 flex flex-col flex-grow">
//                     <h3 className="font-bold text-gray-900 text-lg mb-1 group-hover:text-red-600 transition-colors">
//                         {trustee.name}
//                     </h3>
//                     <p className="text-red-600 font-semibold text-xs uppercase tracking-wider mb-3">
//                         {trustee.role}
//                     </p>
//                     <p className="text-gray-600 text-sm leading-relaxed flex-grow">
//                         {trustee.bio}
//                     </p>
//                 </div>
//             </div>
//         </motion.div>
//     );
// };

// const BoardOfTrustees = () => {
//     const mainSectionRef = useRef(null);
//     const isMainInView = useInView(mainSectionRef, { once: true });
//     const [selectedFilter, setSelectedFilter] = useState('All');

//     const uniqueCountries = ['All', 'Pakistan', 'United Kingdom', 'USA', 'UAE'];

//     const filteredTrustees = selectedFilter === 'All' 
//         ? trusteesData 
//         : trusteesData.filter(t => t.country === selectedFilter);

//     return (
//         <div className="min-h-screen bg-white">
//             {/* ========== PAGE HERO - Matching Sahara's style ========== */}
//             <div className="relative bg-gradient-to-r from-blue-950 to-blue-900 pt-32 pb-20">
//                 <div className="absolute inset-0 overflow-hidden">
//                     <div className="absolute top-0 left-0 w-96 h-96 bg-blue-800/20 rounded-full -translate-x-1/2 -translate-y-1/2" />
//                     <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-600/10 rounded-full translate-x-1/2 translate-y-1/2" />
//                 </div>
                
//                 <div className="relative max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
//                     <motion.div
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 0.6 }}
//                         className="text-center"
//                     >
//                         <p className="text-red-400 font-semibold text-sm uppercase tracking-widest mb-3">
//                             Our Leadership
//                         </p>
//                         <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
//                             Board of Trustees
//                         </h1>
//                         <div className="w-24 h-1 bg-red-600 mx-auto mb-6"></div>
//                         <p className="text-blue-200 text-base md:text-lg max-w-3xl mx-auto">
//                             Meet the dedicated individuals who guide our mission and ensure transparency, 
//                             accountability, and strategic direction for Sahara For Life Trust.
//                         </p>
                        
//                         {/* Breadcrumb */}
//                         <div className="flex items-center justify-center gap-2 mt-8 text-sm">
//                             <a href="/" className="text-blue-300 hover:text-white transition-colors">Home</a>
//                             <span className="text-blue-400">›</span>
//                             <a href="/about" className="text-blue-300 hover:text-white transition-colors">About</a>
//                             <span className="text-blue-400">›</span>
//                             <span className="text-white font-semibold">Board of Trustees</span>
//                         </div>
//                     </motion.div>
//                 </div>
//             </div>

//             {/* ========== INTRO SECTION ========== */}
//             <section className="py-16 px-6 sm:px-12 lg:px-20 bg-white">
//                 <div className="max-w-4xl mx-auto text-center">
//                     <span className="text-red-600 font-bold text-sm uppercase tracking-widest block mb-3">
//                         Governance & Leadership
//                     </span>
//                     <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
//                         Our <span className="text-blue-950">Distinguished</span> Board
//                     </h2>
//                     <div className="w-20 h-1 bg-red-600 mx-auto mb-6"></div>
//                     <p className="text-gray-600 text-base md:text-lg leading-relaxed">
//                         Sahara For Life Trust is governed by a dedicated board of trustees comprising renowned 
//                         professionals, philanthropists, and community leaders. Their collective expertise ensures 
//                         our organization maintains the highest standards of governance and operational excellence.
//                     </p>
//                 </div>
//             </section>

//             {/* ========== TRUSTEES GRID ========== */}
//             <section className="py-12 bg-gray-50 px-6 sm:px-12 lg:px-20">
//                 <div className="max-w-7xl mx-auto">
                    
//                     {/* Filter Buttons - Matching Sahara's style */}
//                     <div className="flex flex-wrap justify-center gap-3 mb-16">
//                         {uniqueCountries.map((country) => (
//                             <button
//                                 key={country}
//                                 onClick={() => setSelectedFilter(country)}
//                                 className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
//                                     selectedFilter === country
//                                         ? 'bg-red-600 text-white shadow-lg shadow-red-600/20 transform scale-105'
//                                         : 'bg-white text-gray-700 border border-gray-200 hover:border-red-300 hover:text-red-600'
//                                 }`}
//                             >
//                                 {country === 'All' ? 'All Trustees' : country}
//                             </button>
//                         ))}
//                     </div>

//                     {/* Trustees Grid */}
//                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//                         {filteredTrustees.map((trustee, idx) => (
//                             <TrusteeCard key={trustee.name} trustee={trustee} index={idx} />
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             {/* ========== REGIONAL REGISTRIES - Simplified cards ========== */}
//             <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-20" ref={mainSectionRef}>
                
//                 {/* Regional Offices Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
//                     {/* Pakistan Registry */}
//                     <motion.div
//                         initial={{ opacity: 0, x: -30 }}
//                         animate={isMainInView ? { opacity: 1, x: 0 } : {}}
//                         transition={{ duration: 0.5 }}
//                         className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
//                     >
//                         <div className="flex items-center gap-4 mb-6">
//                             <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center text-2xl">
//                                 🇵🇰
//                             </div>
//                             <div>
//                                 <h3 className="text-xl font-bold text-gray-900">Pakistan Registry</h3>
//                                 <p className="text-xs text-gray-500">REG# DDSW, WD&BM-LD(REGD)/90-1135</p>
//                             </div>
//                         </div>
//                         <p className="text-sm text-gray-600 mb-4">
//                             📍 50, Bridge Colony, Lahore Cantt, Punjab, Pakistan
//                         </p>
//                         <div className="grid grid-cols-2 gap-2">
//                             {['Abrar-Ul-Haq', 'Ch. Israr-Ul-Haq', 'Ch. Anwar-Ul-Haq', 'Shaista Zia', 'Nasreen Akram Nawaz', 'Hareem Abrar', 'Fozia Israr'].map(name => (
//                                 <span key={name} className="text-sm text-gray-700 flex items-center gap-2">
//                                     <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
//                                     {name}
//                                 </span>
//                             ))}
//                         </div>
//                     </motion.div>

//                     {/* UK Registry */}
//                     <motion.div
//                         initial={{ opacity: 0, x: 30 }}
//                         animate={isMainInView ? { opacity: 1, x: 0 } : {}}
//                         transition={{ duration: 0.5 }}
//                         className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
//                     >
//                         <div className="flex items-center gap-4 mb-6">
//                             <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center text-2xl">
//                                 🇬🇧
//                             </div>
//                             <div>
//                                 <h3 className="text-xl font-bold text-gray-900">UK Charity Commission</h3>
//                                 <p className="text-xs text-gray-500">CHARITY COMMISSION REG# 1088219</p>
//                             </div>
//                         </div>
//                         <p className="text-sm text-gray-600 mb-4">
//                             📍 Flat 7, The Lindens, Great Austin's, Farnham, GU9 8LA
//                         </p>
//                         <div className="grid grid-cols-2 gap-2">
//                             {['Abrar-Ul-Haq', 'Ch. Israr-Ul-Haq', 'Naeem Javeed', 'Sara Mumtaz'].map(name => (
//                                 <span key={name} className="text-sm text-gray-700 flex items-center gap-2">
//                                     <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
//                                     {name}
//                                 </span>
//                             ))}
//                         </div>
//                     </motion.div>

//                     {/* Australia Registry */}
//                     <motion.div
//                         initial={{ opacity: 0, x: -30 }}
//                         animate={isMainInView ? { opacity: 1, x: 0 } : {}}
//                         transition={{ duration: 0.5, delay: 0.2 }}
//                         className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
//                     >
//                         <div className="flex items-center gap-4 mb-6">
//                             <div className="w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center text-2xl">
//                                 🇦🇺
//                             </div>
//                             <div>
//                                 <h3 className="text-xl font-bold text-gray-900">Australia Foundation</h3>
//                                 <p className="text-xs text-gray-500">ABN: 51704647410</p>
//                             </div>
//                         </div>
//                         <p className="text-sm text-gray-600 mb-4">
//                             📍 13 Central Gr, Broadmeadows, VIC 3047
//                         </p>
//                         <div className="grid grid-cols-2 gap-2">
//                             {['Ahsan Rana', 'Ali Awan', 'M. Aslam Kahlo', 'Sidra Abid', 'Usman Rana'].map(name => (
//                                 <span key={name} className="text-sm text-gray-700 flex items-center gap-2">
//                                     <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
//                                     {name}
//                                 </span>
//                             ))}
//                         </div>
//                     </motion.div>

//                     {/* USA Registry */}
//                     <motion.div
//                         initial={{ opacity: 0, x: 30 }}
//                         animate={isMainInView ? { opacity: 1, x: 0 } : {}}
//                         transition={{ duration: 0.5, delay: 0.2 }}
//                         className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
//                     >
//                         <div className="flex items-center gap-4 mb-6">
//                             <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center text-2xl">
//                                 🇺🇸
//                             </div>
//                             <div>
//                                 <h3 className="text-xl font-bold text-gray-900">USA Foundation</h3>
//                                 <p className="text-xs text-gray-500">EIN: 33-1011467</p>
//                             </div>
//                         </div>
//                         <p className="text-sm text-gray-600 mb-4">
//                             📍 10866 Washington Blvd, Suite 323, Culver City, CA 90232
//                         </p>
//                         <div className="grid grid-cols-2 gap-2">
//                             {['Abrar-Ul-Haq', 'Ch. Israr-Ul-Haq', 'Yousaf K.K Ebrahimi'].map(name => (
//                                 <span key={name} className="text-sm text-gray-700 flex items-center gap-2">
//                                     <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
//                                     {name}
//                                 </span>
//                             ))}
//                         </div>
//                     </motion.div>
//                 </div>

//                 {/* Executive Committee Table */}
//                 <motion.div
//                     initial={{ opacity: 0, y: 30 }}
//                     animate={isMainInView ? { opacity: 1, y: 0 } : {}}
//                     transition={{ duration: 0.5, delay: 0.3 }}
//                     className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-16"
//                 >
//                     <div className="bg-gradient-to-r from-red-600 to-red-700 px-8 py-6">
//                         <h3 className="text-2xl font-bold text-white">Executive Management Committee</h3>
//                         <p className="text-red-100 text-sm mt-1">Operational Leadership & Strategic Oversight</p>
//                     </div>
//                     <div className="overflow-x-auto">
//                         <table className="w-full">
//                             <thead>
//                                 <tr className="bg-gray-50 border-b border-gray-200">
//                                     <th className="text-left px-6 py-4 text-sm font-bold text-gray-700 uppercase">Executive Member</th>
//                                     <th className="text-left px-6 py-4 text-sm font-bold text-gray-700 uppercase">Position</th>
//                                 </tr>
//                             </thead>
//                             <tbody className="divide-y divide-gray-100">
//                                 {[
//                                     { name: 'Abrar Ul Haq', role: 'Chairman & Founder' },
//                                     { name: 'Chaudhary Israr Ul Haq', role: 'Executive Director' },
//                                     { name: 'Chaudhary Anwar Ul Haq', role: 'Chief Executive Officer (CEO)' },
//                                     { name: 'Dr. Rizwan Rabbani Baig', role: 'General Manager Operations' },
//                                     { name: 'Abdul Rahim', role: 'Chief Financial Officer (CFO)' }
//                                 ].map((member, idx) => (
//                                     <tr key={idx} className="hover:bg-gray-50 transition-colors">
//                                         <td className="px-6 py-4 font-semibold text-gray-900">{member.name}</td>
//                                         <td className="px-6 py-4 text-gray-600">{member.role}</td>
//                                     </tr>
//                                 ))}
//                             </tbody>
//                         </table>
//                     </div>
//                 </motion.div>

//                 {/* Organogram */}
//                 <motion.div
//                     initial={{ opacity: 0, y: 30 }}
//                     animate={isMainInView ? { opacity: 1, y: 0 } : {}}
//                     transition={{ duration: 0.5, delay: 0.4 }}
//                     className="text-center"
//                 >
//                     <h3 className="text-2xl font-bold text-gray-900 mb-2">Organizational Structure</h3>
//                     <div className="w-20 h-1 bg-red-600 mx-auto mb-8"></div>
//                     <div className="bg-gray-50 rounded-xl p-6 inline-block">
//                         <img
//                             src={getTrusteeAssetUrl('images/organogram.jpg')}
//                             alt="Organizational Structure"
//                             className="max-w-full h-auto rounded-lg shadow-md"
//                             onError={(e) => {
//                                 e.target.onerror = null;
//                                 e.target.src = 'https://saharaforlife.org/wp-content/uploads/2022/06/DSC_2672.webp';
//                             }}
//                         />
//                     </div>
//                 </motion.div>
//             </div>

//             {/* ========== CTA SECTION - Matching Sahara's style ========== */}
//             <section className="bg-gradient-to-r from-blue-950 to-blue-900 py-20 px-6 sm:px-12 lg:px-20">
//                 <div className="max-w-4xl mx-auto text-center">
//                     <motion.h2
//                         initial={{ opacity: 0, y: 20 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         className="text-3xl md:text-4xl font-bold text-white mb-6"
//                     >
//                         Support Our <span className="text-red-400">Mission</span>
//                     </motion.h2>
//                     <motion.p
//                         initial={{ opacity: 0, y: 20 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         transition={{ delay: 0.1 }}
//                         className="text-blue-200 text-lg mb-10 max-w-2xl mx-auto"
//                     >
//                         Join hands with Sahara For Life Trust in making a difference. Your support helps us 
//                         continue providing essential services to those in need.
//                     </motion.p>
//                     <motion.div
//                         initial={{ opacity: 0, y: 20 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         transition={{ delay: 0.2 }}
//                         className="flex flex-wrap gap-4 justify-center"
//                     >
//                         <a
//                             href="/donate"
//                             className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 hover:shadow-xl hover:shadow-red-600/30 transform hover:-translate-y-0.5"
//                         >
//                             Donate Now
//                         </a>
//                         <a
//                             href="/contact"
//                             className="bg-white/10 hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 backdrop-blur-sm"
//                         >
//                             Contact Us
//                         </a>
//                     </motion.div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default BoardOfTrustees;



import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { STORAGE_URL } from '../services/config';

const trustees = [
    {
        name: 'Abrar Ul Haq',
        role: 'Founder & Chairman',
        image: `${STORAGE_URL}/AbrarUlHaq.jpg`,
        bio: 'Sitara-e-Eisar, Tamgha-e-Imtiaz. Renowned Pakistani singer, philanthropist and OIC\'s first ever Humanitarian Ambassador.',
        country: '🇵🇰 Pakistan',
    },
    {
        name: 'Major (R) Israr Ul Haq Kahlon',
        role: 'Executive Director',
        image: `${STORAGE_URL}/IsrarUlHaq.jpg`,
        bio: 'An active politician and social worker from Narowal playing a pivotal role in operations of Sahara For Life Trust.',
        country: '🇵🇰 Pakistan',
    },
    {
        name: 'Chaudhary Anwar Ul Haq',
        role: 'Chief Executive Officer',
        image: `${STORAGE_URL}/hospital-main.webp`,
        bio: 'Leading the overall operations and administration of Sahara For Life Trust with dedication and commitment.',
        country: '🇵🇰 Pakistan',
    },
    {
        name: 'Dr. Rizwan Rabbani Baig',
        role: 'General Manager',
        image: `${STORAGE_URL}/gallery-4.jpg`,
        bio: 'Managing daily operations at Sughra Shafi Medical Complex with decades of administrative experience.',
        country: '🇵🇰 Pakistan',
    },
    {
        name: 'Abdul Rahim',
        role: 'Chief Financial Officer',
        image: `${STORAGE_URL}/gallery-5.jpg`,
        bio: 'Overseeing all financial operations, auditing and fiscal transparency at Sahara For Life Trust.',
        country: '🇵🇰 Pakistan',
    },
    {
        name: 'Naeem Javeed',
        role: 'UK Trustee',
        image: `${STORAGE_URL}/gallery-3.jpg`,
        bio: 'Supporting Sahara\'s mission across the United Kingdom and coordinating overseas fundraising campaigns.',
        country: '🇬🇧 United Kingdom',
    },
];

const regions = [
    {
        flagImage: `${STORAGE_URL}/pakistan-flag.jpg`, //
        country: 'Pakistan',
        regNo: 'NGO # DDSW, WD&BM-LD(REGD)/90-1135',
        address: '50, Bridge Colony, Lahore, Cantt, Punjab, Pakistan',
        phone: '+92-42-36687564',
        trustees: [
            'Abrar-Ul-Haq',
            'Chaudhary Israr-Ul-Haq',
            'Chaudhary Anwar-Ul-Haq',
            'Shaista Zia',
            'Nasreen Akram Nawaz',
            'Hareem Abrar',
            'Fozia Israr',
        ],
        color: 'from-green-600 to-green-800',
    },
    {
        flagImage: `${STORAGE_URL}/uk-flag.png`, //
        country: 'United Kingdom',
        regNo: 'UK Charity # 1088219',
        address: '167-169 Great Portland Street, 5th Floor London W1W 5PF',
        phone: '02088546379 / 02030511207',
        trustees: [
            'Abrar-Ul-Haq',
            'Chaudhary Israr-Ul-Haq',
            'Naeem Javeed',
            'Sara Mumtaz',
        ],
        color: 'from-blue-600 to-blue-800',
    },
    {
        flagImage: `${STORAGE_URL}/australia-flag.png`, //
        country: 'Australia',
        regNo: 'ABN 51704647410',
        address: '13 Central Gr Broadmeadows VIC 3047 Australia',
        phone: '0061 (0) 423694856',
        trustees: [
            'Ahsan Rana',
            'Ali Awan',
            'Muhammad Aslam Kahlo',
            'Sidra Abid',
            'Usman Rana',
        ],
        color: 'from-yellow-500 to-yellow-700',
    },
    {
        flagImage: `${STORAGE_URL}/usa-flag.webp`, //
        country: 'USA',
        regNo: 'Fed ID / EIN: 33-1011467',
        address: '10866 Washington Blvd. suite # 323, Culver City, CA, 90232',
        phone: '001 503 837 6008',
        trustees: [
            'Abrar-Ul-Haq',
            'Chaudhary Israr-Ul-Haq',
            'Yousaf K.K Ebrahimi',
        ],
        color: 'from-red-600 to-red-800',
    },
];
const management = [
    { name: 'Abrar Ul Haq', role: 'Chairman' },
    { name: 'Chaudhary Israr Ul Haq', role: 'Executive Director' },
    { name: 'Chaudhary Anwar Ul Haq', role: 'Chief Executive Officer' },
    { name: 'Dr. Rizwan Rabbani Baig', role: 'General Manager' },
    { name: 'Abdul Rahim', role: 'Chief Financial Officer' },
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
                className="bg-white rounded-2xl shadow-lg overflow-hidden h-full"
            >
                <div className="relative overflow-hidden h-64 group">
                    <img
                        src={trustee.image}
                        alt={trustee.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={e => e.target.src = `${STORAGE_URL}/hospital-main.webp`}
                    />
                    <div className="absolute inset-0 bg-blue-950/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {/* The country tag div has been removed from here */}
                </div>
                <div className="p-6">
                    <h3 className="font-bold text-gray-900 text-lg mb-1">{trustee.name}</h3>
                    <p className="text-red-600 font-semibold text-sm mb-3">{trustee.role}</p>
                    <p className="text-gray-500 text-sm leading-relaxed">{trustee.bio}</p>
                </div>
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
    const mgmtRef = useRef(null);
    const mgmtInView = useInView(mgmtRef, { once: true });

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

            {/* Trustee Cards */}
            <section className="py-20 px-20 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-14"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            The People Behind The Mission
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900">
                            Meet Our <span className="text-blue-950">Leadership</span>
                        </h2>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {trustees.map((trustee, index) => (
                            <TrusteeCard key={trustee.name} trustee={trustee} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Regional Trustees */}
            <section ref={ref} className="py-20 px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-14"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Worldwide
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900">
                            List of <span className="text-blue-950">Trustees</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {regions.map((region, index) => (
                            <motion.div
                                key={region.country}
                                initial={{ opacity: 0, y: 40 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: index * 0.15, duration: 0.6 }}
                                whileHover={{ y: -6, boxShadow: '0 30px 60px rgba(0,0,0,0.1)' }}
                                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
                            >
                                {/* Region Header */}
                                <div className={`bg-gradient-to-r ${region.color} p-6 text-white`}>
                                    <div className="flex items-center gap-4">
<img 
  src={region.flagImage} 
  alt={`${region.country} flag`} 
  className="w-12 h-8 object-cover rounded-sm" 
/>                                        <div>
                                            <h3 className="font-bold text-xl">List of Trustees in {region.country}</h3>
                                            <p className="text-white/80 text-sm mt-1">{region.regNo}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6">
                                    {/* Address */}
                                    <div className="flex items-start gap-3 mb-4 text-sm text-gray-600">
                                        <span className="text-red-600 mt-0.5">📍</span>
                                        <span>{region.address}</span>
                                    </div>
                                    <div className="flex items-center gap-3 mb-5 text-sm text-gray-600">
                                        <span className="text-red-600">📞</span>
                                        <a href={`tel:${region.phone}`} className="hover:text-red-600 transition-colors">
                                            {region.phone}
                                        </a>
                                    </div>

                                    {/* Trustees List */}
                                    <div className="grid grid-cols-2 gap-2">
                                        {region.trustees.map((name, i) => (
                                            <motion.div
                                                key={name}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                                transition={{ delay: index * 0.15 + i * 0.05 }}
                                                className="flex items-center gap-2 text-sm text-gray-700 font-medium"
                                            >
                                                <span className="w-1.5 h-1.5 bg-red-600 rounded-full flex-shrink-0" />
                                                {name}
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Senior Management */}
            <section ref={mgmtRef} className="py-20 px-20 bg-gray-50">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={mgmtInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-14"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Executive
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900">
                            Senior <span className="text-blue-950">Management</span>
                        </h2>
                    </motion.div>

                    {/* Management Table */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={mgmtInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.2 }}
                        className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100"
                    >
                        <div className="bg-blue-950 px-6 py-4">
                            <h3 className="text-white font-bold text-lg">Management Committee</h3>
                        </div>
                        {management.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, x: -20 }}
                                animate={mgmtInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ delay: index * 0.1 + 0.3 }}
                                whileHover={{ backgroundColor: '#eff6ff' }}
                                className={`flex items-center justify-between px-6 py-4 ${
                                    index !== management.length - 1 ? 'border-b border-gray-100' : ''
                                }`}
                            >
                                <span className="font-bold text-gray-900">{member.name}</span>
                                <span className="text-blue-950 font-semibold text-sm bg-blue-50 px-4 py-1.5 rounded-full">
                                    {member.role}
                                </span>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Organogram */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={mgmtInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.5 }}
                        className="mt-12"
                    >
                        <h3 className="text-2xl font-bold text-gray-900 text-center mb-6">
                            Organizational <span className="text-blue-950">Structure</span>
                        </h3>
                        <div className="bg-white rounded-2xl overflow-hidden shadow-lg p-4">
                            <img
                                src="https://saharaforlife.org/wp-content/uploads/2022/10/Final-Organogram_page-0001-1024x724.jpg"
                                alt="Sahara For Life Trust Organogram"
                                className="w-full h-auto rounded-xl"
                                onError={e => e.target.style.display = 'none'}
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="py-20 px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-14"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Our Work
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900">
                            Hospital <span className="text-blue-950">Gallery</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {[
                            { src: `${STORAGE_URL}/gallery-1.jpg`, alt: 'Hospital Ward' },
                            { src: `${STORAGE_URL}/gallery-2.jpg`, alt: 'Bed Dedication' },
                            { src: `${STORAGE_URL}/gallery-3.jpg`, alt: 'New Born Baby' },
                            { src: `${STORAGE_URL}/gallery-4.jpg`, alt: 'Radiology' },
                            { src: `${STORAGE_URL}/gallery-5.jpg`, alt: 'Medical Complex' },
                            { src: `${STORAGE_URL}/gallery-6.jpg`, alt: 'Baby Nursery' },
                        ].map((img, index) => (
                            <motion.div
                                key={img.alt}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.08 }}
                                whileHover={{ scale: 1.03 }}
                                className="rounded-2xl overflow-hidden shadow-md group cursor-pointer h-48"
                            >
                                <img
                                    src={img.src}
                                    alt={img.alt}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </motion.div>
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
                            whileHover={{ scale: 1.05, boxShadow: '0 15px 35px rgba(220,38,38,0.4)', y: -3 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-block bg-red-600 text-white px-10 py-4 rounded-xl font-bold text-lg"
                        >
                            Donate Now →
                        </motion.a>
                        <motion.a
                            href="/contact"
                            whileHover={{ scale: 1.05, y: -3 }}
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