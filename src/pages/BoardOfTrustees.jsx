// import React, { useRef } from 'react';
// import { motion, useInView } from 'framer-motion';

// const trustees = [
//     {
//         name: 'Abrar Ul Haq',
//         role: 'Founder & Chairman',
//         image: 'http://127.0.0.1:8000/storage/images/AbrarUlHaq.jpg',
//         bio: 'Sitara-e-Eisar, Tamgha-e-Imtiaz. Renowned Pakistani singer, philanthropist, and OIC\'s first ever Humanitarian Ambassador.',
//         country: '🇵🇰 Pakistan',
//     },
//     {
//         name: 'Major (R) Israr Ul Haq',
//         role: 'Executive Director',
//         image: 'http://127.0.0.1:8000/storage/images/IsrarUlHaq.jpg',
//         bio: 'An active social worker and administrator playing a pivotal role in the operational management and expansion of the trust.',
//         country: '🇵🇰 Pakistan',
//     },
//     {
//         name: 'Dr. Muhammad Amjad',
//         role: 'Medical Director / Trustee',
//         image: 'http://127.0.0.1:8000/storage/images/hospital-main.webp',
//         bio: 'Leading medical operations and clinical standards at Sughra Shafi Medical Complex with extensive experience in healthcare delivery.',
//         country: '🇵🇰 Pakistan',
//     },
//     {
//         name: 'Prof. Dr. Sameera Kahlon',
//         role: 'Trustee',
//         image: 'http://127.0.0.1:8000/storage/images/trustee-sameera.jpg',
//         bio: 'Dedicated medical professional and academic contributing critical healthcare insights and governance to the hospital boards.',
//         country: '🇵🇰 Pakistan',
//     },
//     {
//         name: 'Mr. Muhammad Ejaz',
//         role: 'Trustee',
//         image: 'http://127.0.0.1:8000/storage/images/trustee-ejaz.jpg',
//         bio: 'Corporate leader advising on administrative framework alignments, resource allocations, and operational compliance setups.',
//         country: '🇵🇰 Pakistan',
//     },
//     {
//         name: 'Sheikh Muhammad Younas',
//         role: 'Trustee',
//         image: 'http://127.0.0.1:8000/storage/images/trustee-younas.jpg',
//         bio: 'Prominent industrialist and long-term philanthropist supporting structural welfare outreach programs across regional networks.',
//         country: '🇵🇰 Pakistan',
//     },
//     {
//         name: 'Mr. Javaid Kahlon',
//         role: 'Trustee',
//         image: 'http://127.0.0.1:8000/storage/images/trustee-javaid.jpg',
//         bio: 'Business executive focusing on developmental strategy oversight, transparent resource tracking, and field infrastructure audits.',
//         country: '🇵🇰 Pakistan',
//     },
//     {
//         name: 'Mr. Muhammad Ramzan',
//         role: 'Trustee',
//         image: 'http://127.0.0.1:8000/storage/images/trustee-ramzan.jpg',
//         bio: 'Strategic project development consultant tracking local community needs to optimize target-based aid delivery schemes.',
//         country: '🇵🇰 Pakistan',
//     },
//     {
//         name: 'Mr. Selva Abbas',
//         role: 'UK Representative / Trustee',
//         image: 'http://127.0.0.1:8000/storage/images/trustee-4.jpg',
//         bio: 'Senior Manager Banking. Heading UK structural operations and coordinating overseas mobilization drives and international campaigns.',
//         country: '🇬🇧 United Kingdom',
//     },
//     {
//         name: 'Mr. Waleed Saleem',
//         role: 'Finance Advisor / Trustee',
//         image: 'http://127.0.0.1:8000/storage/images/trustee-5.jpg',
//         bio: 'Senior Consultant in Finance Strategy, ensuring fiscal transparency, international auditing alignment, and strategic asset distributions.',
//         country: '🇦🇪 UAE',
//     },
//     {
//         name: 'Mr. Fahad Khan',
//         role: 'Youth Ambassador / Trustee',
//         image: 'http://127.0.0.1:8000/storage/images/trustee-3.jpg',
//         bio: 'Driving global advocacy frameworks, institutional charity alliances, and next-generation philanthropic outreach in North America.',
//         country: '🇺🇸 USA',
//     }
// ];

// const TrusteeCard = ({ trustee, index }) => {
//     const ref = useRef(null);
//     const isInView = useInView(ref, { once: true, margin: '-50px' });

