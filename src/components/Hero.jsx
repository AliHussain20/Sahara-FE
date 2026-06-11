// // // import React, { useState, useEffect, useRef } from 'react';
// // // import { motion, AnimatePresence } from 'framer-motion';
// // // import { Link } from 'react-router-dom';
// // // import { STORAGE_URL } from '../services/config';

// // // const slides = [
// // //     {
// // //         title: 'Donate Qurbani 2026',
// // //         subtitle: 'Your sacrifice will feed hundreds of underprivileged families across Pakistan.',
// // //         link: '/donate-qurbani',
// // //         buttonText: 'Donate Qurbani Now',
// // //         tag: 'Eid Ul Adha Appeal',
// // //     },
// // //     {
// // //         title: 'Give Your Zakat',
// // //         subtitle: 'Fulfill your religious duty and help us provide free healthcare to millions of patients.',
// // //         link: '/zakat',
// // //         buttonText: 'Give Zakat Now',
// // //         tag: 'Zakat Appeal',
// // //     },
// // //     {
// // //         title: 'Cardiac Unit Appeal',
// // //         subtitle: 'Help us install a state of the art Cardiac Cath Lab to save thousands of heart patients.',
// // //         link: '/cardiac-unit',
// // //         buttonText: 'Donate Now',
// // //         tag: 'Urgent Appeal',
// // //     },
// // // ];

// // // const FloatingDonateWidget = () => {
// // //     const [open, setOpen] = useState(false);
// // //     const [showPayment, setShowPayment] = useState(false);
// // //     const [amount, setAmount] = useState('');
// // //     const [selectedAmount, setSelectedAmount] = useState(null);

// // //     const quickAmounts = [500, 1000, 2500, 5000];

// // //     const handleDonateNow = () => {
// // //         if (!selectedAmount && !amount) return;
// // //         setShowPayment(true);
// // //     };

// // //     return (
// // //         <div className="absolute bottom-6 right-6 z-30">
// // //             <AnimatePresence>
// // //                 {open && (
// // //                     <motion.div
// // //                         initial={{ opacity: 0, y: 20, scale: 0.9 }}
// // //                         animate={{ opacity: 1, y: 0, scale: 1 }}
// // //                         exit={{ opacity: 0, y: 20, scale: 0.9 }}
// // //                         transition={{ type: 'spring', stiffness: 300 }}
// // //                         className="absolute bottom-16 right-0 w-72 bg-white rounded-2xl shadow-2xl overflow-hidden"
// // //                         style={{ boxShadow: '0 25px 60px rgba(0,0,0,0.25)' }}
// // //                     >
// // //                         {!showPayment ? (
// // //                             <>
// // //                                 {/* Header */}
// // //                                 <div className="bg-blue-950 px-5 py-4">
// // //                                     <h3 className="text-white font-bold text-sm">❤️ Quick Donate</h3>
// // //                                     <p className="text-blue-200 text-xs mt-0.5">Support Sahara For Life Trust</p>
// // //                                 </div>

// // //                                 <div className="p-4">
// // //                                     {" Quick amounts "}
// // //                                     <div className="grid grid-cols-4 gap-2 mb-3">
// // //                                         {quickAmounts.map(amt => (
// // //                                             <motion.button
// // //                                                 key={amt}
// // //                                                 whileHover={{ scale: 1.05 }}
// // //                                                 whileTap={{ scale: 0.95 }}
// // //                                                 onClick={() => { setSelectedAmount(amt); setAmount(''); }}
// // //                                                 className={`py-1.5 rounded-lg text-xs font-bold border-2 transition-all ${
// // //                                                     selectedAmount === amt
// // //                                                         ? 'bg-blue-950 text-white border-blue-950'
// // //                                                         : 'bg-white text-gray-700 border-gray-200 hover:border-blue-950'
// // //                                                 }`}
// // //                                             >
// // //                                                 {amt >= 1000 ? `${amt/1000}K` : amt}
// // //                                             </motion.button>
// // //                                         ))}
// // //                                     </div>

// // //                                     {" Custom amount "}
// // //                                     <input
// // //                                         type="number"
// // //                                         placeholder="Custom amount (PKR)"
// // //                                         value={amount}
// // //                                         onChange={e => { setAmount(e.target.value); setSelectedAmount(null); }}
// // //                                         className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-950 mb-3"
// // //                                     />

// // //                                     {/* Total */}
// // //                                     {(selectedAmount || amount) && (
// // //                                         <div className="bg-blue-50 rounded-xl px-3 py-2 flex justify-between items-center mb-3">
// // //                                             <span className="text-blue-950 text-xs font-medium">Total:</span>
// // //                                             <span className="text-blue-950 text-sm font-bold">
// // //                                                 PKR {Number(selectedAmount || amount).toLocaleString()}
// // //                                             </span>
// // //                                         </div>
// // //                                     )}

// // //                                     {/* Donate Now Button */}
// // //                                     <motion.button
// // //                                         whileHover={{ scale: 1.03 }}
// // //                                         whileTap={{ scale: 0.97 }}
// // //                                         onClick={handleDonateNow}
// // //                                         className="w-full bg-red-600 text-white py-2.5 rounded-xl text-sm font-bold hover:bg-red-700 transition-colors"
// // //                                     >
// // //                                         Donate Now →
// // //                                     </motion.button>
// // //                                 </div>
// // //                             </>
// // //                         ) : (
// // //                             <>
// // //                                 {/* Payment Method Selection */}
// // //                                 <div className="bg-blue-950 px-5 py-4 flex items-center justify-between">
// // //                                     <div>
// // //                                         <h3 className="text-white font-bold text-sm">Choose Payment</h3>
// // //                                         <p className="text-blue-200 text-xs mt-0.5">
// // //                                             PKR {Number(selectedAmount || amount).toLocaleString()}
// // //                                         </p>
// // //                                     </div>
// // //                                     <button
// // //                                         onClick={() => setShowPayment(false)}
// // //                                         className="text-blue-300 hover:text-white text-xs"
// // //                                     >
// // //                                         ← Back
// // //                                     </button>
// // //                                 </div>

// // //                                 <div className="p-4 space-y-3">
// // //                                     {"/* PayPal */"}
// // //                                     <motion.button
// // //                                         whileHover={{ scale: 1.02, y: -2 }}
// // //                                         whileTap={{ scale: 0.98 }}
// // //                                         className="w-full bg-[#003087] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm"
// // //                                     >
// // //                                         <span className="text-[#009cde] font-black">Pay</span>
// // //                                         <span className="text-[#012169] font-black">Pal</span>
// // //                                         <span className="text-xs text-blue-200 ml-1">(Coming Soon)</span>
// // //                                     </motion.button>

// // //                                     {"/* Stripe */"}
// // //                                     <motion.button
// // //                                         whileHover={{ scale: 1.02, y: -2 }}
// // //                                         whileTap={{ scale: 0.98 }}
// // //                                         className="w-full bg-[#635bff] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm"
// // //                                     >
// // //                                         <span>💳 Pay with Card</span>
// // //                                         <span className="text-xs text-purple-200 ml-1">(Coming Soon)</span>
// // //                                     </motion.button>

// // //                                     {"/* Bank Transfer */"}
// // //                                     <motion.button
// // //                                         whileHover={{ scale: 1.02, y: -2 }}
// // //                                         whileTap={{ scale: 0.98 }}
// // //                                         onClick={() => window.location.href = '/local-bank-details'}
// // //                                         className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm border border-gray-200"
// // //                                     >
// // //                                         🏦 Bank Transfer
// // //                                     </motion.button>

// // //                                     <p className="text-center text-gray-400 text-xs">
// // //                                         100% secure & encrypted
// // //                                     </p>
// // //                                 </div>
// // //                             </>
// // //                         )}
// // //                     </motion.div>
// // //                 )}
// // //             </AnimatePresence>

// // //             {/* Toggle Button */}
// // //             <motion.button
// // //                 whileHover={{ scale: 1.1 }}
// // //                 whileTap={{ scale: 0.9 }}
// // //                 onClick={() => { setOpen(!open); setShowPayment(false); }}
// // //                 animate={{ boxShadow: open ? '0 0 0 0px rgba(220,38,38,0)' : ['0 0 0 0px rgba(220,38,38,0.4)', '0 0 0 12px rgba(220,38,38,0)', '0 0 0 0px rgba(220,38,38,0)'] }}
// // //                 transition={{ repeat: open ? 0 : Infinity, duration: 2 }}
// // //                 className="bg-red-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-red-600/40 text-2xl"
// // //             >
// // //                 {open ? '✕' : '❤️'}
// // //             </motion.button>
// // //         </div>
// // //     );
// // // };

// // // const Hero = () => {
// // //     const [current, setCurrent] = useState(0);
// // //     const [sunPosition, setSunPosition] = useState({ x: 0, y: 0 });
// // //     const heroRef = useRef(null);
// // //     const originalSunX = 80;  // right-20 = 5rem = 80px from right
// // //     const originalSunY = 32;   // top-8 = 2rem = 32px

// // //     useEffect(() => {
// // //         const timer = setInterval(() => {
// // //             setCurrent(prev => (prev + 1) % slides.length);
// // //         }, 5000);
// // //         return () => clearInterval(timer);
// // //     }, []);

