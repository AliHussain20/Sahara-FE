// import React, { useEffect, useState, useRef } from 'react';
// import { motion, useInView } from 'framer-motion';
// import api from '../services/api';
// import { STORAGE_URL } from '../services/config';

// // Independent Helper Function to handle Dynamic Asset Paths Safely
// const getAssetUrl = (imagePath) => {
//     if (!imagePath) return '';
//     if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
//         return imagePath;
//     }
//     const cleanPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
//     return `${STORAGE_URL}${cleanPath}`;
// };

// const AppealCard = ({ appeal, index }) => {
//     const ref = useRef(null);
//     const isInView = useInView(ref, { once: true, margin: '-50px' });
    
//     // Fallback parsing logic to prevent layout crashing on invalid or zero values from API
//     const goal = Number(appeal?.goal_amount) || 0;
//     const raised = Number(appeal?.raised_amount) || 0;
//     const percentage = goal > 0 ? Math.min((raised / goal) * 100, 100).toFixed(0) : '0';

//     return (
//         <motion.div
//             ref={ref}
//             initial={{ opacity: 0, y: 60, rotateX: -15 }}
//             animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
//             transition={{ duration: 0.6, delay: index * 0.12 }}
//             style={{ perspective: '1000px' }}
//             className="h-full"
//         >
//             <motion.div
//                 whileHover={{
//                     y: -12,
//                     boxShadow: '0 40px 80px rgba(0,0,0,0.12)',
//                     scale: 1.02,
//                 }}
//                 transition={{ type: 'spring', stiffness: 300, damping: 22 }}
//                 className="bg-white rounded-2xl shadow-md overflow-hidden h-full flex flex-col justify-between border border-gray-100"
//             >
//                 {/* Image Section */}
//                 <div className="relative overflow-hidden h-56 group bg-gray-100">
//                     <img
//                         src={getAssetUrl(appeal?.image)}
//                         alt={appeal?.title || 'Donation Appeal'}
//                         className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//                         loading="lazy"
//                     />
//                     <div className="absolute inset-0 bg-blue-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
//                     <motion.div
//                         initial={{ scale: 0 }}
//                         animate={isInView ? { scale: 1 } : {}}
//                         transition={{ delay: index * 0.12 + 0.3, type: 'spring' }}
//                         className="absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm"
//                     >
//                         {percentage}% Funded
//                     </motion.div>
//                 </div>

//                 {/* Content Details Block */}
//                 <div className="p-6 flex flex-col flex-grow justify-between">
//                     <div>
//                         <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">
//                             {appeal?.title || 'Urgent Appeal'}
//                         </h3>
//                         <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">
//                             {appeal?.description || 'Your support can help make an immediate difference.'}
//                         </p>
//                     </div>

//                     {/* Progress Bar Indicators */}
//                     <div className="mt-auto">
//                         <div className="mb-5">
//                             <div className="flex flex-wrap justify-between text-xs text-gray-500 gap-y-1 mb-1.5">
//                                 <span>Raised: <span className="text-blue-950 font-bold">PKR {raised.toLocaleString()}</span></span>
//                                 <span>Goal: <span className="text-blue-950 font-semibold">PKR {goal.toLocaleString()}</span></span>
//                             </div>
//                             <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
//                                 <motion.div
//                                     initial={{ width: 0 }}
//                                     animate={isInView ? { width: `${percentage}%` } : {}}
//                                     transition={{ duration: 1.2, delay: index * 0.12 + 0.2 }}
//                                     className="h-2.5 rounded-full bg-gradient-to-r from-blue-950 to-red-600"
//                                 />
//                             </div>
//                         </div>

//                         <motion.button
//                             whileHover={{
//                                 scale: 1.02,
//                                 boxShadow: '0 10px 25px rgba(220,38,38,0.3)',
//                             }}
//                             whileTap={{ scale: 0.97 }}
//                             className="w-full bg-red-600 text-white py-3 rounded-xl font-bold text-sm hover:bg-red-700 transition-colors duration-200"
//                         >
//                             Donate Now
//                         </motion.button>
//                     </div>
//                 </div>
//             </motion.div>
//         </motion.div>
//     );
// };

