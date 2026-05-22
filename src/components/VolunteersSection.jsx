import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import api from '../services/api';
import { STORAGE_URL } from '../services/config';

const staticVolunteers = [
    { id: 1, name: 'Dr. Ahmed Raza', profession: 'Cardiologist', location: 'Lahore, Pakistan', image: 'volunteer-1.jpg', testimonial: 'Working with Sahara For Life Trust has been the most rewarding experience of my career.' },
    { id: 2, name: 'Sarah Johnson', profession: 'Volunteer Nurse', location: 'London, UK', image: 'volunteer-2.jpg', testimonial: 'I came to Pakistan for two weeks and ended up staying for three months.' },
    { id: 3, name: 'Muhammad Usman', profession: 'Software Engineer', location: 'Dubai, UAE', image: 'volunteer-3.jpg', testimonial: 'Donating to Sahara is not just charity — it is an investment in humanity.' },
    { id: 4, name: 'Dr. Fatima Sheikh', profession: 'Pediatrician', location: 'Karachi, Pakistan', image: 'volunteer-4.jpg', testimonial: "The children's ward at SSMCN is a beacon of hope." },
];

const VolunteersSection = () => {
    const [volunteers, setVolunteers] = useState([]);
    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(1);
    const [isPaused, setIsPaused] = useState(false);
    const timeoutRef = useRef(null);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    // Fetch live backend data safely
    useEffect(() => {
        api.get('/volunteers')
            .then(res => {
                const data = Array.isArray(res.data) ? res.data : [];
                if (data.length > 0) {
                    setVolunteers(data);
                } else {
                    setVolunteers(staticVolunteers);
                }
            })
            .catch(() => {
                setVolunteers(staticVolunteers);
            });
    }, []);

    // Active dataset rendering fallback selection
    const activeData = volunteers.length > 0 ? volunteers : staticVolunteers;

    // Carousel auto-slide manager
    useEffect(() => {
        if (isPaused || activeData.length <= 1) return;
        const timer = setInterval(() => {
            setDirection(1);
            setCurrent(prev => (prev + 1) % activeData.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [isPaused, activeData]);

    const goTo = (index) => {
        if (activeData.length <= 1) return;
        setDirection(index > current ? 1 : -1);
        setCurrent(index);
        setIsPaused(true);

        // Clear existing interaction timers to prevent racing updates
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
            setIsPaused(false);
        }, 4000);
    };

    // Safely clear memory references on component unmount
    useEffect(() => {
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);

    // Safe fallbacks for the active slide
    const currentVolunteer = activeData[current] || {
        name: '',
        profession: '',
        location: '',
        image: '',
        testimonial: ''
    };

    // Build the accurate dynamic file storage path
    // const getAssetUrl = (imageName) => {
    //     if (!imageName) return '';
    //     if (imageName.startsWith('http://') || imageName.startsWith('https://')) {
    //         return imageName;
    //     }
    //     // Cleans potential prefix forward slashes
    //     const normalizedPath = imageName.startsWith('/') ? imageName : `/images/${imageName}`;
    //     return `${STORAGE_URL}${normalizedPath}`;
    // };

    const getAssetUrl = (imageName) => {
    if (!imageName) return '';
    if (imageName.startsWith('http://') || imageName.startsWith('https://')) {
        return imageName;
    }
    return `${STORAGE_URL}/${imageName}`;
};

    return (
        <section
            ref={ref}
            className="py-20 px-6 sm:px-12 md:px-20 overflow-hidden relative"
            style={{ background: 'linear-gradient(135deg, #f8faff 0%, #eff6ff 100%)' }}
        >
            <div className="max-w-6xl mx-auto relative px-2 md:px-8">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                        Voices of Change
                    </span>
                    <h2 className="text-4xl font-bold text-gray-900">
                        Our <span className="text-blue-950">Volunteers</span>
                    </h2>
                </motion.div>

                {/* Carousel Card Box */}
                <div className="relative min-h-[460px] md:min-h-[360px] flex items-center">
                    <AnimatePresence mode="wait" custom={direction}>
                        <motion.div
                            key={current}
                            custom={direction}
                            initial={{ opacity: 0, x: direction * 80 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: direction * -80 }}
                            transition={{ duration: 0.45, ease: 'easeInOut' }}
                            className="w-full flex flex-col md:flex-row items-center gap-8 md:gap-14"
                        >
                            {/* Image Container with 3D Effect */}
                            <motion.div
                                whileHover={{
                                    rotateY: -5,
                                    rotateX: 3,
                                    scale: 1.02,
                                    boxShadow: '0 30px 60px rgba(0,0,0,0.15)',
                                }}
                                transition={{ type: 'spring', stiffness: 200 }}
                                style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
                                className="flex-shrink-0 w-56 h-72 rounded-2xl overflow-hidden shadow-xl border border-white bg-gray-100"
                            >
                                <img
                                    src={getAssetUrl(currentVolunteer.image)}
                                    alt={currentVolunteer.name}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                            </motion.div>

                            {/* Testimonial Content Blocks */}
                            <div className="flex-1 text-center md:text-left">
                                <motion.div
                                    initial={{ scale: 0, rotate: -45 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{ delay: 0.1, type: 'spring' }}
                                    className="text-7xl text-red-600/15 font-serif leading-none mb-2 md:-ml-2 select-none"
                                >
                                    “
                                </motion.div>
                                <motion.p
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.15, duration: 0.4 }}
                                    className="text-gray-700 text-lg md:text-xl leading-relaxed mb-6 italic font-medium"
                                >
                                    {currentVolunteer.testimonial}
                                </motion.p>
                                <motion.div
                                    initial={{ opacity: 0, x: -15 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2, duration: 0.4 }}
                                    className="flex flex-col md:flex-row items-center gap-3"
                                >
                                    <div className="hidden md:block w-10 h-0.5 bg-red-600 rounded" />
                                    <div>
                                        <div className="font-bold text-blue-950 text-lg leading-tight">
                                            {currentVolunteer.name}
                                        </div>
                                        <div className="text-gray-500 text-sm mt-0.5">
                                            {currentVolunteer.profession} <span className="mx-1 text-gray-300">•</span> {currentVolunteer.location}
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Footer Navigation Overlay and Dot Controls */}
                <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 relative">
                    {/* Dots Indicators */}
                    <div className="flex justify-center gap-2.5 z-10">
                        {activeData.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goTo(index)}
                                aria-label={`Go to slide ${index + 1}`}
                                className={`transition-all duration-300 rounded-full h-2.5 outline-none ${
                                    index === current ? 'bg-red-600 w-7' : 'bg-gray-300 w-2.5 hover:bg-gray-400'
                                }`}
                            />
                        ))}
                    </div>

                    {/* Left and Right Nav Buttons (Responsively anchored on side desktops, inline on mobiles) */}
                    <div className="flex gap-4 md:contents">
                        <motion.button
                            whileHover={{ scale: 1.08, backgroundColor: '#dc2626' }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => goTo((current - 1 + activeData.length) % activeData.length)}
                            className="md:absolute md:left-0 md:top-1/2 md:-translate-y-1/2 bg-blue-950 text-white w-11 h-11 rounded-full flex items-center justify-center shadow-md transition-colors duration-200 z-20"
                            aria-label="Previous slide"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                            </svg>
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.08, backgroundColor: '#dc2626' }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => goTo((current + 1) % activeData.length)}
                            className="md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 bg-blue-950 text-white w-11 h-11 rounded-full flex items-center justify-center shadow-md transition-colors duration-200 z-20"
                            aria-label="Next slide"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                        </motion.button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VolunteersSection;