// // //     // Magnetic effect: sun follows mouse within a radius
// // //     useEffect(() => {
// // //         const handleMouseMove = (e) => {
// // //             if (!heroRef.current) return;
// // //             const rect = heroRef.current.getBoundingClientRect();
// // //             // Calculate mouse position relative to hero container
// // //             const mouseX = e.clientX - rect.left;
// // //             const mouseY = e.clientY - rect.top;
// // //             // Sun's original absolute position within hero (top-right)
// // //             const sunAbsX = rect.width - originalSunX;   // distance from left
// // //             const sunAbsY = originalSunY;
// // //             // Constrain movement radius (max 40px in each direction)
// // //             const maxOffset = 35;
// // //             let offsetX = (mouseX - sunAbsX) * 0.2; // 0.2 = gentle follow
// // //             let offsetY = (mouseY - sunAbsY) * 0.2;
// // //             offsetX = Math.min(maxOffset, Math.max(-maxOffset, offsetX));
// // //             offsetY = Math.min(maxOffset, Math.max(-maxOffset, offsetY));
// // //             setSunPosition({ x: offsetX, y: offsetY });
// // //         };
// // //         const handleMouseLeave = () => {
// // //             setSunPosition({ x: 0, y: 0 });
// // //         };
// // //         const hero = heroRef.current;
// // //         if (hero) {
// // //             hero.addEventListener('mousemove', handleMouseMove);
// // //             hero.addEventListener('mouseleave', handleMouseLeave);
// // //         }
// // //         return () => {
// // //             if (hero) {
// // //                 hero.removeEventListener('mousemove', handleMouseMove);
// // //                 hero.removeEventListener('mouseleave', handleMouseLeave);
// // //             }
// // //         };
// // //     }, []);

// // //     return (
// // //         <div ref={heroRef} className="relative w-full h-[600px] overflow-hidden bg-gradient-to-b from-sky-100 via-green-50 to-green-200">
// // //             {/* Sky decoration */}
// // //             <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-sky-200 to-transparent" />

// // //             {/* Sun with magnetic effect */}
// // //             <motion.div
// // //                 animate={{ x: sunPosition.x, y: sunPosition.y }}
// // //                 transition={{ type: 'spring', stiffness: 150, damping: 15 }}
// // //                 className="absolute top-8 right-20 w-16 h-16 bg-yellow-300 rounded-full shadow-lg shadow-yellow-200"
// // //             />

// // //             {/* Natural Clouds - using Tailwind shapes, no emojis */}
// // //             {"/* Cloud 1 (large, slow) */"}
// // //             <motion.div
// // //                 animate={{ left: ['100%', '-30%'] }}
// // //                 transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
// // //                 className="absolute top-12 whitespace-nowrap"
// // //                 style={{ left: '100%' }}
// // //             >
// // //                 <div className="relative w-40 h-20 bg-white rounded-full opacity-60 shadow-md">
// // //                     <div className="absolute -top-6 left-6 w-16 h-16 bg-white rounded-full"></div>
// // //                     <div className="absolute -top-8 left-16 w-20 h-20 bg-white rounded-full"></div>
// // //                     <div className="absolute -top-4 right-4 w-14 h-14 bg-white rounded-full"></div>
// // //                 </div>
// // //             </motion.div>

// // //             {"/* Cloud 2 (medium, slower) */"}
// // //             <motion.div
// // //                 animate={{ left: ['100%', '-25%'] }}
// // //                 transition={{ duration: 55, repeat: Infinity, ease: 'linear', delay: 8 }}
// // //                 className="absolute top-28 whitespace-nowrap"
// // //                 style={{ left: '100%' }}
// // //             >
// // //                 <div className="relative w-48 h-24 bg-white rounded-full opacity-50 shadow-md">
// // //                     <div className="absolute -top-8 left-8 w-20 h-20 bg-white rounded-full"></div>
// // //                     <div className="absolute -top-10 left-20 w-24 h-24 bg-white rounded-full"></div>
// // //                     <div className="absolute -top-6 right-6 w-16 h-16 bg-white rounded-full"></div>
// // //                 </div>
// // //             </motion.div>

// // //             {"/* Cloud 3 (small, fastest but still subtle) */"}
// // //             <motion.div
// // //                 animate={{ left: ['100%', '-20%'] }}
// // //                 transition={{ duration: 38, repeat: Infinity, ease: 'linear', delay: 3 }}
// // //                 className="absolute top-36 whitespace-nowrap"
// // //                 style={{ left: '100%' }}
// // //             >
// // //                 <div className="relative w-32 h-16 bg-white rounded-full opacity-40 shadow-md">
// // //                     <div className="absolute -top-5 left-4 w-12 h-12 bg-white rounded-full"></div>
// // //                     <div className="absolute -top-7 left-12 w-16 h-16 bg-white rounded-full"></div>
// // //                 </div>
// // //             </motion.div>

// // //             {/* Ground */}
// // //             <div className="absolute bottom-0 left-0 right-0 h-24 bg-green-400 rounded-t-3xl" />
// // //             <div className="absolute bottom-16 left-0 right-0 h-8 bg-green-500 opacity-50" />

// // //             {/* Cow */}
// // //             <motion.div
// // //                 animate={{ y: [0, -3, 0] }}
// // //                 transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
// // //                 className="absolute bottom-16 left-12 z-10"
// // //                 style={{ width: '160px' }}
// // //             >
// // //                 <img
// // //                     src={`${STORAGE_URL}/beautiful-cow-picture.png`}
// // //                     alt="Cow"
// // //                     className="w-full h-auto object-contain"
// // //                 />
// // //             </motion.div>

// // //             {/* Grass patches */}
// // //             {[25, 40, 50, 60, 75].map((left, i) => (
// // //                 <motion.div
// // //                     key={i}
// // //                     animate={{ scaleY: [1, 1.05, 1] }}
// // //                     transition={{ repeat: Infinity, duration: 3 + i, ease: 'easeInOut' }}
// // //                     className="absolute bottom-20 text-2xl"
// // //                     style={{ left: `${left}%` }}
// // //                 >
// // //                     🌿
// // //                 </motion.div>
// // //             ))}

// // //             {/* Trees */}
// // //             <div className="absolute bottom-20 left-4 text-5xl">🌳</div>
// // //             <div className="absolute bottom-20 right-4 text-5xl">🌳</div>

// // //             {/* Floating Donation Widget */}
// // //             <FloatingDonateWidget />

// // //             {/* Text Content */}
// // //             <div className="absolute inset-0 flex flex-col justify-center items-center text-center z-20 pb-16">
// // //                 <AnimatePresence mode="wait">
// // //                     <motion.span
// // //                         key={current + 'tag'}
// // //                         initial={{ opacity: 0, y: -20 }}
// // //                         animate={{ opacity: 1, y: 0 }}
// // //                         exit={{ opacity: 0, y: -20 }}
// // //                         transition={{ duration: 0.5 }}
// // //                         className="bg-red-600 text-white text-xs font-bold px-4 py-1 rounded-full mb-4 uppercase tracking-widest"
// // //                     >
// // //                         {slides[current].tag}
// // //                     </motion.span>
// // //                 </AnimatePresence>

// // //                 <AnimatePresence mode="wait">
// // //                     <motion.h1
// // //                         key={current + 'title'}
// // //                         initial={{ opacity: 0, y: 30 }}
// // //                         animate={{ opacity: 1, y: 0 }}
// // //                         exit={{ opacity: 0, y: -30 }}
// // //                         transition={{ duration: 0.6 }}
// // //                         className="text-5xl font-bold text-blue-950 mb-4 max-w-2xl leading-tight drop-shadow"
// // //                     >
// // //                         {slides[current].title}
// // //                     </motion.h1>
// // //                 </AnimatePresence>

// // //                 <AnimatePresence mode="wait">
// // //                     <motion.p
// // //                         key={current + 'sub'}
// // //                         initial={{ opacity: 0, y: 20 }}
// // //                         animate={{ opacity: 1, y: 0 }}
// // //                         exit={{ opacity: 0, y: -20 }}
// // //                         transition={{ duration: 0.6, delay: 0.1 }}
// // //                         className="text-gray-700 text-lg mb-8 max-w-xl"
// // //                     >
// // //                         {slides[current].subtitle}
// // //                     </motion.p>
// // //                 </AnimatePresence>

// // //                 <AnimatePresence mode="wait">
// // //                     <motion.div
// // //                         key={current + 'btn'}
// // //                         initial={{ opacity: 0, y: 20 }}
// // //                         animate={{ opacity: 1, y: 0 }}
// // //                         exit={{ opacity: 0 }}
// // //                         transition={{ duration: 0.5, delay: 0.2 }}
// // //                     >
// // //                         <Link
// // //                             to={slides[current].link}
// // //                             className="bg-red-600 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-lg shadow-red-600/40 hover:bg-red-700 hover:scale-105 transition-all duration-300 inline-block"
// // //                         >
// // //                             {slides[current].buttonText} →
// // //                         </Link>
// // //                     </motion.div>
// // //                 </AnimatePresence>

// // //                 <div className="flex gap-3 mt-8">
// // //                     {slides.map((_, index) => (
// // //                         <button
// // //                             key={index}
// // //                             onClick={() => setCurrent(index)}
// // //                             className={`transition-all duration-300 rounded-full ${
// // //                                 index === current
// // //                                     ? 'bg-blue-950 w-8 h-3'
// // //                                     : 'bg-blue-950/30 w-3 h-3'
// // //                             }`}
// // //                         />
// // //                     ))}
// // //                 </div>
// // //             </div>
// // //         </div>
// // //     );
// // // };

// // // export default Hero;


// // import React, { useState, useEffect, useRef } from 'react';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import { Link } from 'react-router-dom';
// // // STORAGE_URL kept for your other imports, though not strictly needed for this asset-free banner
// // import { STORAGE_URL } from '../services/config';