// const Appeals = () => {
//     const [appeals, setAppeals] = useState([]);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         window.scrollTo(0, 0);
//         api.get('/appeals')
//             .then(res => {
//                 const data = Array.isArray(res.data) ? res.data : [];
//                 setAppeals(data);
//                 setLoading(false);
//             })
//             .catch(err => {
//                 console.error('Error fetching appeals data:', err);
//                 setLoading(false);
//             });
//     }, []);

//     return (
//         <div className="pt-[112px]">
//             {/* Page Hero Section */}
//             <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ duration: 0.8 }}
//                 className="relative h-64 flex items-center justify-center overflow-hidden"
//                 style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)' }}
//             >
//                 {/* Background Decorative Polygons */}
//                 <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
//                 <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-600/10 rounded-full translate-x-1/2 translate-y-1/2 pointer-events-none" />

//                 <div className="text-center relative z-10 px-4">
//                     <motion.p
//                         initial={{ opacity: 0, y: -20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.2 }}
//                         className="text-red-400 font-semibold text-sm uppercase tracking-widest mb-2"
//                     >
//                         Make A Difference
//                     </motion.p>
//                     <motion.h1
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.3 }}
//                         className="text-4xl sm:text-5xl font-bold text-white mb-4"
//                     >
//                         Our Appeals
//                     </motion.h1>
//                     {/* Breadcrumbs Layout */}
//                     <motion.div
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         transition={{ delay: 0.4 }}
//                         className="flex items-center justify-center gap-2 text-blue-300 text-sm font-medium"
//                     >
//                         <span>Home</span>
//                         <span className="text-blue-400/60">›</span>
//                         <span className="text-white">Appeals</span>
//                     </motion.div>
//                 </div>
//             </motion.div>

//             {/* Appeals Content Cards Grid */}
//             <section className="py-20 px-6 sm:px-12 md:px-20 bg-gray-50">
//                 <div className="max-w-7xl mx-auto">
//                     {loading ? (
//                         /* Spinner Loading View Block */
//                         <div className="flex justify-center items-center h-64">
//                             <motion.div
//                                 animate={{ rotate: 360 }}
//                                 transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
//                                 className="w-12 h-12 border-4 border-blue-950 border-t-red-600 rounded-full"
//                             />
//                         </div>
//                     ) : appeals.length === 0 ? (
//                         /* Empty State Container Fallback */
//                         <motion.div 
//                             initial={{ opacity: 0, y: 20 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             className="text-center py-16 bg-white rounded-2xl border border-gray-100 shadow-sm max-w-lg mx-auto px-6"
//                         >
//                             <span className="text-5xl block mb-4 select-none">📋</span>
//                             <h3 className="text-xl font-bold text-gray-900 mb-2">No Active Appeals</h3>
//                             <p className="text-gray-500 text-sm leading-relaxed">
//                                 There are currently no ongoing dynamic campaigns posted. Please check back shortly or explore alternative ways to help.
//                             </p>
//                         </motion.div>
//                     ) : (
//                         /* Loaded Content View Layout */
//                         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 items-stretch">
//                             {appeals.map((appeal, index) => (
//                                 <AppealCard key={appeal.id || index} appeal={appeal} index={index} />
//                             ))}
//                         </div>
//                     )}
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default Appeals;



import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import api from '../services/api';
import { STORAGE_URL } from '../services/config';

// 🟢 FIXED: Independent Helper Function to handle Dynamic Asset Paths Safely and resolve duplicate images paths
const getAssetUrl = (imagePath) => {
    if (!imagePath) return '';
    
    // If the backend already returns a full URL path, use it directly
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
        return imagePath;
    }
    
    // Clean up path variations and handle dynamic / absolute strings
    let cleanPath = imagePath;
    if (cleanPath.startsWith('images/')) {
        cleanPath = cleanPath.replace('images/', '');
    } else if (cleanPath.startsWith('/images/')) {
        cleanPath = cleanPath.replace('/images/', '');
    }
    
    // Ensure accurate singular slash appending
    cleanPath = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
    return `${STORAGE_URL}${cleanPath}`;
};

