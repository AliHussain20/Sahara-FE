// import React, { useEffect, useState, useRef } from 'react';
// import { motion, useInView } from 'framer-motion';
// import api from '../services/api';
// import { STORAGE_URL } from '../services/config';

// const AppealCard = ({ appeal, index }) => {
//     const ref = useRef(null);
//     const isInView = useInView(ref, { once: true, margin: '-50px' });
//     const [hovered, setHovered] = useState(false);
//     const percentage = Math.min((appeal.raised_amount / appeal.goal_amount) * 100, 100).toFixed(0);

//     // ✅ Refactored getImage function using the imported STORAGE_URL constant
// const getImage = () => {
//     if (appeal.image) return `${STORAGE_URL}/${appeal.image}`;
//     if (appeal.title.includes('Qurbani')) return `${STORAGE_URL}/qurbani-banner.jpg`;
//     if (appeal.title.includes('Zakat')) return `${STORAGE_URL}/qurbani-banner.jpg`;
//     return `${STORAGE_URL}/cardiac-banner.jpg`;
// };

//     return (
//         <motion.div
//             ref={ref}
//             initial={{ opacity: 0, y: 60, rotateX: -15 }}
//             animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
//             transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
//             style={{ perspective: '1000px' }}
//         >
//             <motion.div
//                 onHoverStart={() => setHovered(true)}
//                 onHoverEnd={() => setHovered(false)}
//                 whileHover={{
//                     y: -12,
//                     boxShadow: '0 40px 80px rgba(0,0,0,0.15)',
//                     scale: 1.02,
//                 }}
//                 transition={{ type: 'spring', stiffness: 300, damping: 20 }}
//                 style={{ transformStyle: 'preserve-3d' }}
//                 className="bg-white rounded-2xl shadow-lg overflow-hidden h-full"
//             >
//                 {/* Appeal Image - now uses getImage() */}
//                 <div className="relative overflow-hidden h-52">
//                     <motion.img
//                         src={getImage()}  // ✅ replaced appeal.image_url
//                         alt={appeal.title}
//                         animate={{ scale: hovered ? 1.08 : 1 }}
//                         transition={{ duration: 0.5 }}
//                         className="w-full h-full object-cover"
//                         onError={(e) => {
//                             e.target.onerror = null;
//                             e.target.src = 'https://placehold.co/600x400?text=Sahara+For+Life+Trust';
//                         }}
//                     />
//                     <motion.div
//                         animate={{ opacity: hovered ? 0.4 : 0 }}
//                         className="absolute inset-0 bg-blue-950"
//                     />
//                     <motion.div
//                         initial={{ scale: 0 }}
//                         animate={isInView ? { scale: 1 } : {}}
//                         transition={{ delay: index * 0.15 + 0.4, type: 'spring' }}
//                         className="absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full"
//                     >
//                         {percentage}% Funded
//                     </motion.div>
//                 </div>

//                 <div className="p-6">
//                     <h3 className="text-xl font-bold text-gray-900 mb-2">{appeal.title}</h3>
//                     <p className="text-gray-500 text-sm leading-relaxed mb-5 line-clamp-2">{appeal.description}</p>

//                     <div className="mb-4">
//                         <div className="flex justify-between text-xs text-gray-500 mb-1">
//                             <span>Raised: <span className="text-blue-950 font-semibold">PKR {Number(appeal.raised_amount).toLocaleString()}</span></span>
//                             <span>Goal: <span className="text-blue-950 font-semibold">PKR {Number(appeal.goal_amount).toLocaleString()}</span></span>
//                         </div>
//                         <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
//                             <motion.div
//                                 initial={{ width: 0 }}
//                                 animate={isInView ? { width: `${percentage}%` } : {}}
//                                 transition={{ duration: 1.2, delay: index * 0.15 + 0.3, ease: 'easeOut' }}
//                                 className="h-2.5 rounded-full bg-gradient-to-r from-blue-950 to-red-600"
//                             />
//                         </div>
//                     </div>

