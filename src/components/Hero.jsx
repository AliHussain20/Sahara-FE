// import React, { useState, useEffect, useRef } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Link } from 'react-router-dom';
// import { STORAGE_URL } from '../services/config';

// const slides = [
//     {
//         title: 'Donate Qurbani 2026',
//         subtitle: 'Your sacrifice will feed hundreds of underprivileged families across Pakistan.',
//         link: '/donate-qurbani',
//         buttonText: 'Donate Qurbani Now',
//         tag: 'Eid Ul Adha Appeal',
//     },
//     {
//         title: 'Give Your Zakat',
//         subtitle: 'Fulfill your religious duty and help us provide free healthcare to millions of patients.',
//         link: '/zakat',
//         buttonText: 'Give Zakat Now',
//         tag: 'Zakat Appeal',
//     },
//     {
//         title: 'Cardiac Unit Appeal',
//         subtitle: 'Help us install a state of the art Cardiac Cath Lab to save thousands of heart patients.',
//         link: '/cardiac-unit',
//         buttonText: 'Donate Now',
//         tag: 'Urgent Appeal',
//     },
// ];

// const FloatingDonateWidget = () => {
//     const [open, setOpen] = useState(false);
//     const [showPayment, setShowPayment] = useState(false);
//     const [amount, setAmount] = useState('');
//     const [selectedAmount, setSelectedAmount] = useState(null);

//     const quickAmounts = [500, 1000, 2500, 5000];

//     const handleDonateNow = () => {
//         if (!selectedAmount && !amount) return;
//         setShowPayment(true);
//     };

//     return (
//         <div className="absolute bottom-6 right-6 z-30">
//             <AnimatePresence>
//                 {open && (
//                     <motion.div
//                         initial={{ opacity: 0, y: 20, scale: 0.9 }}
//                         animate={{ opacity: 1, y: 0, scale: 1 }}
//                         exit={{ opacity: 0, y: 20, scale: 0.9 }}
//                         transition={{ type: 'spring', stiffness: 300 }}
//                         className="absolute bottom-16 right-0 w-72 bg-white rounded-2xl shadow-2xl overflow-hidden"
//                         style={{ boxShadow: '0 25px 60px rgba(0,0,0,0.25)' }}
//                     >
//                         {!showPayment ? (
//                             <>
//                                 {/* Header */}
//                                 <div className="bg-blue-950 px-5 py-4">
//                                     <h3 className="text-white font-bold text-sm">❤️ Quick Donate</h3>
//                                     <p className="text-blue-200 text-xs mt-0.5">Support Sahara For Life Trust</p>
//                                 </div>

//                                 <div className="p-4">
//                                     {" Quick amounts "}
//                                     <div className="grid grid-cols-4 gap-2 mb-3">
//                                         {quickAmounts.map(amt => (
//                                             <motion.button
//                                                 key={amt}
//                                                 whileHover={{ scale: 1.05 }}
//                                                 whileTap={{ scale: 0.95 }}
//                                                 onClick={() => { setSelectedAmount(amt); setAmount(''); }}
//                                                 className={`py-1.5 rounded-lg text-xs font-bold border-2 transition-all ${
//                                                     selectedAmount === amt
//                                                         ? 'bg-blue-950 text-white border-blue-950'
//                                                         : 'bg-white text-gray-700 border-gray-200 hover:border-blue-950'
//                                                 }`}
//                                             >
//                                                 {amt >= 1000 ? `${amt/1000}K` : amt}
//                                             </motion.button>
//                                         ))}
//                                     </div>

//                                     {" Custom amount "}
//                                     <input
//                                         type="number"
//                                         placeholder="Custom amount (PKR)"
//                                         value={amount}
//                                         onChange={e => { setAmount(e.target.value); setSelectedAmount(null); }}
//                                         className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-950 mb-3"
//                                     />

//                                     {/* Total */}
//                                     {(selectedAmount || amount) && (
//                                         <div className="bg-blue-50 rounded-xl px-3 py-2 flex justify-between items-center mb-3">
//                                             <span className="text-blue-950 text-xs font-medium">Total:</span>
//                                             <span className="text-blue-950 text-sm font-bold">
//                                                 PKR {Number(selectedAmount || amount).toLocaleString()}
//                                             </span>
//                                         </div>
//                                     )}