//     return (
//         <motion.div
//             ref={ref}
//             initial={{ opacity: 0, y: 60, rotateX: -15 }}
//             animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
//             transition={{ duration: 0.6, delay: index * 0.12 }}
//             style={{ perspective: '1000px' }}
//         >
//             <motion.div
//                 whileHover={{
//                     y: -12,
//                     boxShadow: '0 40px 80px rgba(0,0,0,0.15)',
//                     scale: 1.02,
//                 }}
//                 transition={{ type: 'spring', stiffness: 300, damping: 20 }}
//                 style={{ transformStyle: 'preserve-3d' }}
//                 className="bg-white rounded-2xl shadow-lg overflow-hidden h-full flex flex-col justify-between"
//             >
//                 <div>
//                     {/* Image */}
//                     <div className="relative overflow-hidden h-64 group">
//                         <img
//                             src={trustee.image}
//                             alt={trustee.name}
//                             className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                             onError={e => e.target.src = 'https://saharaforlife.org/wp-content/uploads/2022/06/DSC_2672.webp'}
//                         />
//                         <div className="absolute inset-0 bg-blue-950/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

//                         {/* Country Badge */}
//                         <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-gray-700">
//                             {trustee.country}
//                         </div>
//                     </div>

//                     {/* Content */}
//                     <div className="p-6">
//                         <h3 className="font-bold text-gray-900 text-lg mb-1">{trustee.name}</h3>
//                         <p className="text-red-600 font-semibold text-sm mb-3">{trustee.role}</p>
//                         <p className="text-gray-500 text-sm leading-relaxed">{trustee.bio}</p>
//                     </div>
//                 </div>

//                 {/* Bottom accent */}
//                 <motion.div
//                     initial={{ width: 0 }}
//                     animate={isInView ? { width: '100%' } : {}}
//                     transition={{ duration: 0.8, delay: index * 0.12 + 0.4 }}
//                     className="h-1 bg-gradient-to-r from-blue-950 to-red-600 w-full"
//                 />
//             </motion.div>
//         </motion.div>
//     );
// };

// const BoardOfTrustees = () => {
//     const ref = useRef(null);
//     const isInView = useInView(ref, { once: true });

//     return (
//         <div className="pt-[112px]">

//             {/* Page Hero */}
//             <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ duration: 0.8 }}
//                 className="relative h-64 flex items-center justify-center overflow-hidden"
//                 style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)' }}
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
//                         Our Leadership
//                     </motion.p>
//                     <motion.h1
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.3 }}
//                         className="text-5xl font-bold text-white mb-4"
//                     >
//                         Board of Trustees
//                     </motion.h1>
//                     <motion.div
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         transition={{ delay: 0.4 }}
//                         className="flex items-center justify-center gap-2 text-blue-300 text-sm"
//                     >
//                         <span>Home</span>
//                         <span>›</span>
//                         <span>About</span>
//                         <span>›</span>
//                         <span className="text-white">Board of Trustees</span>
//                     </motion.div>
//                 </div>
//             </motion.div>

//             {/* Intro Section */}
//             <section className="py-16 px-20 bg-white">
//                 <div className="max-w-4xl mx-auto text-center">
//                     <motion.div
//                         ref={ref}
//                         initial={{ opacity: 0, y: 40 }}
//                         animate={isInView ? { opacity: 1, y: 0 } : {}}
//                         transition={{ duration: 0.6 }}
//                     >
//                         <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
//                             The People Behind The Mission
//                         </span>
//                         <h2 className="text-4xl font-bold text-gray-900 mb-6">
//                             Meet Our <span className="text-blue-950">Board</span>
//                         </h2>
//                         <p className="text-gray-500 text-lg leading-relaxed">
//                             Sahara For Life Trust is governed by a dedicated board of trustees
//                             from Pakistan, UK, USA, and UAE — all united by a single mission
//                             to bring quality healthcare and education to the most underserved
//                             communities of Pakistan.
//                         </p>
//                     </motion.div>
//                 </div>
//             </section>