// // // 1. Updated Evergreen Slides
// // const slides = [
// //     {
// //         title: 'Give the Gift of Health',
// //         subtitle: 'Your generous donations provide free healthcare and save the lives of millions across Pakistan.',
// //         link: '/donate',
// //         buttonText: 'Donate Now',
// //         tag: 'General Appeal',
// //     },
// //     {
// //         title: 'Fulfill Your Zakat & Sadaqah',
// //         subtitle: 'Purify your wealth. Help us sustain free medical camps and essential treatments for the underprivileged.',
// //         link: '/zakat',
// //         buttonText: 'Give Zakat Now',
// //         tag: 'Zakat Appeal',
// //     },
// //     {
// //         title: 'Cardiac Unit Appeal',
// //         subtitle: 'Help us install a state-of-the-art Cardiac Cath Lab to save thousands of heart patients.',
// //         link: '/cardiac-unit',
// //         buttonText: 'Support the Lab',
// //         tag: 'Urgent Appeal',
// //     },
// // ];

// // const FloatingDonateWidget = () => {
// //     const [open, setOpen] = useState(false);
// //     const [showPayment, setShowPayment] = useState(false);
// //     const [amount, setAmount] = useState('');
// //     const [selectedAmount, setSelectedAmount] = useState(null);

// //     const quickAmounts = [500, 1000, 2500, 5000];

// //     const handleDonateNow = () => {
// //         if (!selectedAmount && !amount) return;
// //         setShowPayment(true);
// //     };

// //     return (
// //         <div className="absolute bottom-6 right-6 z-30">
// //             <AnimatePresence>
// //                 {open && (
// //                     <motion.div
// //                         initial={{ opacity: 0, y: 20, scale: 0.9 }}
// //                         animate={{ opacity: 1, y: 0, scale: 1 }}
// //                         exit={{ opacity: 0, y: 20, scale: 0.9 }}
// //                         transition={{ type: 'spring', stiffness: 300 }}
// //                         className="absolute bottom-16 right-0 w-72 bg-white rounded-2xl shadow-2xl overflow-hidden"
// //                         style={{ boxShadow: '0 25px 60px rgba(0,0,0,0.25)' }}
// //                     >
// //                         {!showPayment ? (
// //                             <>
// //                                 {/* Header */}
// //                                 <div className="bg-blue-950 px-5 py-4">
// //                                     <h3 className="text-white font-bold text-sm">❤️ Quick Donate</h3>
// //                                     <p className="text-blue-200 text-xs mt-0.5">Support Sahara For Life Trust</p>
// //                                 </div>

// //                                 <div className="p-4">
// //                                     <div className="text-xs text-gray-500 mb-2">Quick amounts</div>
// //                                     <div className="grid grid-cols-4 gap-2 mb-3">
// //                                         {quickAmounts.map(amt => (
// //                                             <motion.button
// //                                                 key={amt}
// //                                                 whileHover={{ scale: 1.05 }}
// //                                                 whileTap={{ scale: 0.95 }}
// //                                                 onClick={() => { setSelectedAmount(amt); setAmount(''); }}
// //                                                 className={`py-1.5 rounded-lg text-xs font-bold border-2 transition-all ${
// //                                                     selectedAmount === amt
// //                                                         ? 'bg-blue-950 text-white border-blue-950'
// //                                                         : 'bg-white text-gray-700 border-gray-200 hover:border-blue-950'
// //                                                 }`}
// //                                             >
// //                                                 {amt >= 1000 ? `${amt/1000}K` : amt}
// //                                             </motion.button>
// //                                         ))}
// //                                     </div>

// //                                     <div className="text-xs text-gray-500 mb-2">Custom amount</div>
// //                                     <input
// //                                         type="number"
// //                                         placeholder="Amount (PKR)"
// //                                         value={amount}
// //                                         onChange={e => { setAmount(e.target.value); setSelectedAmount(null); }}
// //                                         className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-950 mb-3"
// //                                     />

// //                                     {/* Total */}
// //                                     {(selectedAmount || amount) && (
// //                                         <div className="bg-blue-50 rounded-xl px-3 py-2 flex justify-between items-center mb-3">
// //                                             <span className="text-blue-950 text-xs font-medium">Total:</span>
// //                                             <span className="text-blue-950 text-sm font-bold">
// //                                                 PKR {Number(selectedAmount || amount).toLocaleString()}
// //                                             </span>
// //                                         </div>
// //                                     )}

// //                                     {/* Donate Now Button */}
// //                                     <motion.button
// //                                         whileHover={{ scale: 1.03 }}
// //                                         whileTap={{ scale: 0.97 }}
// //                                         onClick={handleDonateNow}
// //                                         className="w-full bg-red-600 text-white py-2.5 rounded-xl text-sm font-bold hover:bg-red-700 transition-colors"
// //                                     >
// //                                         Donate Now →
// //                                     </motion.button>
// //                                 </div>
// //                             </>
// //                         ) : (
// //                             <>
// //                                 {/* Payment Method Selection */}
// //                                 <div className="bg-blue-950 px-5 py-4 flex items-center justify-between">
// //                                     <div>
// //                                         <h3 className="text-white font-bold text-sm">Choose Payment</h3>
// //                                         <p className="text-blue-200 text-xs mt-0.5">
// //                                             PKR {Number(selectedAmount || amount).toLocaleString()}
// //                                         </p>
// //                                     </div>
// //                                     <button
// //                                         onClick={() => setShowPayment(false)}
// //                                         className="text-blue-300 hover:text-white text-xs"
// //                                     >
// //                                         ← Back
// //                                     </button>
// //                                 </div>

// //                                 <div className="p-4 space-y-3">
// //                                     {/* PayPal */}
// //                                     <motion.button
// //                                         whileHover={{ scale: 1.02, y: -2 }}
// //                                         whileTap={{ scale: 0.98 }}
// //                                         className="w-full bg-[#003087] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm"
// //                                     >
// //                                         <span className="text-[#009cde] font-black">Pay</span>
// //                                         <span className="text-[#012169] font-black">Pal</span>
// //                                         <span className="text-xs text-blue-200 ml-1">(Coming Soon)</span>
// //                                     </motion.button>

// //                                     {/* Stripe */}
// //                                     <motion.button
// //                                         whileHover={{ scale: 1.02, y: -2 }}
// //                                         whileTap={{ scale: 0.98 }}
// //                                         className="w-full bg-[#635bff] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm"
// //                                     >
// //                                         <span>💳 Pay with Card</span>
// //                                         <span className="text-xs text-purple-200 ml-1">(Coming Soon)</span>
// //                                     </motion.button>

// //                                     {/* Bank Transfer */}
// //                                     <motion.button
// //                                         whileHover={{ scale: 1.02, y: -2 }}
// //                                         whileTap={{ scale: 0.98 }}
// //                                         onClick={() => window.location.href = '/local-bank-details'}
// //                                         className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-sm border border-gray-200"
// //                                     >
// //                                         🏦 Bank Transfer
// //                                     </motion.button>

// //                                     <p className="text-center text-gray-400 text-xs">
// //                                         100% secure & encrypted
// //                                     </p>
// //                                 </div>
// //                             </>
// //                         )}
// //                     </motion.div>
// //                 )}
// //             </AnimatePresence>

// //             {/* Toggle Button */}
// //             <motion.button
// //                 whileHover={{ scale: 1.1 }}
// //                 whileTap={{ scale: 0.9 }}
// //                 onClick={() => { setOpen(!open); setShowPayment(false); }}
// //                 animate={{ boxShadow: open ? '0 0 0 0px rgba(220,38,38,0)' : ['0 0 0 0px rgba(220,38,38,0.4)', '0 0 0 12px rgba(220,38,38,0)', '0 0 0 0px rgba(220,38,38,0)'] }}
// //                 transition={{ repeat: open ? 0 : Infinity, duration: 2 }}
// //                 className="bg-red-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-red-600/40 text-2xl"
// //             >
// //                 {open ? '✕' : '❤️'}
// //             </motion.button>
// //         </div>
// //     );
// // };

// // const Hero = () => {
// //     const [current, setCurrent] = useState(0);
// //     const [sunPosition, setSunPosition] = useState({ x: 0, y: 0 });
// //     const heroRef = useRef(null);
// //     const originalSunX = 80;  
// //     const originalSunY = 32;   

// //     useEffect(() => {
// //         const timer = setInterval(() => {
// //             setCurrent(prev => (prev + 1) % slides.length);
// //         }, 6000); // Slightly longer reading time for the new subtitles
// //         return () => clearInterval(timer);
// //     }, []);

// //     // Magnetic sun effect
// //     useEffect(() => {
// //         const handleMouseMove = (e) => {
// //             if (!heroRef.current) return;
// //             const rect = heroRef.current.getBoundingClientRect();
// //             const mouseX = e.clientX - rect.left;
// //             const mouseY = e.clientY - rect.top;
// //             const sunAbsX = rect.width - originalSunX;   
// //             const sunAbsY = originalSunY;
// //             const maxOffset = 35;
// //             let offsetX = (mouseX - sunAbsX) * 0.2; 
// //             let offsetY = (mouseY - sunAbsY) * 0.2;
// //             offsetX = Math.min(maxOffset, Math.max(-maxOffset, offsetX));
// //             offsetY = Math.min(maxOffset, Math.max(-maxOffset, offsetY));
// //             setSunPosition({ x: offsetX, y: offsetY });
// //         };
// //         const handleMouseLeave = () => {
// //             setSunPosition({ x: 0, y: 0 });
// //         };
// //         const hero = heroRef.current;
// //         if (hero) {
// //             hero.addEventListener('mousemove', handleMouseMove);
// //             hero.addEventListener('mouseleave', handleMouseLeave);
// //         }
// //         return () => {
// //             if (hero) {
// //                 hero.removeEventListener('mousemove', handleMouseMove);
// //                 hero.removeEventListener('mouseleave', handleMouseLeave);
// //             }
// //         };
// //     }, []);