//                                     {/* Donate Now Button */}
//                                     <motion.button
//                                         whileHover={{ scale: 1.03 }}
//                                         whileTap={{ scale: 0.97 }}
//                                         onClick={handleDonateNow}
//                                         className="w-full bg-red-600 text-white py-2.5 rounded-xl text-sm font-bold hover:bg-red-700 transition-colors"
//                                     >
//                                         Donate Now →
//                                     </motion.button>
//                                 </div>
//                             </>
//                         ) : (
//                             <>
//                                 {/* Payment Method Selection */}
//                                 <div className="bg-blue-950 px-5 py-4 flex items-center justify-between">
//                                     <div>
//                                         <h3 className="text-white font-bold text-sm">Choose Payment</h3>
//                                         <p className="text-blue-200 text-xs mt-0.5">
//                                             PKR {Number(selectedAmount || amount).toLocaleString()}
//                                         </p>
//                                     </div>
//                                     <button
//                                         onClick={() => setShowPayment(false)}
//                                         className="text-blue-300 hover:text-white text-xs"
//                                     >
//                                         ← Back
//                                     </button>
//                                 </div>

//                                 <div className="p-4 space-y-3">
//                                     {"/* PayPal */"}
//                                     <motion.button
//                                         whileHover={{ scale: 1.02, y: -2 }}
//                                         whileTap={{ scale: 0.98 }}
//                                         className="w-full bg-[#003087] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm"
//                                     >
//                                         <span className="text-[#009cde] font-black">Pay</span>
//                                         <span className="text-[#012169] font-black">Pal</span>
//                                         <span className="text-xs text-blue-200 ml-1">(Coming Soon)</span>
//                                     </motion.button>

//                                     {"/* Stripe */"}
//                                     <motion.button
//                                         whileHover={{ scale: 1.02, y: -2 }}
//                                         whileTap={{ scale: 0.98 }}
//                                         className="w-full bg-[#635bff] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm"
//                                     >
//                                         <span>💳 Pay with Card</span>
//                                         <span className="text-xs text-purple-200 ml-1">(Coming Soon)</span>
//                                     </motion.button>

//                                     {"/* Bank Transfer */"}
//                                     <motion.button
//                                         whileHover={{ scale: 1.02, y: -2 }}
//                                         whileTap={{ scale: 0.98 }}
//                                         onClick={() => window.location.href = '/local-bank-details'}
//                                         className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm border border-gray-200"
//                                     >
//                                         🏦 Bank Transfer
//                                     </motion.button>

//                                     <p className="text-center text-gray-400 text-xs">
//                                         100% secure & encrypted
//                                     </p>
//                                 </div>
//                             </>
//                         )}
//                     </motion.div>
//                 )}
//             </AnimatePresence>

//             {/* Toggle Button */}
//             <motion.button
//                 whileHover={{ scale: 1.1 }}
//                 whileTap={{ scale: 0.9 }}
//                 onClick={() => { setOpen(!open); setShowPayment(false); }}
//                 animate={{ boxShadow: open ? '0 0 0 0px rgba(220,38,38,0)' : ['0 0 0 0px rgba(220,38,38,0.4)', '0 0 0 12px rgba(220,38,38,0)', '0 0 0 0px rgba(220,38,38,0)'] }}
//                 transition={{ repeat: open ? 0 : Infinity, duration: 2 }}
//                 className="bg-red-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-red-600/40 text-2xl"
//             >
//                 {open ? '✕' : '❤️'}
//             </motion.button>
//         </div>
//     );
// };

// const Hero = () => {
//     const [current, setCurrent] = useState(0);
//     const [sunPosition, setSunPosition] = useState({ x: 0, y: 0 });
//     const heroRef = useRef(null);
//     const originalSunX = 80;  // right-20 = 5rem = 80px from right
//     const originalSunY = 32;   // top-8 = 2rem = 32px

//     useEffect(() => {
//         const timer = setInterval(() => {
//             setCurrent(prev => (prev + 1) % slides.length);
//         }, 5000);
//         return () => clearInterval(timer);
//     }, []);

