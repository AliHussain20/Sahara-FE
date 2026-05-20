    //         import React, { useState, useEffect, useRef } from 'react';
    //         import { motion, AnimatePresence, useInView } from 'framer-motion';

    //         const volunteers = [
    //             {
    //                 name: 'Dr. Ahmed Raza',
    //                 profession: 'Cardiologist',
    //                 location: 'Lahore, Pakistan',
    //                 image: 'https://saharaforlife.org/wp-content/uploads/2023/09/DSC_0038-scaled.jpg',
    //                 testimonial: 'Working with Sahara For Life Trust has been the most rewarding experience of my career. Seeing patients from remote areas get world-class treatment for free is truly humbling.',
    //             },
    //             {
    //                 name: 'Sarah Johnson',
    //                 profession: 'Volunteer Nurse',
    //                 location: 'London, UK',
    //                 image: 'https://saharaforlife.org/wp-content/uploads/2023/09/IMG_7850-scaled.jpg',
    //                 testimonial: 'I came to Pakistan for two weeks and ended up staying for three months. The dedication of the staff at Sughra Shafi Medical Complex is unmatched anywhere in the world.',
    //             },
    //             {
    //                 name: 'Muhammad Usman',
    //                 profession: 'Software Engineer',
    //                 location: 'Dubai, UAE',
    //                 image: 'https://saharaforlife.org/wp-content/uploads/2023/09/DSC_3004-scaled.jpg',
    //                 testimonial: 'Donating to Sahara is not just charity — it is an investment in humanity. I have visited the hospital and seen firsthand how every rupee is put to good use.',
    //             },
    //             {
    //                 name: 'Dr. Fatima Sheikh',
    //                 profession: 'Pediatrician',
    //                 location: 'Karachi, Pakistan',
    //                 image: 'https://saharaforlife.org/wp-content/uploads/2023/09/IMG_6777-scaled.jpg',
    //                 testimonial: 'The children\'s ward at SSMCN is a beacon of hope. We treat hundreds of children every month who would otherwise have no access to medical care.',
    //             },
    //         ];

    //         const VolunteersSection = () => {
    //             const [current, setCurrent] = useState(0);
    //             const [direction, setDirection] = useState(1);
    //             const ref = useRef(null);
    //             const isInView = useInView(ref, { once: true, margin: '-100px' });

    //             useEffect(() => {
    //                 const timer = setInterval(() => {
    //                     setDirection(1);
    //                     setCurrent(prev => (prev + 1) % volunteers.length);
    //                 }, 5000);
    //                 return () => clearInterval(timer);
    //             }, []);

    //             const goTo = (index) => {
    //                 setDirection(index > current ? 1 : -1);
    //                 setCurrent(index);
    //             };

    //             return (
    //                 <section
    //                     ref={ref}
    //                     className="py-20 px-20 overflow-hidden"
    //                     style={{ background: 'linear-gradient(135deg, #f8faff 0%, #eff6ff 100%)' }}
    //                 >
    //                     <div className="max-w-7xl mx-auto">

    //                         {/* Heading */}
    //                         <motion.div
    //                             initial={{ opacity: 0, y: 40 }}
    //                             animate={isInView ? { opacity: 1, y: 0 } : {}}
    //                             transition={{ duration: 0.6 }}
    //                             className="text-center mb-16"
    //                         >
    //                             <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
    //                                 Voices of Change
    //                             </span>
    //                             <h2 className="text-4xl font-bold text-gray-900">
    //                                 Our <span className="text-blue-950">Volunteers</span>
    //                             </h2>
    //                         </motion.div>

    //                         {/* Carousel */}
    //                         <div className="relative">
    //                             <AnimatePresence mode="wait" custom={direction}>
    //                                 <motion.div
    //                                     key={current}
    //                                     custom={direction}
    //                                     initial={{ opacity: 0, x: direction * 100 }}
    //                                     animate={{ opacity: 1, x: 0 }}
    //                                     exit={{ opacity: 0, x: direction * -100 }}
    //                                     transition={{ duration: 0.5, ease: 'easeInOut' }}
    //                                     className="flex flex-col md:flex-row items-center gap-12"
    //                                 >
    //                                     {/* Image */}
    //                                     <motion.div
    //                                         whileHover={{
    //                                             rotateY: -5,
    //                                             rotateX: 3,
    //                                             scale: 1.03,
    //                                             boxShadow: '0 40px 80px rgba(0,0,0,0.2)',
    //                                         }}
    //                                         transition={{ type: 'spring', stiffness: 200 }}
    //                                         style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
    //                                         className="flex-shrink-0 w-72 h-80 rounded-2xl overflow-hidden shadow-2xl"
    //                                     >
    //                                         <img
    //                                             src={volunteers[current].image}
    //                                             alt={volunteers[current].name}
    //                                             className="w-full h-full object-cover"
    //                                         />
    //                                     </motion.div>

    //                                     {/* Content */}
    //                                     <div className="flex-1">
    //                                         {/* Quote icon */}
    //                                         <motion.div
    //                                             initial={{ scale: 0, rotate: -180 }}
    //                                             animate={{ scale: 1, rotate: 0 }}
    //                                             transition={{ delay: 0.2, type: 'spring' }}
    //                                             className="text-8xl text-red-600/20 font-serif leading-none mb-4"
    //                                         >
    //                                             "
    //                                         </motion.div>

    //                                         <motion.p
    //                                             initial={{ opacity: 0, y: 20 }}
    //                                             animate={{ opacity: 1, y: 0 }}
    //                                             transition={{ delay: 0.2, duration: 0.5 }}
    //                                             className="text-gray-700 text-xl leading-relaxed mb-8 italic"
    //                                         >
    //                                             {volunteers[current].testimonial}
    //                                         </motion.p>

    //                                         <motion.div
    //                                             initial={{ opacity: 0, x: -20 }}
    //                                             animate={{ opacity: 1, x: 0 }}
    //                                             transition={{ delay: 0.3, duration: 0.5 }}
    //                                             className="flex items-center gap-4"
    //                                         >
    //                                             <div className="w-12 h-1 bg-red-600 rounded" />
    //                                             <div>
    //                                                 <div className="font-bold text-blue-950 text-lg">
    //                                                     {volunteers[current].name}
    //                                                 </div>
    //                                                 <div className="text-gray-500 text-sm">
    //                                                     {volunteers[current].profession} — {volunteers[current].location}
    //                                                 </div>
    //                                             </div>
    //                                         </motion.div>
    //                                     </div>
    //                                 </motion.div>
    //                             </AnimatePresence>

    //                             {/* Dots */}
    //                             <div className="flex justify-center gap-3 mt-12">
    //                                 {volunteers.map((_, index) => (
    //                                     <motion.button
    //                                         key={index}
    //                                         onClick={() => goTo(index)}
    //                                         whileHover={{ scale: 1.3 }}
    //                                         whileTap={{ scale: 0.9 }}
    //                                         className={`transition-all duration-300 rounded-full ${
    //                                             index === current
    //                                                 ? 'bg-red-600 w-8 h-3'
    //                                                 : 'bg-gray-300 w-3 h-3'
    //                                         }`}
    //                                     />
    //                                 ))}
    //                             </div>

    //                             {/* Navigation Arrows */}
    //                         <motion.button
    //     whileHover={{ scale: 1.1, backgroundColor: '#dc2626' }}
    //     whileTap={{ scale: 0.9 }}
    //     onClick={() => goTo((current - 1 + volunteers.length) % volunteers.length)}
    //     className="absolute left-0 top-1/3 -translate-x-16 bg-blue-950 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-colors duration-200"
    // >
    //     <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    //         <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    //     </svg>
    // </motion.button>
    // <motion.button
    //     whileHover={{ scale: 1.1, backgroundColor: '#dc2626' }}
    //     whileTap={{ scale: 0.9 }}
    //     onClick={() => goTo((current + 1) % volunteers.length)}
    //     className="absolute right-0 top-1/3 translate-x-16 bg-blue-950 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-colors duration-200"
    // >
    //     <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    //         <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    //     </svg>
    // </motion.button>
    //                         </div>
    //                     </div>
    //                 </section>
    //             );
    //         };

    //         export default VolunteersSection;





    import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const volunteers = [
    {
        name: 'Dr. Ahmed Raza',
        profession: 'Cardiologist',
        location: 'Lahore, Pakistan',
        image: 'https://saharaforlife.org/wp-content/uploads/2023/09/DSC_0038-scaled.jpg',
        testimonial: 'Working with Sahara For Life Trust has been the most rewarding experience of my career. Seeing patients from remote areas get world-class treatment for free is truly humbling.',
    },
    {
        name: 'Sarah Johnson',
        profession: 'Volunteer Nurse',
        location: 'London, UK',
        image: 'https://saharaforlife.org/wp-content/uploads/2023/09/IMG_7850-scaled.jpg',
        testimonial: 'I came to Pakistan for two weeks and ended up staying for three months. The dedication of the staff at Sughra Shafi Medical Complex is unmatched anywhere in the world.',
    },
    {
        name: 'Muhammad Usman',
        profession: 'Software Engineer',
        location: 'Dubai, UAE',
        image: 'https://saharaforlife.org/wp-content/uploads/2023/09/DSC_3004-scaled.jpg',
        testimonial: 'Donating to Sahara is not just charity — it is an investment in humanity. I have visited the hospital and seen firsthand how every rupee is put to good use.',
    },
    {
        name: 'Dr. Fatima Sheikh',
        profession: 'Pediatrician',
        location: 'Karachi, Pakistan',
        image: 'https://saharaforlife.org/wp-content/uploads/2023/09/IMG_6777-scaled.jpg',
        testimonial: 'The children\'s ward at SSMCN is a beacon of hope. We treat hundreds of children every month who would otherwise have no access to medical care.',
    },
];