//             {/* Trustees Grid */}
//             <section className="py-10 px-20 pb-20 bg-gray-50">
//                 <div className="max-w-7xl mx-auto">
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                         {trustees.map((trustee, index) => (
//                             <TrusteeCard
//                                 key={trustee.name}
//                                 trustee={trustee}
//                                 index={index}
//                             />
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             {/* CTA */}
//             <section
//                 className="py-20 px-20"
//                 style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)' }}
//             >
//                 <div className="max-w-4xl mx-auto text-center">
//                     <motion.h2
//                         initial={{ opacity: 0, y: 40 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         className="text-4xl font-bold text-white mb-6"
//                     >
//                         Join Our <span className="text-red-400">Mission</span>
//                     </motion.h2>
//                     <motion.p
//                         initial={{ opacity: 0, y: 20 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         transition={{ delay: 0.2 }}
//                         className="text-blue-200 mb-8 text-lg"
//                     >
//                         Whether as a donor, volunteer or trustee — there are many ways
//                         to be part of the Sahara For Life Trust family.
//                     </motion.p>
//                     <div className="flex gap-4 justify-center">
//                         <motion.a
//                             href="/donate-pkr"
//                             whileHover={{
//                                 scale: 1.05,
//                                 boxShadow: '0 15px 35px rgba(220,38,38,0.4)',
//                                 y: -3,
//                             }}
//                             whileTap={{ scale: 0.95 }}
//                             className="inline-block bg-red-600 text-white px-10 py-4 rounded-xl font-bold text-lg"
//                         >
//                             Donate Now →
//                         </motion.a>
//                         <motion.a
//                             href="/contact"
//                             whileHover={{
//                                 scale: 1.05,
//                                 boxShadow: '0 15px 35px rgba(255,255,255,0.1)',
//                                 y: -3,
//                             }}
//                             whileTap={{ scale: 0.95 }}
//                             className="inline-block bg-white/10 border border-white/30 text-white px-10 py-4 rounded-xl font-bold text-lg"
//                         >
//                             Contact Us →
//                         </motion.a>
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default BoardOfTrustees;
import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const BoardOfTrustees = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <div className="pt-[112px]">
            {/* ========== PAGE HEADER (Hero) ========== */}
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

            {/* ========== MAIN CONTENT ========== */}
            <div className="max-w-7xl mx-auto px-6 lg:px-20 py-12" ref={ref}>
                {/* PAKISTAN & UK (two columns) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                    {/* Pakistan Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="bg-gray-50 rounded-2xl p-6 shadow-sm"
                    >
                        <div className="flex flex-col items-center text-center mb-4">
                            <img
                                src="/storage/images/pakistan-flag.jpg"
                                alt="Pakistan Flag"
                                className="w-24 h-24 rounded-full object-cover mb-3 border-4 border-white shadow-md"
                                onError={(e) => e.target.src = 'http://127.0.0.1:8000/storage/images/pakistan-flag.jpg'}
                            />
                            <h2 className="text-2xl font-bold text-blue-950">List of Trustees in Pakistan</h2>
                        </div>
                        <div className="text-center text-gray-700 space-y-2 mb-4">
                            <p className="font-semibold">SAHARA FOR LIFE TRUST NGO # DDSW, WD&BM-LD(REGD)/90-1135</p>
                            <p>50, Bridge Colony, Lahore, Cantt, Punjab, Pakistan, +92-42-36687564</p>
                        </div>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                            <li><strong>Abrar-Ul-Haq</strong></li>
                            <li><strong>Chaudhary Israr-Ul-Haq</strong></li>
                            <li><strong>Chaudhary Anwar-Ul-Haq</strong></li>
                            <li><strong>Shaista Zia</strong></li>
                            <li><strong>Nasreen Akram Nawaz</strong></li>
                            <li><strong>Hareem Abrar</strong></li>
                            <li><strong>Fozia Israr</strong></li>
                        </ul>
                    </motion.div>

                    {/* United Kingdom Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="bg-gray-50 rounded-2xl p-6 shadow-sm"
                    >
                        <div className="flex flex-col items-center text-center mb-4">
                            <img
                                src="/storage/images/uk-flag.png"
                                alt="UK Flag"
                                className="w-24 h-24 rounded-full object-cover mb-3 border-4 border-white shadow-md"
                                onError={(e) => e.target.src = 'http://127.0.0.1:8000/storage/images/uk-flag.png'}
                            />
                            <h2 className="text-2xl font-bold text-blue-950">List of Trustees in United Kingdom</h2>
                        </div>
                        <div className="text-center text-gray-700 space-y-2 mb-4">
                            <p className="font-semibold">SAHARA FOR LIFE TRUST UK Charity # 1088219</p>
                            <p>Flat 7 the Lindens Great Austin's Farnham GU9 8LA 02088546379, 02030511207</p>
                        </div>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                            <li><strong>Abrar-Ul-Haq</strong></li>
                            <li><strong>Chaudhary Israr-Ul-Haq</strong></li>
                            <li><strong>Naeem Javeed</strong></li>
                            <li><strong>Sara Mumtaz</strong></li>
                        </ul>
                    </motion.div>
                </div>

                {/* AUSTRALIA & USA (two columns) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                    {/* Australia Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="bg-gray-50 rounded-2xl p-6 shadow-sm"
                    >
                        <div className="flex flex-col items-center text-center mb-4">
                            <img
                                src="/storage/images/australia-flag.png"
                                alt="Australia Flag"
                                className="w-24 h-24 rounded-full object-cover mb-3 border-4 border-white shadow-md"
                                onError={(e) => e.target.src = 'http://127.0.0.1:8000/storage/images/australia-flag.png'}
                            />
                            <h2 className="text-2xl font-bold text-blue-950">List of Trustees in Australia</h2>
                        </div>
                        <div className="text-center text-gray-700 space-y-2 mb-4">
                            <p className="font-semibold">SAHARA FOR LIFE FOUDATION INC, ABN 51704647410</p>
                            <p>13 Central Gr Broadmeadows VIC 3047 Australia, 0061 (0) 423694856, 006 128 014 4790</p>
                        </div>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                            <li><strong>Ahsan Rana</strong></li>
                            <li><strong>Ali Awan</strong></li>
                            <li><strong>Muhammad Aslam Kahlo</strong></li>
                            <li><strong>Sidra Abid</strong></li>
                            <li><strong>Usman Rana</strong></li>
                        </ul>
                    </motion.div>

                    {/* USA Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="bg-gray-50 rounded-2xl p-6 shadow-sm"
                    >
                        <div className="flex flex-col items-center text-center mb-4">
                            <img
                                src="/storage/images/usa-flag.webp"
                                alt="USA Flag"
                                className="w-24 h-24 rounded-full object-cover mb-3 border-4 border-white shadow-md"
                                onError={(e) => e.target.src = 'http://127.0.0.1:8000/storage/images/usa-flag.webp'}
                            />
                            <h2 className="text-2xl font-bold text-blue-950">List of Trustees in USA</h2>
                        </div>
                        <div className="text-center text-gray-700 space-y-2 mb-4">
                            <p className="font-semibold">SAHARA FOR LIFE FOUNDATION  USA Fed ID / EIN: 33-1011467</p>
                            <p>10866 Washington Blvd. suite # 323, Culver City, ca, 90232, the USA, 001 503 837 6008</p>
                        </div>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                            <li><strong>Abrar-Ul-Haq</strong></li>
                            <li><strong>Chaudhary Israr-Ul-Haq</strong></li>
                            <li><strong>Yousaf K.K Ebrahimi</strong></li>
                        </ul>
                    </motion.div>
                </div>

                {/* SENIOR MANAGEMENT TABLE */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="mb-16"
                >
                    <h2 className="text-3xl font-bold text-center text-blue-950 mb-8">Senior Management (Management Committee)</h2>
                    <div className="overflow-x-auto">
                        <table className="min-w-full bg-white border border-gray-200 rounded-xl shadow-sm">
                            <tbody>
                                <tr className="border-b">
                                    <td className="px-6 py-4 font-semibold text-gray-800">Abrar Ul Haq</td>
                                    <td className="px-6 py-4 text-gray-600">Chairman</td>
                                </tr>
                                <tr className="border-b">
                                    <td className="px-6 py-4 font-semibold text-gray-800">Chaudhary Israr Ul Haq</td>
                                    <td className="px-6 py-4 text-gray-600">Executive Director</td>
                                </tr>
                                <tr className="border-b">
                                    <td className="px-6 py-4 font-semibold text-gray-800">Chaudhary Anwar Ul Haq</td>
                                    <td className="px-6 py-4 text-gray-600">Chief Executive Officer</td>
                                </tr>
                                <tr className="border-b">
                                    <td className="px-6 py-4 font-semibold text-gray-800">Dr. Rizwan Rabbani Baig</td>
                                    <td className="px-6 py-4 text-gray-600">General Manager</td>
                                </tr>
                                <tr>
                                    <td className="px-6 py-4 font-semibold text-gray-800">Abdul Rahim</td>
                                    <td className="px-6 py-4 text-gray-600">Chief Financial Officer</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </motion.div>

                {/* ORGANOGRAM IMAGE (TREE) - LOCAL PATH */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="text-center mt-8"
                >
                    <img
                        src="/storage/images/organogram.jpg"
                        alt="Organogram of Sahara For Life Trust"
                        className="max-w-full mx-auto rounded-lg shadow-lg"
                        onError={(e) => e.target.src = 'http://127.0.0.1:8000/storage/images/organogram.jpg'}
                    />
                </motion.div>
            </div>

            {/* CTA SECTION */}
            <section
                className="py-20 px-6 lg:px-20 mt-12"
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
                    <div className="flex flex-wrap gap-4 justify-center">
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
                            whileHover={{ scale: 1.05, boxShadow: '0 15px 35px rgba(255,255,255,0.1)', y: -3 }}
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