//     // Magnetic effect: sun follows mouse within a radius
//     useEffect(() => {
//         const handleMouseMove = (e) => {
//             if (!heroRef.current) return;
//             const rect = heroRef.current.getBoundingClientRect();
//             // Calculate mouse position relative to hero container
//             const mouseX = e.clientX - rect.left;
//             const mouseY = e.clientY - rect.top;
//             // Sun's original absolute position within hero (top-right)
//             const sunAbsX = rect.width - originalSunX;   // distance from left
//             const sunAbsY = originalSunY;
//             // Constrain movement radius (max 40px in each direction)
//             const maxOffset = 35;
//             let offsetX = (mouseX - sunAbsX) * 0.2; // 0.2 = gentle follow
//             let offsetY = (mouseY - sunAbsY) * 0.2;
//             offsetX = Math.min(maxOffset, Math.max(-maxOffset, offsetX));
//             offsetY = Math.min(maxOffset, Math.max(-maxOffset, offsetY));
//             setSunPosition({ x: offsetX, y: offsetY });
//         };
//         const handleMouseLeave = () => {
//             setSunPosition({ x: 0, y: 0 });
//         };
//         const hero = heroRef.current;
//         if (hero) {
//             hero.addEventListener('mousemove', handleMouseMove);
//             hero.addEventListener('mouseleave', handleMouseLeave);
//         }
//         return () => {
//             if (hero) {
//                 hero.removeEventListener('mousemove', handleMouseMove);
//                 hero.removeEventListener('mouseleave', handleMouseLeave);
//             }
//         };
//     }, []);

//     return (
//         <div ref={heroRef} className="relative w-full h-[600px] overflow-hidden bg-gradient-to-b from-sky-100 via-green-50 to-green-200">
//             {/* Sky decoration */}
//             <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-sky-200 to-transparent" />

//             {/* Sun with magnetic effect */}
//             <motion.div
//                 animate={{ x: sunPosition.x, y: sunPosition.y }}
//                 transition={{ type: 'spring', stiffness: 150, damping: 15 }}
//                 className="absolute top-8 right-20 w-16 h-16 bg-yellow-300 rounded-full shadow-lg shadow-yellow-200"
//             />

//             {/* Natural Clouds - using Tailwind shapes, no emojis */}
//             {"/* Cloud 1 (large, slow) */"}
//             <motion.div
//                 animate={{ left: ['100%', '-30%'] }}
//                 transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
//                 className="absolute top-12 whitespace-nowrap"
//                 style={{ left: '100%' }}
//             >
//                 <div className="relative w-40 h-20 bg-white rounded-full opacity-60 shadow-md">
//                     <div className="absolute -top-6 left-6 w-16 h-16 bg-white rounded-full"></div>
//                     <div className="absolute -top-8 left-16 w-20 h-20 bg-white rounded-full"></div>
//                     <div className="absolute -top-4 right-4 w-14 h-14 bg-white rounded-full"></div>
//                 </div>
//             </motion.div>

//             {"/* Cloud 2 (medium, slower) */"}
//             <motion.div
//                 animate={{ left: ['100%', '-25%'] }}
//                 transition={{ duration: 55, repeat: Infinity, ease: 'linear', delay: 8 }}
//                 className="absolute top-28 whitespace-nowrap"
//                 style={{ left: '100%' }}
//             >
//                 <div className="relative w-48 h-24 bg-white rounded-full opacity-50 shadow-md">
//                     <div className="absolute -top-8 left-8 w-20 h-20 bg-white rounded-full"></div>
//                     <div className="absolute -top-10 left-20 w-24 h-24 bg-white rounded-full"></div>
//                     <div className="absolute -top-6 right-6 w-16 h-16 bg-white rounded-full"></div>
//                 </div>
//             </motion.div>

//             {"/* Cloud 3 (small, fastest but still subtle) */"}
//             <motion.div
//                 animate={{ left: ['100%', '-20%'] }}
//                 transition={{ duration: 38, repeat: Infinity, ease: 'linear', delay: 3 }}
//                 className="absolute top-36 whitespace-nowrap"
//                 style={{ left: '100%' }}
//             >
//                 <div className="relative w-32 h-16 bg-white rounded-full opacity-40 shadow-md">
//                     <div className="absolute -top-5 left-4 w-12 h-12 bg-white rounded-full"></div>
//                     <div className="absolute -top-7 left-12 w-16 h-16 bg-white rounded-full"></div>
//                 </div>
//             </motion.div>