// //     return (
// //         // Changed gradient to soft, clinical/hopeful blues and teals
// //         // Replace your current hero container and clouds with this:
        
// //         <div ref={heroRef} className="relative w-full h-[600px] overflow-hidden bg-gradient-to-b from-sky-400 via-sky-200 to-blue-50">
            
// //             {/* Sky decoration for extra depth at the top */}
// //             <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-blue-500/20 to-transparent" />

// //             {/* Magnetic Sun */}
// //             <motion.div
// //                 animate={{ x: sunPosition.x, y: sunPosition.y }}
// //                 transition={{ type: 'spring', stiffness: 150, damping: 15 }}
// //                 className="absolute top-8 right-20 w-16 h-16 bg-yellow-300 rounded-full shadow-[0_0_40px_rgba(253,224,71,0.6)]"
// //             />

// //             {/* Clouds (Increased opacity so they stand out against the blue) */}
// //             <motion.div
// //                 animate={{ left: ['100%', '-30%'] }}
// //                 transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
// //                 className="absolute top-12 whitespace-nowrap opacity-90"
// //                 style={{ left: '100%' }}
// //             >
// //                 <div className="relative w-40 h-20 bg-white rounded-full shadow-sm">
// //                     <div className="absolute -top-6 left-6 w-16 h-16 bg-white rounded-full"></div>
// //                     <div className="absolute -top-8 left-16 w-20 h-20 bg-white rounded-full"></div>
// //                     <div className="absolute -top-4 right-4 w-14 h-14 bg-white rounded-full"></div>
// //                 </div>
// //             </motion.div>

// //             <motion.div
// //                 animate={{ left: ['100%', '-25%'] }}
// //                 transition={{ duration: 55, repeat: Infinity, ease: 'linear', delay: 8 }}
// //                 className="absolute top-28 whitespace-nowrap opacity-75"
// //                 style={{ left: '100%' }}
// //             >
// //                 <div className="relative w-48 h-24 bg-white rounded-full shadow-sm">
// //                     <div className="absolute -top-8 left-8 w-20 h-20 bg-white rounded-full"></div>
// //                     <div className="absolute -top-10 left-20 w-24 h-24 bg-white rounded-full"></div>
// //                     <div className="absolute -top-6 right-6 w-16 h-16 bg-white rounded-full"></div>
// //                 </div>
// //             </motion.div>

// //             <motion.div
// //                 animate={{ left: ['100%', '-20%'] }}
// //                 transition={{ duration: 38, repeat: Infinity, ease: 'linear', delay: 3 }}
// //                 className="absolute top-36 whitespace-nowrap opacity-60"
// //                 style={{ left: '100%' }}
// //             >
// //                 <div className="relative w-32 h-16 bg-white rounded-full shadow-sm">
// //                     <div className="absolute -top-5 left-4 w-12 h-12 bg-white rounded-full"></div>
// //                     <div className="absolute -top-7 left-12 w-16 h-16 bg-white rounded-full"></div>
// //                 </div>
// //             </motion.div>
// //             {/* NEW: Abstract Floating Orbs (Replaces Cow/Grass) */}
// //             <div className="absolute inset-0 overflow-hidden pointer-events-none">
// //                 {[...Array(6)].map((_, i) => (
// //                     <motion.div
// //                         key={i}
// //                         animate={{
// //                             y: ['100%', '-50%'],
// //                             x: [0, Math.sin(i) * 60, 0],
// //                             opacity: [0, 0.4, 0],
// //                             scale: [0.8, 1.2, 0.8]
// //                         }}
// //                         transition={{
// //                             duration: 12 + i * 2,
// //                             repeat: Infinity,
// //                             ease: 'linear',
// //                             delay: i * 2.5
// //                         }}
// //                         className={`absolute w-32 h-32 rounded-full mix-blend-multiply filter blur-2xl ${
// //                             i % 2 === 0 ? 'bg-blue-300' : 'bg-indigo-300'
// //                         }`}
// //                         style={{
// //                             left: `${15 + i * 15}%`,
// //                             bottom: '-20%',
// //                         }}
// //                     />
// //                 ))}
// //             </div>

// //             {/* Bottom Anchor Wave */}
// //             <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white/60 to-transparent" />

// //             <FloatingDonateWidget />

// //             {/* Text Content */}
// //             <div className="absolute inset-0 flex flex-col justify-center items-center text-center z-20 pb-8 px-4">
// //                 <AnimatePresence mode="wait">
// //                     <motion.span
// //                         key={current + 'tag'}
// //                         initial={{ opacity: 0, y: -20 }}
// //                         animate={{ opacity: 1, y: 0 }}
// //                         exit={{ opacity: 0, y: -20 }}
// //                         transition={{ duration: 0.5 }}
// //                         className="bg-red-600 text-white text-xs font-bold px-4 py-1 rounded-full mb-4 uppercase tracking-widest shadow-md shadow-red-600/20"
// //                     >
// //                         {slides[current].tag}
// //                     </motion.span>
// //                 </AnimatePresence>

// //                 <AnimatePresence mode="wait">
// //                     <motion.h1
// //                         key={current + 'title'}
// //                         initial={{ opacity: 0, y: 30 }}
// //                         animate={{ opacity: 1, y: 0 }}
// //                         exit={{ opacity: 0, y: -30 }}
// //                         transition={{ duration: 0.6 }}
// //                         className="text-5xl md:text-6xl font-extrabold text-blue-950 mb-4 max-w-3xl leading-tight tracking-tight drop-shadow-sm"
// //                     >
// //                         {slides[current].title}
// //                     </motion.h1>
// //                 </AnimatePresence>

// //                 <AnimatePresence mode="wait">
// //                     <motion.p
// //                         key={current + 'sub'}
// //                         initial={{ opacity: 0, y: 20 }}
// //                         animate={{ opacity: 1, y: 0 }}
// //                         exit={{ opacity: 0, y: -20 }}
// //                         transition={{ duration: 0.6, delay: 0.1 }}
// //                         className="text-gray-700 text-lg md:text-xl mb-8 max-w-2xl font-medium"
// //                     >
// //                         {slides[current].subtitle}
// //                     </motion.p>
// //                 </AnimatePresence>

// //                 <AnimatePresence mode="wait">
// //                     <motion.div
// //                         key={current + 'btn'}
// //                         initial={{ opacity: 0, y: 20 }}
// //                         animate={{ opacity: 1, y: 0 }}
// //                         exit={{ opacity: 0 }}
// //                         transition={{ duration: 0.5, delay: 0.2 }}
// //                     >
// //                         <Link
// //                             to={slides[current].link}
// //                             className="bg-red-600 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-xl shadow-red-600/30 hover:bg-red-700 hover:-translate-y-1 transition-all duration-300 inline-block"
// //                         >
// //                             {slides[current].buttonText} →
// //                         </Link>
// //                     </motion.div>
// //                 </AnimatePresence>

// //                 {/* Slider Dots */}
// //                 <div className="flex gap-3 mt-12">
// //                     {slides.map((_, index) => (
// //                         <button
// //                             key={index}
// //                             onClick={() => setCurrent(index)}
// //                             aria-label={`Go to slide ${index + 1}`}
// //                             className={`transition-all duration-300 rounded-full ${
// //                                 index === current
// //                                     ? 'bg-blue-950 w-8 h-3 shadow-md'
// //                                     : 'bg-blue-950/20 hover:bg-blue-950/40 w-3 h-3'
// //                             }`}
// //                         />
// //                     ))}
// //                 </div>
// //             </div>
// //         </div>
// //     );
// // };

// // export default Hero;




// import React, { useState, useEffect, useRef } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Link } from 'react-router-dom';
// // STORAGE_URL kept for your other imports, though not strictly needed for this asset-free banner
// import { STORAGE_URL } from '../services/config';

// // 1. Updated Evergreen Slides
// const slides = [
//     {
//         title: 'Give the Gift of Health',
//         subtitle: 'Your generous donations provide free healthcare and save the lives of millions across Pakistan.',
//         link: '/donate',
//         buttonText: 'Donate Now',
//         tag: 'General Appeal',
//     },
//     {
//         title: 'Fulfill Your Zakat & Sadaqah',
//         subtitle: 'Purify your wealth. Help us sustain free medical camps and essential treatments for the underprivileged.',
//         link: '/zakat',
//         buttonText: 'Give Zakat Now',
//         tag: 'Zakat Appeal',
//     },
//     {
//         title: 'Cardiac Unit Appeal',
//         subtitle: 'Help us install a state-of-the-art Cardiac Cath Lab to save thousands of heart patients.',
//         link: '/cardiac-unit',
//         buttonText: 'Support the Lab',
//         tag: 'Urgent Appeal',
//     },
// ];

// const FloatingDonateBar = () => {
//     const [donationType, setDonationType] = useState('general');
//     const [amount, setAmount] = useState('');
//     const [selectedAmount, setSelectedAmount] = useState(null);
//     const [showPayment, setShowPayment] = useState(false);

//     const quickAmounts = [500, 1000, 2500, 5000];

//     const handleDonateNow = () => {
//         if (!selectedAmount && !amount) return;
//         setShowPayment(true);
//     };

//     return (
//         <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-5xl px-4 pointer-events-none">
//             <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-gray-100 p-3 flex flex-wrap lg:flex-nowrap items-center gap-3 w-full pointer-events-auto">
                