//                     <motion.a
//                         href={`/donate-pkr?appeal_id=${appeal.id}&appeal=${encodeURIComponent(appeal.title)}`}
//                         whileHover={{
//                             scale: 1.03,
//                             boxShadow: '0 10px 30px rgba(220,38,38,0.4)',
//                         }}
//                         whileTap={{ scale: 0.97 }}
//                         transition={{ type: 'spring', stiffness: 400 }}
//                         className="w-full bg-red-600 text-white py-3 rounded-xl font-semibold hover:bg-red-700 transition-colors duration-200 block text-center"
//                     >
//                         Donate Now
//                     </motion.a>
//                 </div>
//             </motion.div>
//         </motion.div>
//     );
// };

// const AppealsSection = () => {
//     const [appeals, setAppeals] = useState([]);
//     const ref = useRef(null);
//     const isInView = useInView(ref, { once: true, margin: '-100px' });

//     useEffect(() => {
//         api.get('/appeals')
//             .then(res => setAppeals(res.data))
//             .catch(err => console.error(err));
//     }, []);

//     return (
//         <section className="py-20 px-20 bg-white overflow-hidden">
//             <div className="max-w-7xl mx-auto">
//                 <motion.div
//                     ref={ref}
//                     initial={{ opacity: 0, y: 40 }}
//                     animate={isInView ? { opacity: 1, y: 0 } : {}}
//                     transition={{ duration: 0.6 }}
//                     className="text-center mb-14"
//                 >
//                     <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
//                         Make A Difference
//                     </span>
//                     <h2 className="text-4xl font-bold text-gray-900 mb-4">
//                         Our <span className="text-blue-950">Appeals</span>
//                     </h2>
//                     <p className="text-gray-500 max-w-xl mx-auto">
//                         Your donation can save lives. Support our ongoing appeals and help us provide
//                         free healthcare to millions across Pakistan.
//                     </p>
//                 </motion.div>

//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                     {appeals.map((appeal, index) => (
//                         <AppealCard key={appeal.id} appeal={appeal} index={index} />
//                     ))}
//                 </div>

//                 <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={isInView ? { opacity: 1, y: 0 } : {}}
//                     transition={{ delay: 0.6, duration: 0.5 }}
//                     className="text-center mt-12"
//                 >
//                     <motion.a
//                         href="/appeals"
//                         whileHover={{
//                             scale: 1.05,
//                             boxShadow: '0 15px 35px rgba(30,27,75,0.3)',
//                             y: -3,
//                         }}
//                         whileTap={{ scale: 0.95 }}
//                         transition={{ type: 'spring', stiffness: 400 }}
//                         className="inline-block bg-blue-950 text-white px-10 py-3 rounded-xl font-semibold"
//                     >
//                         View All Appeals →
//                     </motion.a>
//                 </motion.div>
//             </div>
//         </section>
//     );
// };

// export default AppealsSection;


import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import api from '../services/api';
import { STORAGE_URL } from '../services/config';