//             {/* Ground */}
//             <div className="absolute bottom-0 left-0 right-0 h-24 bg-green-400 rounded-t-3xl" />
//             <div className="absolute bottom-16 left-0 right-0 h-8 bg-green-500 opacity-50" />

//             {/* Cow */}
//             <motion.div
//                 animate={{ y: [0, -3, 0] }}
//                 transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
//                 className="absolute bottom-16 left-12 z-10"
//                 style={{ width: '160px' }}
//             >
//                 <img
//                     src={`${STORAGE_URL}/beautiful-cow-picture.png`}
//                     alt="Cow"
//                     className="w-full h-auto object-contain"
//                 />
//             </motion.div>

//             {/* Grass patches */}
//             {[25, 40, 50, 60, 75].map((left, i) => (
//                 <motion.div
//                     key={i}
//                     animate={{ scaleY: [1, 1.05, 1] }}
//                     transition={{ repeat: Infinity, duration: 3 + i, ease: 'easeInOut' }}
//                     className="absolute bottom-20 text-2xl"
//                     style={{ left: `${left}%` }}
//                 >
//                     🌿
//                 </motion.div>
//             ))}

//             {/* Trees */}
//             <div className="absolute bottom-20 left-4 text-5xl">🌳</div>
//             <div className="absolute bottom-20 right-4 text-5xl">🌳</div>

//             {/* Floating Donation Widget */}
//             <FloatingDonateWidget />

//             {/* Text Content */}
//             <div className="absolute inset-0 flex flex-col justify-center items-center text-center z-20 pb-16">
//                 <AnimatePresence mode="wait">
//                     <motion.span
//                         key={current + 'tag'}
//                         initial={{ opacity: 0, y: -20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, y: -20 }}
//                         transition={{ duration: 0.5 }}
//                         className="bg-red-600 text-white text-xs font-bold px-4 py-1 rounded-full mb-4 uppercase tracking-widest"
//                     >
//                         {slides[current].tag}
//                     </motion.span>
//                 </AnimatePresence>

//                 <AnimatePresence mode="wait">
//                     <motion.h1
//                         key={current + 'title'}
//                         initial={{ opacity: 0, y: 30 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, y: -30 }}
//                         transition={{ duration: 0.6 }}
//                         className="text-5xl font-bold text-blue-950 mb-4 max-w-2xl leading-tight drop-shadow"
//                     >
//                         {slides[current].title}
//                     </motion.h1>
//                 </AnimatePresence>

//                 <AnimatePresence mode="wait">
//                     <motion.p
//                         key={current + 'sub'}
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, y: -20 }}
//                         transition={{ duration: 0.6, delay: 0.1 }}
//                         className="text-gray-700 text-lg mb-8 max-w-xl"
//                     >
//                         {slides[current].subtitle}
//                     </motion.p>
//                 </AnimatePresence>

//                 <AnimatePresence mode="wait">
//                     <motion.div
//                         key={current + 'btn'}
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0 }}
//                         transition={{ duration: 0.5, delay: 0.2 }}
//                     >
//                         <Link
//                             to={slides[current].link}
//                             className="bg-red-600 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-lg shadow-red-600/40 hover:bg-red-700 hover:scale-105 transition-all duration-300 inline-block"
//                         >
//                             {slides[current].buttonText} →
//                         </Link>
//                     </motion.div>
//                 </AnimatePresence>

//                 <div className="flex gap-3 mt-8">
//                     {slides.map((_, index) => (
//                         <button
//                             key={index}
//                             onClick={() => setCurrent(index)}
//                             className={`transition-all duration-300 rounded-full ${
//                                 index === current
//                                     ? 'bg-blue-950 w-8 h-3'
//                                     : 'bg-blue-950/30 w-3 h-3'
//                             }`}
//                         />
//                     ))}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Hero;


import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
// STORAGE_URL kept for your other imports, though not strictly needed for this asset-free banner
import { STORAGE_URL } from '../services/config';