//                 <AnimatePresence mode="wait">
//                     {!showPayment ? (
//                         <motion.div 
//                             key="input-stage"
//                             initial={{ opacity: 0, y: 10 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             exit={{ opacity: 0, y: -10 }}
//                             className="flex flex-wrap md:flex-nowrap items-center gap-3 w-full font-sans text-left"
//                         >
//                             {/* Dropdown Menu for Donation Purpose */}
//                             <div className="flex flex-col min-w-[160px] w-full md:w-auto">
//                                 <label className="text-[10px] font-bold text-blue-950 uppercase tracking-wider mb-1 ml-1">Purpose</label>
//                                 <select
//                                     value={donationType}
//                                     onChange={(e) => setDonationType(e.target.value)}
//                                     className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold text-gray-700 outline-none focus:border-blue-950 transition-colors cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%231d2746%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:10px_auto] bg-[right_12px_center] bg-no-repeat pr-8"
//                                 >
//                                     <option value="general">General Donation</option>
//                                     <option value="zakat">Zakat Account</option>
//                                     <option value="sadqa">Sadaqah Account</option>
//                                     <option value="healthcare">Healthcare Camp</option>
//                                 </select>
//                             </div>

//                             {/* Quick Amount Filters */}
//                             <div className="flex flex-col w-full md:w-auto">
//                                 <label className="text-[10px] font-bold text-blue-950 uppercase tracking-wider mb-1 ml-1">Quick Selection</label>
//                                 <div className="flex gap-1.5">
//                                     {quickAmounts.map(amt => (
//                                         <motion.button
//                                             key={amt}
//                                             whileHover={{ scale: 1.03 }}
//                                             whileTap={{ scale: 0.97 }}
//                                             onClick={() => { setSelectedAmount(amt); setAmount(''); }}
//                                             className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all whitespace-nowrap ${
//                                                 selectedAmount === amt
//                                                     ? 'bg-blue-950 text-white border-blue-950'
//                                                     : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-blue-950'
//                                             }`}
//                                         >
//                                             {amt >= 1000 ? `${amt/1000}K` : amt}
//                                         </motion.button>
//                                     ))}
//                                 </div>
//                             </div>

//                             {/* Custom Amount Entry Form field */}
//                             <div className="flex flex-col flex-1 min-w-[140px] w-full md:w-auto">
//                                 <label className="text-[10px] font-bold text-blue-950 uppercase tracking-wider mb-1 ml-1">Custom Amount</label>
//                                 <div className="relative">
//                                     <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">PKR</span>
//                                     <input
//                                         type="number"
//                                         placeholder="Enter other amount"
//                                         value={amount}
//                                         onChange={e => { setAmount(e.target.value); setSelectedAmount(null); }}
//                                         className="w-full border border-gray-200 bg-gray-50 rounded-xl pl-11 pr-3 py-2 text-xs font-semibold text-gray-700 outline-none focus:border-blue-950 transition-colors"
//                                     />
//                                 </div>
//                             </div>

//                             {/* Aggregated Total Tracker panel */}
//                             {(selectedAmount || amount) && (
//                                 <div className="flex flex-col items-end justify-center px-2 min-w-[90px]">
//                                     <span className="text-[10px] font-medium text-gray-400 uppercase">Total</span>
//                                     <span className="text-blue-950 text-sm font-black whitespace-nowrap">
//                                         Rs {Number(selectedAmount || amount).toLocaleString()}
//                                     </span>
//                                 </div>
//                             )}

//                             {/* Direct Action Submission Route */}
//                             <motion.button
//                                 whileHover={{ scale: 1.02 }}
//                                 whileTap={{ scale: 0.98 }}
//                                 onClick={handleDonateNow}
//                                 disabled={!selectedAmount && !amount}
//                                 className={`md:w-auto w-full py-3 px-6 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
//                                     (selectedAmount || amount)
//                                         ? 'bg-red-600 text-white hover:bg-red-700 shadow-md shadow-red-600/20 cursor-pointer'
//                                         : 'bg-gray-100 text-gray-400 cursor-not-allowed'
//                                 }`}
//                             >
//                                 Donate Now <span className="text-sm font-normal">→</span>
//                             </motion.button>
//                         </motion.div>
//                     ) : (
//                         <motion.div 
//                             key="payment-stage"
//                             initial={{ opacity: 0, y: 10 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             exit={{ opacity: 0, y: -10 }}
//                             className="flex flex-wrap md:flex-nowrap items-center justify-between gap-3 w-full font-sans text-left"
//                         >
//                             <div className="flex flex-col pl-1">
//                                 <span className="text-[10px] font-bold text-blue-950 uppercase tracking-wider">Method Verification</span>
//                                 <div className="text-xs font-semibold text-gray-600 mt-0.5">
//                                     Allocating <span className="text-red-600 font-bold">PKR {Number(selectedAmount || amount).toLocaleString()}</span> via allocation channel <span className="text-blue-950 font-bold uppercase">{donationType}</span>
//                                 </div>
//                             </div>

//                             <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
//                                 {/* External Payment Modules */}
//                                 <motion.button
//                                     whileHover={{ scale: 1.02 }}
//                                     whileTap={{ scale: 0.98 }}
//                                     className="bg-[#003087] text-white px-4 py-2.5 rounded-xl font-bold flex items-center justify-center gap-1 text-xs"
//                                 >
//                                     <span className="text-[#009cde]">Pay</span><span className="text-blue-200">Pal</span>
//                                     <span className="text-[9px] text-blue-200/70 font-light ml-0.5">(Soon)</span>
//                                 </motion.button>

//                                 <motion.button
//                                     whileHover={{ scale: 1.02 }}
//                                     whileTap={{ scale: 0.98 }}
//                                     className="bg-[#635bff] text-white px-4 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1"
//                                 >
//                                     <span>💳 Card</span>
//                                     <span className="text-[9px] text-purple-200/70 font-light ml-0.5">(Soon)</span>
//                                 </motion.button>

//                                 <motion.button
//                                     whileHover={{ scale: 1.02 }}
//                                     whileTap={{ scale: 0.98 }}
//                                     onClick={() => window.location.href = '/local-bank-details'}
//                                     className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2.5 rounded-xl font-bold text-xs border border-gray-200 transition-colors"
//                                 >
//                                     🏦 Bank Transfer
//                                 </motion.button>

//                                 <button
//                                     onClick={() => setShowPayment(false)}
//                                     className="text-gray-400 hover:text-gray-600 text-xs font-bold px-3 py-2 transition-colors ml-2"
//                                 >
//                                     Cancel
//                                 </button>
//                             </div>
//                         </motion.div>
//                     )}
//                 </AnimatePresence>
//             </div>
//         </div>
//     );
// };

// const Hero = () => {
//     const [current, setCurrent] = useState(0);
//     const [sunPosition, setSunPosition] = useState({ x: 0, y: 0 });
//     const heroRef = useRef(null);
//     const originalSunX = 80;  
//     const originalSunY = 32;   

//     useEffect(() => {
//         const timer = setInterval(() => {
//             setCurrent(prev => (prev + 1) % slides.length);
//         }, 6000); // Slightly longer reading time for the new subtitles
//         return () => clearInterval(timer);
//     }, []);

//     // Magnetic sun effect
//     useEffect(() => {
//         const handleMouseMove = (e) => {
//             if (!heroRef.current) return;
//             const rect = heroRef.current.getBoundingClientRect();
//             const mouseX = e.clientX - rect.left;
//             const mouseY = e.clientY - rect.top;
//             const sunAbsX = rect.width - originalSunX;   
//             const sunAbsY = originalSunY;
//             const maxOffset = 35;
//             let offsetX = (mouseX - sunAbsX) * 0.2; 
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
//         // Changed gradient to soft, clinical/hopeful blues and teals
//         // Replace your current hero container and clouds with this:
        
//         <div ref={heroRef} className="relative w-full h-[600px] overflow-hidden bg-gradient-to-b from-sky-400 via-sky-200 to-blue-50">
            
//             {/* Sky decoration for extra depth at the top */}
//             <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-blue-500/20 to-transparent" />

//             {/* Magnetic Sun */}
//             <motion.div
//                 animate={{ x: sunPosition.x, y: sunPosition.y }}
//                 transition={{ type: 'spring', stiffness: 150, damping: 15 }}
//                 className="absolute top-8 right-20 w-16 h-16 bg-yellow-300 rounded-full shadow-[0_0_40px_rgba(253,224,71,0.6)]"
//             />

//             {/* Clouds (Increased opacity so they stand out against the blue) */}
//             <motion.div
//                 animate={{ left: ['100%', '-30%'] }}
//                 transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
//                 className="absolute top-12 whitespace-nowrap opacity-90"
//                 style={{ left: '100%' }}
//             >
//                 <div className="relative w-40 h-20 bg-white rounded-full shadow-sm">
//                     <div className="absolute -top-6 left-6 w-16 h-16 bg-white rounded-full"></div>
//                     <div className="absolute -top-8 left-16 w-20 h-20 bg-white rounded-full"></div>
//                     <div className="absolute -top-4 right-4 w-14 h-14 bg-white rounded-full"></div>
//                 </div>
//             </motion.div>

//             <motion.div
//                 animate={{ left: ['100%', '-25%'] }}
//                 transition={{ duration: 55, repeat: Infinity, ease: 'linear', delay: 8 }}
//                 className="absolute top-28 whitespace-nowrap opacity-75"
//                 style={{ left: '100%' }}
//             >
//                 <div className="relative w-48 h-24 bg-white rounded-full shadow-sm">
//                     <div className="absolute -top-8 left-8 w-20 h-20 bg-white rounded-full"></div>
//                     <div className="absolute -top-10 left-20 w-24 h-24 bg-white rounded-full"></div>
//                     <div className="absolute -top-6 right-6 w-16 h-16 bg-white rounded-full"></div>
//                 </div>
//             </motion.div>