const VolunteersSection = () => {
    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(1);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const [isPaused, setIsPaused] = useState(false);

    // Autoplay
    useEffect(() => {
        if (isPaused) return;
        const timer = setInterval(() => {
            setDirection(1);
            setCurrent(prev => (prev + 1) % volunteers.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [isPaused]);

    const goTo = (index) => {
        setDirection(index > current ? 1 : -1);
        setCurrent(index);
        // Pause autoplay momentarily (optional)
        setIsPaused(true);
        setTimeout(() => setIsPaused(false), 3000);
    };

    return (
        <section
            ref={ref}
            className="py-20 px-4 md:px-20 overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #f8faff 0%, #eff6ff 100%)' }}
        >
            <div className="max-w-7xl mx-auto relative">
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

                {/* Carousel Container with fixed height to prevent layout shift */}
                <div className="relative min-h-[500px] md:min-h-[450px]">
                    <AnimatePresence mode="wait" custom={direction}>
                        <motion.div
                            key={current}
                            custom={direction}
                            initial={{ opacity: 0, x: direction * 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: direction * -100 }}
                            transition={{ duration: 0.5, ease: 'easeInOut' }}
                            className="flex flex-col md:flex-row items-center gap-12"
                        >
                            {/* Image */}
                            <motion.div
                                whileHover={{
                                    rotateY: -5,
                                    rotateX: 3,
                                    scale: 1.03,
                                    boxShadow: '0 40px 80px rgba(0,0,0,0.2)',
                                }}
                                transition={{ type: 'spring', stiffness: 200 }}
                                style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
                                className="flex-shrink-0 w-64 h-80 rounded-2xl overflow-hidden shadow-2xl"
                            >
                                <img
                                    src={volunteers[current].image}
                                    alt={volunteers[current].name}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        e.target.src = 'https://via.placeholder.com/400x500?text=Image+Not+Found';
                                    }}
                                />
                            </motion.div>

                            {/* Content */}
                            <div className="flex-1 text-center md:text-left">
                                <motion.div
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{ delay: 0.2, type: 'spring' }}
                                    className="text-8xl text-red-600/20 font-serif leading-none mb-4"
                                >
                                    "
                                </motion.div>
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2, duration: 0.5 }}
                                    className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8 italic"
                                >
                                    {volunteers[current].testimonial}
                                </motion.p>
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3, duration: 0.5 }}
                                    className="flex flex-col md:flex-row items-center gap-4"
                                >
                                    <div className="hidden md:block w-12 h-1 bg-red-600 rounded" />
                                    <div>
                                        <div className="font-bold text-blue-950 text-lg">
                                            {volunteers[current].name}
                                        </div>
                                        <div className="text-gray-500 text-sm">
                                            {volunteers[current].profession} — {volunteers[current].location}
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Dots */}
                <div className="flex justify-center gap-3 mt-12">
                    {volunteers.map((_, index) => (
                        <motion.button
                            key={index}
                            onClick={() => goTo(index)}
                            whileHover={{ scale: 1.3 }}
                            whileTap={{ scale: 0.9 }}
                            className={`transition-all duration-300 rounded-full ${
                                index === current
                                    ? 'bg-red-600 w-8 h-3'
                                    : 'bg-gray-300 w-3 h-3'
                            }`}
                        />
                    ))}
                </div>

                {/* Navigation Arrows - positioned relative to the container, not overlapping text */}
                <motion.button
                    whileHover={{ scale: 1.1, backgroundColor: '#dc2626' }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => goTo((current - 1 + volunteers.length) % volunteers.length)}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 md:-ml-12 bg-blue-950 text-white w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center shadow-lg transition-colors duration-200 z-10"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.1, backgroundColor: '#dc2626' }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => goTo((current + 1) % volunteers.length)}
                    className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 md:-mr-12 bg-blue-950 text-white w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center shadow-lg transition-colors duration-200 z-10"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                </motion.button>
            </div>
        </section>
    );
};

export default VolunteersSection;