// 1. Updated Evergreen Slides
const slides = [
    {
        title: 'Give the Gift of Health',
        subtitle: 'Your generous donations provide free healthcare and save the lives of millions across Pakistan.',
        link: '/donate',
        buttonText: 'Donate Now',
        tag: 'General Appeal',
    },
    {
        title: 'Fulfill Your Zakat & Sadaqah',
        subtitle: 'Purify your wealth. Help us sustain free medical camps and essential treatments for the underprivileged.',
        link: '/zakat',
        buttonText: 'Give Zakat Now',
        tag: 'Zakat Appeal',
    },
    {
        title: 'Cardiac Unit Appeal',
        subtitle: 'Help us install a state-of-the-art Cardiac Cath Lab to save thousands of heart patients.',
        link: '/cardiac-unit',
        buttonText: 'Support the Lab',
        tag: 'Urgent Appeal',
    },
];

const FloatingDonateWidget = () => {
    const [open, setOpen] = useState(false);
    const [showPayment, setShowPayment] = useState(false);
    const [amount, setAmount] = useState('');
    const [selectedAmount, setSelectedAmount] = useState(null);

    const quickAmounts = [500, 1000, 2500, 5000];

    const handleDonateNow = () => {
        if (!selectedAmount && !amount) return;
        setShowPayment(true);
    };

    return (
        <div className="absolute bottom-6 right-6 z-30">
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                        className="absolute bottom-16 right-0 w-72 bg-white rounded-2xl shadow-2xl overflow-hidden"
                        style={{ boxShadow: '0 25px 60px rgba(0,0,0,0.25)' }}
                    >
                        {!showPayment ? (
                            <>
                                {/* Header */}
                                <div className="bg-blue-950 px-5 py-4">
                                    <h3 className="text-white font-bold text-sm">❤️ Quick Donate</h3>
                                    <p className="text-blue-200 text-xs mt-0.5">Support Sahara For Life Trust</p>
                                </div>

                                <div className="p-4">
                                    <div className="text-xs text-gray-500 mb-2">Quick amounts</div>
                                    <div className="grid grid-cols-4 gap-2 mb-3">
                                        {quickAmounts.map(amt => (
                                            <motion.button
                                                key={amt}
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => { setSelectedAmount(amt); setAmount(''); }}
                                                className={`py-1.5 rounded-lg text-xs font-bold border-2 transition-all ${
                                                    selectedAmount === amt
                                                        ? 'bg-blue-950 text-white border-blue-950'
                                                        : 'bg-white text-gray-700 border-gray-200 hover:border-blue-950'
                                                }`}
                                            >
                                                {amt >= 1000 ? `${amt/1000}K` : amt}
                                            </motion.button>
                                        ))}
                                    </div>

                                    <div className="text-xs text-gray-500 mb-2">Custom amount</div>
                                    <input
                                        type="number"
                                        placeholder="Amount (PKR)"
                                        value={amount}
                                        onChange={e => { setAmount(e.target.value); setSelectedAmount(null); }}
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-950 mb-3"
                                    />

                                    {/* Total */}
                                    {(selectedAmount || amount) && (
                                        <div className="bg-blue-50 rounded-xl px-3 py-2 flex justify-between items-center mb-3">
                                            <span className="text-blue-950 text-xs font-medium">Total:</span>
                                            <span className="text-blue-950 text-sm font-bold">
                                                PKR {Number(selectedAmount || amount).toLocaleString()}
                                            </span>
                                        </div>
                                    )}

                                    {/* Donate Now Button */}
                                    <motion.button
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.97 }}
                                        onClick={handleDonateNow}
                                        className="w-full bg-red-600 text-white py-2.5 rounded-xl text-sm font-bold hover:bg-red-700 transition-colors"
                                    >
                                        Donate Now →
                                    </motion.button>
                                </div>
                            </>
                        ) : (
                            <>
                                {/* Payment Method Selection */}
                                <div className="bg-blue-950 px-5 py-4 flex items-center justify-between">
                                    <div>
                                        <h3 className="text-white font-bold text-sm">Choose Payment</h3>
                                        <p className="text-blue-200 text-xs mt-0.5">
                                            PKR {Number(selectedAmount || amount).toLocaleString()}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => setShowPayment(false)}
                                        className="text-blue-300 hover:text-white text-xs"
                                    >
                                        ← Back
                                    </button>
                                </div>

                                <div className="p-4 space-y-3">
                                    {/* PayPal */}
                                    <motion.button
                                        whileHover={{ scale: 1.02, y: -2 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full bg-[#003087] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm"
                                    >
                                        <span className="text-[#009cde] font-black">Pay</span>
                                        <span className="text-[#012169] font-black">Pal</span>
                                        <span className="text-xs text-blue-200 ml-1">(Coming Soon)</span>
                                    </motion.button>

                                    {/* Stripe */}
                                    <motion.button
                                        whileHover={{ scale: 1.02, y: -2 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full bg-[#635bff] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm"
                                    >
                                        <span>💳 Pay with Card</span>
                                        <span className="text-xs text-purple-200 ml-1">(Coming Soon)</span>
                                    </motion.button>

                                    {/* Bank Transfer */}
                                    <motion.button
                                        whileHover={{ scale: 1.02, y: -2 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => window.location.href = '/local-bank-details'}
                                        className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm border border-gray-200"
                                    >
                                        🏦 Bank Transfer
                                    </motion.button>

                                    <p className="text-center text-gray-400 text-xs">
                                        100% secure & encrypted
                                    </p>
                                </div>
                            </>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => { setOpen(!open); setShowPayment(false); }}
                animate={{ boxShadow: open ? '0 0 0 0px rgba(220,38,38,0)' : ['0 0 0 0px rgba(220,38,38,0.4)', '0 0 0 12px rgba(220,38,38,0)', '0 0 0 0px rgba(220,38,38,0)'] }}
                transition={{ repeat: open ? 0 : Infinity, duration: 2 }}
                className="bg-red-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-red-600/40 text-2xl"
            >
                {open ? '✕' : '❤️'}
            </motion.button>
        </div>
    );
};

const Hero = () => {
    const [current, setCurrent] = useState(0);
    const [sunPosition, setSunPosition] = useState({ x: 0, y: 0 });
    const heroRef = useRef(null);
    const originalSunX = 80;  
    const originalSunY = 32;   

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent(prev => (prev + 1) % slides.length);
        }, 6000); // Slightly longer reading time for the new subtitles
        return () => clearInterval(timer);
    }, []);

    // Magnetic sun effect
    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!heroRef.current) return;
            const rect = heroRef.current.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            const sunAbsX = rect.width - originalSunX;   
            const sunAbsY = originalSunY;
            const maxOffset = 35;
            let offsetX = (mouseX - sunAbsX) * 0.2; 
            let offsetY = (mouseY - sunAbsY) * 0.2;
            offsetX = Math.min(maxOffset, Math.max(-maxOffset, offsetX));
            offsetY = Math.min(maxOffset, Math.max(-maxOffset, offsetY));
            setSunPosition({ x: offsetX, y: offsetY });
        };
        const handleMouseLeave = () => {
            setSunPosition({ x: 0, y: 0 });
        };
        const hero = heroRef.current;
        if (hero) {
            hero.addEventListener('mousemove', handleMouseMove);
            hero.addEventListener('mouseleave', handleMouseLeave);
        }
        return () => {
            if (hero) {
                hero.removeEventListener('mousemove', handleMouseMove);
                hero.removeEventListener('mouseleave', handleMouseLeave);
            }
        };
    }, []);

    return (
        // Changed gradient to soft, clinical/hopeful blues and teals
        // Replace your current hero container and clouds with this:
        
        <div ref={heroRef} className="relative w-full h-[600px] overflow-hidden bg-gradient-to-b from-sky-400 via-sky-200 to-blue-50">
            
            {/* Sky decoration for extra depth at the top */}
            <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-blue-500/20 to-transparent" />

            {/* Magnetic Sun */}
            <motion.div
                animate={{ x: sunPosition.x, y: sunPosition.y }}
                transition={{ type: 'spring', stiffness: 150, damping: 15 }}
                className="absolute top-8 right-20 w-16 h-16 bg-yellow-300 rounded-full shadow-[0_0_40px_rgba(253,224,71,0.6)]"
            />

            {/* Clouds (Increased opacity so they stand out against the blue) */}
            <motion.div
                animate={{ left: ['100%', '-30%'] }}
                transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
                className="absolute top-12 whitespace-nowrap opacity-90"
                style={{ left: '100%' }}
            >
                <div className="relative w-40 h-20 bg-white rounded-full shadow-sm">
                    <div className="absolute -top-6 left-6 w-16 h-16 bg-white rounded-full"></div>
                    <div className="absolute -top-8 left-16 w-20 h-20 bg-white rounded-full"></div>
                    <div className="absolute -top-4 right-4 w-14 h-14 bg-white rounded-full"></div>
                </div>
            </motion.div>

            <motion.div
                animate={{ left: ['100%', '-25%'] }}
                transition={{ duration: 55, repeat: Infinity, ease: 'linear', delay: 8 }}
                className="absolute top-28 whitespace-nowrap opacity-75"
                style={{ left: '100%' }}
            >
                <div className="relative w-48 h-24 bg-white rounded-full shadow-sm">
                    <div className="absolute -top-8 left-8 w-20 h-20 bg-white rounded-full"></div>
                    <div className="absolute -top-10 left-20 w-24 h-24 bg-white rounded-full"></div>
                    <div className="absolute -top-6 right-6 w-16 h-16 bg-white rounded-full"></div>
                </div>
            </motion.div>

            <motion.div
                animate={{ left: ['100%', '-20%'] }}
                transition={{ duration: 38, repeat: Infinity, ease: 'linear', delay: 3 }}
                className="absolute top-36 whitespace-nowrap opacity-60"
                style={{ left: '100%' }}
            >
                <div className="relative w-32 h-16 bg-white rounded-full shadow-sm">
                    <div className="absolute -top-5 left-4 w-12 h-12 bg-white rounded-full"></div>
                    <div className="absolute -top-7 left-12 w-16 h-16 bg-white rounded-full"></div>
                </div>
            </motion.div>
            {/* NEW: Abstract Floating Orbs (Replaces Cow/Grass) */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        animate={{
                            y: ['100%', '-50%'],
                            x: [0, Math.sin(i) * 60, 0],
                            opacity: [0, 0.4, 0],
                            scale: [0.8, 1.2, 0.8]
                        }}
                        transition={{
                            duration: 12 + i * 2,
                            repeat: Infinity,
                            ease: 'linear',
                            delay: i * 2.5
                        }}
                        className={`absolute w-32 h-32 rounded-full mix-blend-multiply filter blur-2xl ${
                            i % 2 === 0 ? 'bg-blue-300' : 'bg-indigo-300'
                        }`}
                        style={{
                            left: `${15 + i * 15}%`,
                            bottom: '-20%',
                        }}
                    />
                ))}
            </div>

            {/* Bottom Anchor Wave */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white/60 to-transparent" />

            <FloatingDonateWidget />

            {/* Text Content */}
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center z-20 pb-8 px-4">
                <AnimatePresence mode="wait">
                    <motion.span
                        key={current + 'tag'}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5 }}
                        className="bg-red-600 text-white text-xs font-bold px-4 py-1 rounded-full mb-4 uppercase tracking-widest shadow-md shadow-red-600/20"
                    >
                        {slides[current].tag}
                    </motion.span>
                </AnimatePresence>

                <AnimatePresence mode="wait">
                    <motion.h1
                        key={current + 'title'}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        transition={{ duration: 0.6 }}
                        className="text-5xl md:text-6xl font-extrabold text-blue-950 mb-4 max-w-3xl leading-tight tracking-tight drop-shadow-sm"
                    >
                        {slides[current].title}
                    </motion.h1>
                </AnimatePresence>

                <AnimatePresence mode="wait">
                    <motion.p
                        key={current + 'sub'}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-gray-700 text-lg md:text-xl mb-8 max-w-2xl font-medium"
                    >
                        {slides[current].subtitle}
                    </motion.p>
                </AnimatePresence>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={current + 'btn'}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <Link
                            to={slides[current].link}
                            className="bg-red-600 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-xl shadow-red-600/30 hover:bg-red-700 hover:-translate-y-1 transition-all duration-300 inline-block"
                        >
                            {slides[current].buttonText} →
                        </Link>
                    </motion.div>
                </AnimatePresence>

                {/* Slider Dots */}
                <div className="flex gap-3 mt-12">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrent(index)}
                            aria-label={`Go to slide ${index + 1}`}
                            className={`transition-all duration-300 rounded-full ${
                                index === current
                                    ? 'bg-blue-950 w-8 h-3 shadow-md'
                                    : 'bg-blue-950/20 hover:bg-blue-950/40 w-3 h-3'
                            }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Hero;