//             <motion.div
//                 animate={{ left: ['100%', '-20%'] }}
//                 transition={{ duration: 38, repeat: Infinity, ease: 'linear', delay: 3 }}
//                 className="absolute top-36 whitespace-nowrap opacity-60"
//                 style={{ left: '100%' }}
//             >
//                 <div className="relative w-32 h-16 bg-white rounded-full shadow-sm">
//                     <div className="absolute -top-5 left-4 w-12 h-12 bg-white rounded-full"></div>
//                     <div className="absolute -top-7 left-12 w-16 h-16 bg-white rounded-full"></div>
//                 </div>
//             </motion.div>
//             {/* NEW: Abstract Floating Orbs (Replaces Cow/Grass) */}
//             <div className="absolute inset-0 overflow-hidden pointer-events-none">
//                 {[...Array(6)].map((_, i) => (
//                     <motion.div
//                         key={i}
//                         animate={{
//                             y: ['100%', '-50%'],
//                             x: [0, Math.sin(i) * 60, 0],
//                             opacity: [0, 0.4, 0],
//                             scale: [0.8, 1.2, 0.8]
//                         }}
//                         transition={{
//                             duration: 12 + i * 2,
//                             repeat: Infinity,
//                             ease: 'linear',
//                             delay: i * 2.5
//                         }}
//                         className={`absolute w-32 h-32 rounded-full mix-blend-multiply filter blur-2xl ${
//                             i % 2 === 0 ? 'bg-blue-300' : 'bg-indigo-300'
//                         }`}
//                         style={{
//                             left: `${15 + i * 15}%`,
//                             bottom: '-20%',
//                         }}
//                     />
//                 ))}
//             </div>

//             {/* Bottom Anchor Wave */}
//             <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white/60 to-transparent" />

//             {/* NEW CONTAINER INTERACTIVE HUD */}
//             <FloatingDonateBar />

//             {/* Text Content */}
//             <div className="absolute inset-0 flex flex-col justify-center items-center text-center z-20 pb-8 px-4">
//                 <AnimatePresence mode="wait">
//                     <motion.span
//                         key={current + 'tag'}
//                         initial={{ opacity: 0, y: -20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, y: -20 }}
//                         transition={{ duration: 0.5 }}
//                         className="bg-red-600 text-white text-xs font-bold px-4 py-1 rounded-full mb-4 uppercase tracking-widest shadow-md shadow-red-600/20"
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
//                         className="text-5xl md:text-6xl font-extrabold text-blue-950 mb-4 max-w-3xl leading-tight tracking-tight drop-shadow-sm"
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
//                         className="text-gray-700 text-lg md:text-xl mb-8 max-w-2xl font-medium"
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
//                             className="bg-red-600 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-xl shadow-red-600/30 hover:bg-red-700 hover:-translate-y-1 transition-all duration-300 inline-block"
//                         >
//                             {slides[current].buttonText} →
//                         </Link>
//                     </motion.div>
//                 </AnimatePresence>

//                 {/* Slider Dots */}
//                 <div className="flex gap-3 mt-12">
//                     {slides.map((_, index) => (
//                         <button
//                             key={index}
//                             onClick={() => setCurrent(index)}
//                             aria-label={`Go to slide ${index + 1}`}
//                             className={`transition-all duration-300 rounded-full ${
//                                 index === current
//                                     ? 'bg-blue-950 w-8 h-3 shadow-md'
//                                     : 'bg-blue-950/20 hover:bg-blue-950/40 w-3 h-3'
//                             }`}
//                         />
//                     ))}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Hero;




// import React, { useState, useEffect, useRef } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Link } from 'react-router-dom';
// import { STORAGE_URL } from '../services/config';

// const slides = [
//     {
//         title: 'Give the Gift of Health',
//         subtitle: 'Your generous donations provide free healthcare and save the lives of millions across Pakistan.',
//         link: '/donate',
//         buttonText: 'Donate Now',
//         tag: 'General Appeal',
//     },
//     {
//         title: 'Fulfill Your Zakat & Sadaqah',
//         subtitle: 'Purify your wealth. Help us sustain free medical camps and essential treatments for the underprivileged.',
//         link: '/zakat',
//         buttonText: 'Give Zakat Now',
//         tag: 'Zakat Appeal',
//     },
//     {
//         title: 'Cardiac Unit Appeal',
//         subtitle: 'Help us install a state-of-the-art Cardiac Cath Lab to save thousands of heart patients.',
//         link: '/cardiac-unit',
//         buttonText: 'Support the Lab',
//         tag: 'Urgent Appeal',
//     },
// ];

// const FloatingDonateBar = () => {
//     const [donationType, setDonationType] = useState('general');
//     const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//     const [amount, setAmount] = useState('');
//     const [selectedAmount, setSelectedAmount] = useState(null);
//     const [showPayment, setShowPayment] = useState(false);
//     const [isAtFooter, setIsAtFooter] = useState(false);

//     const dropdownRef = useRef(null);
//     const quickAmounts = [500, 1000, 2500, 5000];

//     const options = [
//         { value: 'general', label: 'General Donation' },
//         { value: 'zakat', label: 'Zakat Account' },
//         { value: 'sadqa', label: 'Sadaqah Account' },
//         { value: 'healthcare', label: 'Healthcare Camp' }
//     ];

//     const currentLabel = options.find(opt => opt.value === donationType)?.label || 'Select Purpose';

//     const handleDonateNow = () => {
//         if (!selectedAmount && !amount) return;
//         setShowPayment(true);
//     };

//     // Close custom dropdown when clicking outside
//     useEffect(() => {
//         const handleClickOutside = (event) => {
//             if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//                 setIsDropdownOpen(false);
//             }
//         };
//         document.addEventListener('mousedown', handleClickOutside);
//         return () => document.removeEventListener('mousedown', handleClickOutside);
//     }, []);

//     useEffect(() => {
//         const handleScroll = () => {
//             const scrollHeight = document.documentElement.scrollHeight;
//             const scrollTop = window.scrollY || document.documentElement.scrollTop;
//             const clientHeight = document.documentElement.clientHeight;
            
//             if (scrollHeight - scrollTop - clientHeight < 90) {
//                 setIsAtFooter(true);
//             } else {
//                 setIsAtFooter(false);
//             }
//         };

//         window.addEventListener('scroll', handleScroll, { passive: true });
//         return () => window.removeEventListener('scroll', handleScroll);
//     }, []);

//     return (
//         <div 
//             className={`fixed left-1/2 -translate-x-1/2 z-40 w-full max-w-5xl px-4 pointer-events-none transition-all duration-300 ${
//                 isAtFooter ? 'bottom-20 opacity-90' : 'bottom-6 opacity-100'
//             }`}
//         >
//             <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 p-3 flex flex-wrap lg:flex-nowrap items-center gap-3 w-full pointer-events-auto">
                
//                 <AnimatePresence mode="wait">
//                     {!showPayment ? (
//                         <motion.div 
//                             key="input-stage"
//                             initial={{ opacity: 0, y: 10 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             exit={{ opacity: 0, y: -10 }}
//                             className="flex flex-wrap md:flex-nowrap items-center gap-3 w-full font-sans text-left"
//                         >
//                             {/* Animated Custom Dropdown Selection Menu */}
//                             <div className="flex flex-col min-w-[180px] w-full md:w-auto relative" ref={dropdownRef}>
//                                 <label className="text-[10px] font-bold text-blue-950 uppercase tracking-wider mb-1 ml-1">Purpose</label>
                                
//                                 <button
//                                     type="button"
//                                     onClick={() => setIsDropdownOpen(!isDropdownOpen)}
//                                     className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-gray-700 outline-none hover:border-blue-950 transition-all flex items-center justify-between cursor-pointer shadow-sm min-h-[34px]"
//                                 >
//                                     <span>{currentLabel}</span>
//                                     <motion.svg 
//                                         animate={{ rotate: isDropdownOpen ? 180 : 0 }}
//                                         transition={{ duration: 0.2 }}
//                                         className="w-3 h-3 text-blue-950 ml-2" 
//                                         fill="none" 
//                                         stroke="currentColor" 
//                                         viewBox="0 0 24 24"
//                                     >
//                                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
//                                     </motion.svg>
//                                 </button>

//                                 <AnimatePresence>
//                                     {isDropdownOpen && (
//                                         <motion.div
//                                             initial={{ opacity: 0, y: -10, scale: 0.95 }}
//                                             animate={{ opacity: 1, y: 0, scale: 1 }}
//                                             exit={{ opacity: 0, y: -10, scale: 0.95 }}
//                                             transition={{ duration: 0.15, ease: 'easeOut' }}
//                                             className="absolute bottom-full mb-2 left-0 w-full bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden z-50 p-1"
//                                         >
//                                             {options.map((opt) => (
//                                                 <button
//                                                     key={opt.value}
//                                                     type="button"
//                                                     onClick={() => {
//                                                         setDonationType(opt.value);
//                                                         setIsDropdownOpen(false);
//                                                     }}
//                                                     className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-lg transition-colors block ${
//                                                         donationType === opt.value
//                                                             ? 'bg-blue-950 text-white font-bold'
//                                                             : 'text-gray-700 hover:bg-red-50 hover:text-red-600'
//                                                     }`}
//                                                 >
//                                                     {opt.label}
//                                                 </button>
//                                             ))}
//                                         </motion.div>
//                                     )}
//                                 </AnimatePresence>
//                             </div>