const AppealCard = ({ appeal, index }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });
    
    // Fallback parsing logic to prevent layout crashing on invalid or zero values from API
    const goal = Number(appeal?.goal_amount) || 0;
    const raised = Number(appeal?.raised_amount) || 0;
    const percentage = goal > 0 ? Math.min((raised / goal) * 100, 100).toFixed(0) : '0';

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 60, rotateX: -15 }}
            animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.12 }}
            style={{ perspective: '1000px' }}
            className="h-full"
        >
            <motion.div
                whileHover={{
                    y: -12,
                    boxShadow: '0 40px 80px rgba(0,0,0,0.12)',
                    scale: 1.02,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="bg-white rounded-2xl shadow-md overflow-hidden h-full flex flex-col justify-between border border-gray-100"
            >
                {/* Image Section */}
                <div className="relative overflow-hidden h-56 group bg-gray-100">
                    <img
                        src={appeal?.image_url || getAssetUrl(appeal?.image)}
                        alt={appeal?.title || 'Donation Appeal'}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 bg-blue-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={isInView ? { scale: 1 } : {}}
                        transition={{ delay: index * 0.12 + 0.3, type: 'spring' }}
                        className="absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm"
                    >
                        {percentage}% Funded
                    </motion.div>
                </div>

                {/* Content Details Block */}
                <div className="p-6 flex flex-col flex-grow justify-between">
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">
                            {appeal?.title || 'Urgent Appeal'}
                        </h3>
                        <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">
                            {appeal?.description || 'Your support can help make an immediate difference.'}
                        </p>
                    </div>

                    {/* Progress Bar Indicators */}
                    <div className="mt-auto">
                        <div className="mb-5">
                            <div className="flex flex-wrap justify-between text-xs text-gray-500 gap-y-1 mb-1.5">
                                <span>Raised: <span className="text-blue-950 font-bold">PKR {raised.toLocaleString()}</span></span>
                                <span>Goal: <span className="text-blue-950 font-semibold">PKR {goal.toLocaleString()}</span></span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={isInView ? { width: `${percentage}%` } : {}}
                                    transition={{ duration: 1.2, delay: index * 0.12 + 0.2 }}
                                    className="h-2.5 rounded-full bg-gradient-to-r from-blue-950 to-red-600"
                                />
                            </div>
                        </div>

                        <motion.button
                            whileHover={{
                                scale: 1.02,
                                boxShadow: '0 10px 25px rgba(220,38,38,0.3)',
                            }}
                            whileTap={{ scale: 0.97 }}
                            className="w-full bg-red-600 text-white py-3 rounded-xl font-bold text-sm hover:bg-red-700 transition-colors duration-200"
                        >
                            Donate Now
                        </motion.button>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

const Appeals = () => {
    const [appeals, setAppeals] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        window.scrollTo(0, 0);
        api.get('/appeals')
            .then(res => {
                const data = Array.isArray(res.data) ? res.data : [];
                setAppeals(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching appeals data:', err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="pt-[112px]">
            {/* Page Hero Section */}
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
                        Make A Difference
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-4xl sm:text-5xl font-bold text-white mb-4"
                    >
                        Our Appeals
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-sm font-medium"
                    >
                        <span>Home</span>
                        <span className="text-blue-400/60">›</span>
                        <span className="text-white">Appeals</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Appeals Content Cards Grid */}
            <section className="py-20 px-6 sm:px-12 md:px-20 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                                className="w-12 h-12 border-4 border-blue-950 border-t-red-600 rounded-full"
                            />
                        </div>
                    ) : appeals.length === 0 ? (
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center py-16 bg-white rounded-2xl border border-gray-100 shadow-sm max-w-lg mx-auto px-6"
                        >
                            <span className="text-5xl block mb-4 select-none">📋</span>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">No Active Appeals</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                There are currently no ongoing dynamic campaigns posted. Please check back shortly or explore alternative ways to help.
                            </p>
                        </motion.div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 items-stretch">
                            {appeals.map((appeal, index) => (
                                <AppealCard key={appeal.id || index} appeal={appeal} index={index} />
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Appeals;