const AppealCard = ({ appeal, index }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });
    const [hovered, setHovered] = useState(false);
    const percentage = Math.min((appeal.raised_amount / appeal.goal_amount) * 100, 100).toFixed(0);

    // ✅ Refactored getImage function using the imported STORAGE_URL constant
    const getImage = () => {
        if (appeal.image) return `${STORAGE_URL}/${appeal.image}`;
        if (appeal.title.includes('Qurbani')) return `${STORAGE_URL}/qurbani-banner.jpg`;
        if (appeal.title.includes('Zakat')) return `${STORAGE_URL}/qurbani-banner.jpg`;
        return `${STORAGE_URL}/cardiac-banner.jpg`;
    };

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 60, rotateX: -15 }}
            animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
            style={{ perspective: '1000px' }}
        >
            <motion.div
                onHoverStart={() => setHovered(true)}
                onHoverEnd={() => setHovered(false)}
                whileHover={{
                    y: -12,
                    boxShadow: '0 40px 80px rgba(0,0,0,0.15)',
                    scale: 1.02,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                style={{ transformStyle: 'preserve-3d' }}
                // 🔄 CMS CHANGED: Dynamic border and styling added to visually elevate Featured campaigns
                className={`bg-white rounded-2xl shadow-lg overflow-hidden h-full border-2 relative ${
                    appeal.is_featured ? 'border-amber-400' : 'border-transparent'
                }`}
            >
                {/* Appeal Image - now uses getImage() */}
                <div className="relative overflow-hidden h-52">
                    <motion.img
                        src={getImage()}  // ✅ replaced appeal.image_url
                        alt={appeal.title}
                        animate={{ scale: hovered ? 1.08 : 1 }}
                        transition={{ duration: 0.5 }}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://placehold.co/600x400?text=Sahara+For+Life+Trust';
                        }}
                    />
                    <motion.div
                        animate={{ opacity: hovered ? 0.4 : 0 }}
                        className="absolute inset-0 bg-blue-950"
                    />
                    
                    {/* 🔄 CMS CHANGED: Displays a "Featured" badge inside the image pool if marked active */}
                    {appeal.is_featured && (
                        <div className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-yellow-400 text-blue-950 text-xs font-black px-3 py-1 rounded-full shadow-md flex items-center gap-1 animate-pulse">
                            ⭐ Featured
                        </div>
                    )}

                    <motion.div
                        initial={{ scale: 0 }}
                        animate={isInView ? { scale: 1 } : {}}
                        transition={{ delay: index * 0.15 + 0.4, type: 'spring' }}
                        className="absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full"
                    >
                        {percentage}% Funded
                    </motion.div>
                </div>

                <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{appeal.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-5 line-clamp-2">{appeal.description}</p>

                    <div className="mb-4">
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                            <span>Raised: <span className="text-blue-950 font-semibold">PKR {Number(appeal.raised_amount || 0).toLocaleString()}</span></span>
                            <span>Goal: <span className="text-blue-950 font-semibold">PKR {Number(appeal.goal_amount).toLocaleString()}</span></span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={isInView ? { width: `${percentage}%` } : {}}
                                transition={{ duration: 1.2, delay: index * 0.15 + 0.3, ease: 'easeOut' }}
                                className="h-2.5 rounded-full bg-gradient-to-r from-blue-950 to-red-600"
                            />
                        </div>
                    </div>

                    <motion.a
                        href={`/donate-pkr?appeal_id=${appeal.id}&appeal=${encodeURIComponent(appeal.title)}`}
                        whileHover={{
                            scale: 1.03,
                            boxShadow: '0 10px 30px rgba(220,38,38,0.4)',
                        }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: 'spring', stiffness: 400 }}
                        className="w-full bg-red-600 text-white py-3 rounded-xl font-semibold hover:bg-red-700 transition-colors duration-200 block text-center"
                    >
                        Donate Now
                    </motion.a>
                </div>
            </motion.div>
        </motion.div>
    );
};

const AppealsSection = () => {
    const [appeals, setAppeals] = useState([]);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    useEffect(() => {
        api.get('/appeals')
            .then(res => setAppeals(res.data || []))
            .catch(err => console.error(err));
    }, []);

    // 🔄 CMS CHANGED: High-security protective layer. Explicitly masks hidden records on client execution.
    const visibleAppeals = appeals.filter(appeal => appeal.status !== 'hidden');

    return (
        <section className="py-20 px-20 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-14"
                >
                    <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                        Make A Difference
                    </span>
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Our <span className="text-blue-950">Appeals</span>
                    </h2>
                    <p className="text-gray-500 max-w-xl mx-auto">
                        Your donation can save lives. Support our ongoing appeals and help us provide
                        free healthcare to millions across Pakistan.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* 🔄 CMS CHANGED: Mapping visibleAppeals instead of raw appeals */}
                    {visibleAppeals.map((appeal, index) => (
                        <AppealCard key={appeal.id} appeal={appeal} index={index} />
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="text-center mt-12"
                >
                    <motion.a
                        href="/appeals"
                        whileHover={{
                            scale: 1.05,
                            boxShadow: '0 15px 35px rgba(30,27,75,0.3)',
                            y: -3,
                        }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: 'spring', stiffness: 400 }}
                        className="inline-block bg-blue-950 text-white px-10 py-3 rounded-xl font-semibold"
                    >
                        View All Appeals →
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
};

export default AppealsSection;