//                             <div className="flex flex-col w-full md:w-auto">
//                                 <label className="text-[10px] font-bold text-blue-950 uppercase tracking-wider mb-1 ml-1">Quick Selection</label>
//                                 <div className="flex gap-1.5">
//                                     {quickAmounts.map(amt => (
//                                         <motion.button
//                                             key={amt}
//                                             whileHover={{ scale: 1.03 }}
//                                             whileTap={{ scale: 0.97 }}
//                                             onClick={() => { setSelectedAmount(amt); setAmount(''); }}
//                                             className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all whitespace-nowrap ${
//                                                 selectedAmount === amt
//                                                     ? 'bg-blue-950 text-white border-blue-950 shadow-sm'
//                                                     : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-blue-950'
//                                             }`}
//                                         >
//                                             {amt >= 1000 ? `${amt/1000}K` : amt}
//                                         </motion.button>
//                                     ))}
//                                 </div>
//                             </div>

//                             <div className="flex flex-col flex-1 min-w-[140px] w-full md:w-auto">
//                                 <label className="text-[10px] font-bold text-blue-950 uppercase tracking-wider mb-1 ml-1">Custom Amount</label>
//                                 <div className="relative">
//                                     <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">PKR</span>
//                                     <input
//                                         type="number"
//                                         placeholder="Enter other amount"
//                                         value={amount}
//                                         onChange={e => { setAmount(e.target.value); setSelectedAmount(null); }}
//                                         className="w-full border border-gray-200 bg-gray-50 rounded-xl pl-11 pr-3 py-2 text-xs font-semibold text-gray-700 outline-none focus:border-blue-950 transition-colors"
//                                     />
//                                 </div>
//                             </div>

//                             {(selectedAmount || amount) && (
//                                 <div className="flex flex-col items-end justify-center px-2 min-w-[90px]">
//                                     <span className="text-[10px] font-medium text-gray-400 uppercase">Total</span>
//                                     <span className="text-blue-950 text-sm font-black whitespace-nowrap">
//                                         Rs {Number(selectedAmount || amount).toLocaleString()}
//                                     </span>
//                                 </div>
//                             )}

//                             <motion.button
//                                 whileHover={{ scale: 1.02 }}
//                                 whileTap={{ scale: 0.98 }}
//                                 onClick={handleDonateNow}
//                                 disabled={!selectedAmount && !amount}
//                                 className={`md:w-auto w-full py-3 px-6 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
//                                     (selectedAmount || amount)
//                                         ? 'bg-red-600 text-white hover:bg-red-700 shadow-md shadow-red-600/20 cursor-pointer'
//                                         : 'bg-gray-100 text-gray-400 cursor-not-allowed'
//                                 }`}
//                             >
//                                 Donate Now <span className="text-sm font-normal">→</span>
//                             </motion.button>
//                         </motion.div>
//                     ) : (
//                         <motion.div 
//                             key="payment-stage"
//                             initial={{ opacity: 0, y: 10 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             exit={{ opacity: 0, y: -10 }}
//                             className="flex flex-wrap md:flex-nowrap items-center justify-between gap-3 w-full font-sans text-left"
//                         >
//                             <div className="flex flex-col pl-1">
//                                 <span className="text-[10px] font-bold text-blue-950 uppercase tracking-wider">Method Verification</span>
//                                 <div className="text-xs font-semibold text-gray-600 mt-0.5">
//                                     Allocating <span className="text-red-600 font-bold">PKR {Number(selectedAmount || amount).toLocaleString()}</span> via allocation channel <span className="text-blue-950 font-bold uppercase">{donationType}</span>
//                                 </div>
//                             </div>

//                             <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
//                                 <motion.button
//                                     whileHover={{ scale: 1.02 }}
//                                     whileTap={{ scale: 0.98 }}
//                                     className="bg-blue-950 text-white px-4 py-2.5 rounded-xl font-bold flex items-center justify-center gap-1 text-xs hover:bg-blue-900 transition-colors"
//                                 >
//                                     <span>PayPal</span>
//                                     <span className="text-[9px] text-blue-200/70 font-light ml-0.5">(Soon)</span>
//                                 </motion.button>

//                                 <motion.button
//                                     whileHover={{ scale: 1.02 }}
//                                     whileTap={{ scale: 0.98 }}
//                                     className="bg-blue-950 text-white px-4 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1 hover:bg-blue-900 transition-colors"
//                                 >
//                                     <span>💳 Card</span>
//                                     <span className="text-[9px] text-blue-200/70 font-light ml-0.5">(Soon)</span>
//                                 </motion.button>

//                                 <motion.button
//                                     whileHover={{ scale: 1.02 }}
//                                     whileTap={{ scale: 0.98 }}
//                                     onClick={() => window.location.href = '/local-bank-details'}
//                                     className="bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-md shadow-red-600/10 transition-colors"
//                                 >
//                                     🏦 Bank Transfer
//                                 </motion.button>

//                                 <button
//                                     onClick={() => setShowPayment(false)}
//                                     className="text-gray-400 hover:text-gray-600 text-xs font-bold px-3 py-2 transition-colors ml-2"
//                                 >
//                                     Cancel
//                                 </button>
//                             </div>
//                         </motion.div>
//                     )}
//                 </AnimatePresence>
//             </div>
//         </div>
//     );
// };

// const Hero = () => {
//     const [current, setCurrent] = useState(0);
//     const [sunPosition, setSunPosition] = useState({ x: 0, y: 0 });
//     const heroRef = useRef(null);
//     const originalSunX = 80;  
//     const originalSunY = 32;   

//     useEffect(() => {
//         const timer = setInterval(() => {
//             setCurrent(prev => (prev + 1) % slides.length);
//         }, 6000);
//         return () => clearInterval(timer);
//     }, []);

//     useEffect(() => {
//         const handleMouseMove = (e) => {
//             if (!heroRef.current) return;
//             const rect = heroRef.current.getBoundingClientRect();
//             const mouseX = e.clientX - rect.left;
//             const mouseY = e.clientY - rect.top;
//             const sunAbsX = rect.width - originalSunX;   
//             const sunAbsY = originalSunY;
//             const maxOffset = 35;
//             let offsetX = (mouseX - sunAbsX) * 0.2; 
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
//         <div ref={heroRef} className="relative w-full h-[600px] overflow-hidden bg-gradient-to-b from-sky-400 via-sky-200 to-blue-50">
//             <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-blue-500/20 to-transparent" />

//             <motion.div
//                 animate={{ x: sunPosition.x, y: sunPosition.y }}
//                 transition={{ type: 'spring', stiffness: 150, damping: 15 }}
//                 className="absolute top-8 right-20 w-16 h-16 bg-yellow-300 rounded-full shadow-[0_0_40px_rgba(253,224,71,0.6)]"
//             />

//             <motion.div
//                 animate={{ left: ['100%', '-30%'] }}
//                 transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
//                 className="absolute top-12 whitespace-nowrap opacity-90"
//                 style={{ left: '100%' }}
//             >
//                 <div className="relative w-40 h-20 bg-white rounded-full shadow-sm">
//                     <div className="absolute -top-6 left-6 w-16 h-16 bg-white rounded-full"></div>
//                     <div className="absolute -top-8 left-16 w-20 h-20 bg-white rounded-full"></div>
//                     <div className="absolute -top-4 right-4 w-14 h-14 bg-white rounded-full"></div>
//                 </div>
//             </motion.div>

//             <motion.div
//                 animate={{ left: ['100%', '-25%'] }}
//                 transition={{ duration: 55, repeat: Infinity, ease: 'linear', delay: 8 }}
//                 className="absolute top-28 whitespace-nowrap opacity-75"
//                 style={{ left: '100%' }}
//             >
//                 <div className="relative w-48 h-24 bg-white rounded-full shadow-sm">
//                     <div className="absolute -top-8 left-8 w-20 h-20 bg-white rounded-full"></div>
//                     <div className="absolute -top-10 left-20 w-24 h-24 bg-white rounded-full"></div>
//                     <div className="absolute -top-6 right-6 w-16 h-16 bg-white rounded-full"></div>
//                 </div>
//             </motion.div>

//             <motion.div
//                 animate={{ left: ['100%', '-20%'] }}
//                 transition={{ duration: 38, repeat: Infinity, ease: 'linear', delay: 3 }}
//                 className="absolute top-36 whitespace-nowrap opacity-60"
//                 style={{ left: '100%' }}
//             >
//                 <div className="relative w-32 h-16 bg-white rounded-full shadow-sm">
//                     <div className="absolute -top-5 left-4 w-12 h-12 bg-white rounded-full"></div>
//                     <div className="absolute -top-7 left-12 w-16 h-16 bg-white rounded-full"></div>
//                 </div>
//             </motion.div>

//             <div className="absolute inset-0 overflow-hidden pointer-events-none">
//                 {[...Array(6)].map((_, i) => (
//                     <motion.div
//                         key={i}
//                         animate={{
//                             y: ['100%', '-50%'],
//                             x: [0, Math.sin(i) * 60, 0],
//                             opacity: [0, 0.4, 0],
//                             scale: [0.8, 1.2, 0.8]
//                         }}
//                         transition={{
//                             duration: 12 + i * 2,
//                             repeat: Infinity,
//                             ease: 'linear',
//                             delay: i * 2.5
//                         }}
//                         className={`absolute w-32 h-32 rounded-full mix-blend-multiply filter blur-2xl ${
//                             i % 2 === 0 ? 'bg-blue-300' : 'bg-indigo-300'
//                         }`}
//                         style={{
//                             left: `${15 + i * 15}%`,
//                             bottom: '-20%',
//                         }}
//                     />
//                 ))}
//             </div>

//             <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white/60 to-transparent" />

//             <FloatingDonateBar />

//             <div className="absolute inset-0 flex flex-col justify-center items-center text-center z-20 pb-8 px-4">
//                 <AnimatePresence mode="wait">
//                     <motion.span
//                         key={current + 'tag'}
//                         initial={{ opacity: 0, y: -20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, y: -20 }}
//                         transition={{ duration: 0.5 }}
//                         className="bg-red-600 text-white text-xs font-bold px-4 py-1 rounded-full mb-4 uppercase tracking-widest shadow-md shadow-red-600/20"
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
//                         className="text-5xl md:text-6xl font-extrabold text-blue-950 mb-4 max-w-3xl leading-tight tracking-tight drop-shadow-sm"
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
//                         className="text-gray-700 text-lg md:text-xl mb-8 max-w-2xl font-medium"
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
//                             className="bg-red-600 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-xl shadow-red-600/30 hover:bg-red-700 hover:-translate-y-1 transition-all duration-300 inline-block"
//                         >
//                             {slides[current].buttonText} →
//                         </Link>
//                     </motion.div>
//                 </AnimatePresence>

//                 <div className="flex gap-3 mt-12">
//                     {slides.map((_, index) => (
//                         <button
//                             key={index}
//                             onClick={() => setCurrent(index)}
//                             aria-label={`Go to slide ${index + 1}`}
//                             className={`transition-all duration-300 rounded-full ${
//                                 index === current
//                                     ? 'bg-blue-950 w-8 h-3 shadow-md'
//                                     : 'bg-blue-950/20 hover:bg-blue-950/40 w-3 h-3'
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
import { STORAGE_URL } from '../services/config';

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

const FloatingDonateBar = () => {
    const [donationType, setDonationType] = useState('general');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [amount, setAmount] = useState('');
    const [selectedAmount, setSelectedAmount] = useState(null);
    const [showPayment, setShowPayment] = useState(false);
    const [isAtFooter, setIsAtFooter] = useState(false);

    const dropdownRef = useRef(null);
    const quickAmounts = [500, 1000, 2500, 5000];

    const options = [
        { value: 'general', label: 'General Donation' },
        { value: 'zakat', label: 'Zakat Account' },
        { value: 'sadqa', label: 'Sadaqah Account' },
        { value: 'healthcare', label: 'Healthcare Camp' }
    ];

    const currentLabel = options.find(opt => opt.value === donationType)?.label || 'Select Purpose';

    const handleDonateNow = () => {
        if (!selectedAmount && !amount) return;
        setShowPayment(true);
    };

    // Close custom dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Robust layout targeting using an IntersectionObserver
    useEffect(() => {
        const footerElement = document.querySelector('footer');
        if (!footerElement) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                // Triggers structural position swap when the upper rim of the footer hits view
                setIsAtFooter(entry.isIntersecting);
            },
            {
                // Tells observer to flag interaction 24px before the top edge hits screen view
                rootMargin: '0px 0px 24px 0px', 
                threshold: 0,
            }
        );

        observer.observe(footerElement);
        return () => observer.disconnect();
    }, []);

    return (
        <div 
            className={`left-1/2 -translate-x-1/2 z-40 w-full max-w-5xl px-4 pointer-events-none transition-all duration-300 ease-out ${
                isAtFooter 
                    ? 'absolute bottom-full mb-6 opacity-100' 
                    : 'fixed bottom-6 opacity-100'
            }`}
            style={isAtFooter ? { position: 'absolute', transform: 'translate(-50%, 0)' } : {}}
        >
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 p-3 flex flex-wrap lg:flex-nowrap items-center gap-3 w-full pointer-events-auto">
                
                <AnimatePresence mode="wait">
                    {!showPayment ? (
                        <motion.div 
                            key="input-stage"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="flex flex-wrap md:flex-nowrap items-center gap-3 w-full font-sans text-left"
                        >
                            {/* Animated Custom Dropdown Selection Menu */}
                            <div className="flex flex-col min-w-[180px] w-full md:w-auto relative" ref={dropdownRef}>
                                <label className="text-[10px] font-bold text-blue-950 uppercase tracking-wider mb-1 ml-1">Purpose</label>
                                
                                <button
                                    type="button"
                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-gray-700 outline-none hover:border-blue-950 transition-all flex items-center justify-between cursor-pointer shadow-sm min-h-[34px]"
                                >
                                    <span>{currentLabel}</span>
                                    <motion.svg 
                                        animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="w-3 h-3 text-blue-950 ml-2" 
                                        fill="none" 
                                        stroke="currentColor" 
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                                    </motion.svg>
                                </button>

                                <AnimatePresence>
                                    {isDropdownOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                            transition={{ duration: 0.15, ease: 'easeOut' }}
                                            className="absolute bottom-full mb-2 left-0 w-full bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden z-50 p-1"
                                        >
                                            {options.map((opt) => (
                                                <button
                                                    key={opt.value}
                                                    type="button"
                                                    onClick={() => {
                                                        setDonationType(opt.value);
                                                        setIsDropdownOpen(false);
                                                    }}
                                                    className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-lg transition-colors block ${
                                                        donationType === opt.value
                                                            ? 'bg-blue-950 text-white font-bold'
                                                            : 'text-gray-700 hover:bg-red-50 hover:text-red-600'
                                                    }`}
                                                >
                                                    {opt.label}
                                                </button>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            <div className="flex flex-col w-full md:w-auto">
                                <label className="text-[10px] font-bold text-blue-950 uppercase tracking-wider mb-1 ml-1">Quick Selection</label>
                                <div className="flex gap-1.5">
                                    {quickAmounts.map(amt => (
                                        <motion.button
                                            key={amt}
                                            whileHover={{ scale: 1.03 }}
                                            whileTap={{ scale: 0.97 }}
                                            onClick={() => { setSelectedAmount(amt); setAmount(''); }}
                                            className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all whitespace-nowrap ${
                                                selectedAmount === amt
                                                    ? 'bg-blue-950 text-white border-blue-950 shadow-sm'
                                                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-blue-950'
                                            }`}
                                        >
                                            {amt >= 1000 ? `${amt/1000}K` : amt}
                                        </motion.button>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-col flex-1 min-w-[140px] w-full md:w-auto">
                                <label className="text-[10px] font-bold text-blue-950 uppercase tracking-wider mb-1 ml-1">Custom Amount</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">PKR</span>
                                    <input
                                        type="number"
                                        placeholder="Enter other amount"
                                        value={amount}
                                        onChange={e => { setAmount(e.target.value); setSelectedAmount(null); }}
                                        className="w-full border border-gray-200 bg-gray-50 rounded-xl pl-11 pr-3 py-2 text-xs font-semibold text-gray-700 outline-none focus:border-blue-950 transition-colors"
                                    />
                                </div>
                            </div>

                            {(selectedAmount || amount) && (
                                <div className="flex flex-col items-end justify-center px-2 min-w-[90px]">
                                    <span className="text-[10px] font-medium text-gray-400 uppercase">Total</span>
                                    <span className="text-blue-950 text-sm font-black whitespace-nowrap">
                                        Rs {Number(selectedAmount || amount).toLocaleString()}
                                    </span>
                                </div>
                            )}

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleDonateNow}
                                disabled={!selectedAmount && !amount}
                                className={`md:w-auto w-full py-3 px-6 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                                    (selectedAmount || amount)
                                        ? 'bg-red-600 text-white hover:bg-red-700 shadow-md shadow-red-600/20 cursor-pointer'
                                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                }`}
                            >
                                Donate Now <span className="text-sm font-normal">→</span>
                            </motion.button>
                        </motion.div>
                    ) : (
                        <motion.div 
                            key="payment-stage"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="flex flex-wrap md:flex-nowrap items-center justify-between gap-3 w-full font-sans text-left"
                        >
                            <div className="flex flex-col pl-1">
                                <span className="text-[10px] font-bold text-blue-950 uppercase tracking-wider">Method Verification</span>
                                <div className="text-xs font-semibold text-gray-600 mt-0.5">
                                    Allocating <span className="text-red-600 font-bold">PKR {Number(selectedAmount || amount).toLocaleString()}</span> via allocation channel <span className="text-blue-950 font-bold uppercase">{donationType}</span>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="bg-blue-950 text-white px-4 py-2.5 rounded-xl font-bold flex items-center justify-center gap-1 text-xs hover:bg-blue-900 transition-colors"
                                >
                                    <span>PayPal</span>
                                    <span className="text-[9px] text-blue-200/70 font-light ml-0.5">(Soon)</span>
                                </motion.button>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="bg-blue-950 text-white px-4 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1 hover:bg-blue-900 transition-colors"
                                >
                                    <span>💳 Card</span>
                                    <span className="text-[9px] text-blue-200/70 font-light ml-0.5">(Soon)</span>
                                </motion.button>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => window.location.href = '/local-bank-details'}
                                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-md shadow-red-600/10 transition-colors"
                                >
                                    🏦 Bank Transfer
                                </motion.button>

                                <button
                                    onClick={() => setShowPayment(false)}
                                    className="text-gray-400 hover:text-gray-600 text-xs font-bold px-3 py-2 transition-colors ml-2"
                                >
                                    Cancel
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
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
        }, 6000);
        return () => clearInterval(timer);
    }, []);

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
        <div ref={heroRef} className="relative w-full h-[600px] overflow-hidden bg-gradient-to-b from-sky-400 via-sky-200 to-blue-50">
            <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-blue-500/20 to-transparent" />

            <motion.div
                animate={{ x: sunPosition.x, y: sunPosition.y }}
                transition={{ type: 'spring', stiffness: 150, damping: 15 }}
                className="absolute top-8 right-20 w-16 h-16 bg-yellow-300 rounded-full shadow-[0_0_40px_rgba(253,224,71,0.6)]"
            />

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

            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white/60 to-transparent" />

            <FloatingDonateBar />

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