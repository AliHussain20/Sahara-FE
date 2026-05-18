import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
    {
        image: 'http://127.0.0.1:8000/storage/images/qurbani-banner.jpg',
        title: 'Donate Qurbani 2026',
        subtitle: 'Your sacrifice will feed hundreds of underprivileged families across Pakistan.',
        link: '/donate-qurbani',
        buttonText: 'Donate Now',
    },
    {
        image: 'https://scontent.flhe33-1.fna.fbcdn.net/v/t39.30808-6/480862999_924041383272685_6854263738226322734_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=RtK-427zU7oQ7kNvwGHYh0I&_nc_oc=Adond2RI8r7UfLE0jJAbZQFiz2Umet1GPBj-AjVMbUNXkVmUSWPnmLwWmJh1hAR95rU&_nc_zt=23&_nc_ht=scontent.flhe33-1.fna&_nc_gid=oZ7aFj9CGYRfPWVj6u5XEg&_nc_ss=7b289&oh=00_Af7K2c_VTzLkm5kUvElkIpiLfMd5vCQXEheAyNUFlCK8Zw&oe=6A10DC1B' ,
        title: 'Zakat Appeal',
        subtitle: 'Give your Zakat and help us provide free healthcare to millions of patients.',
        link: '/zakat',
        buttonText: 'Give Zakat',
    },
];

const Hero = () => {
    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(1);

    useEffect(() => {
        const timer = setInterval(() => {
            setDirection(1);
            setCurrent(prev => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const goTo = (index) => {
        setDirection(index > current ? 1 : -1);
        setCurrent(index);
    };

    const goNext = () => {
        setDirection(1);
        setCurrent(prev => (prev + 1) % slides.length);
    };

    const goPrev = () => {
        setDirection(-1);
        setCurrent(prev => (prev - 1 + slides.length) % slides.length);
    };

    return (
        <div className="relative w-full h-[600px] overflow-hidden">

            <AnimatePresence custom={direction} mode="wait">
                <motion.div
                    key={current}
                    custom={direction}
                    initial={{ x: direction * 100 + '%', opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: direction * -100 + '%', opacity: 0 }}
                    transition={{ duration: 0.7, ease: 'easeInOut' }}
                    className="absolute inset-0"
                >
                    <img
                        src={slides[current].image}
                        alt={slides[current].title}
                        className="w-full h-full object-cover"
                    />

                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-black/50" />

                    {/* Text Content */}
                    <div className="absolute inset-0 flex flex-col justify-center items-start px-24">
                        <motion.h1
                            initial={{ y: 40, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="text-white text-6xl font-bold mb-4 max-w-2xl leading-tight drop-shadow-lg"
                        >
                            {slides[current].title}
                        </motion.h1>

                        <motion.p
                            initial={{ y: 40, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.6 }}
                            className="text-white text-xl mb-8 max-w-xl drop-shadow"
                        >
                            {slides[current].subtitle}
                        </motion.p>

                        <motion.div
                            initial={{ y: 40, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.7, duration: 0.6 }}
                        >
                            <Link
                                to={slides[current].link}
                                className="bg-red-600 text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-all duration-300 shadow-lg shadow-red-600/50 hover:shadow-red-600/80 hover:scale-105 inline-block"
                            >
                                {slides[current].buttonText}
                            </Link>
                        </motion.div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-10">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goTo(index)}
                        className={`transition-all duration-300 rounded-full ${index === current ? 'bg-white w-8 h-3' : 'bg-white/50 w-3 h-3'}`}
                    />
                ))}
            </div>

            {/* Prev Arrow */}
           <button
    onClick={goPrev}
    className="absolute left-6 top-1/2 -translate-y-1/2 bg-black/40 text-white w-12 h-12 rounded-full hover:bg-red-600 transition-all duration-300 flex items-center justify-center z-10 hover:scale-110"
>
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
</button>

{/* Next Arrow */}
<button
    onClick={goNext}
    className="absolute right-6 top-1/2 -translate-y-1/2 bg-black/40 text-white w-12 h-12 rounded-full hover:bg-red-600 transition-all duration-300 flex items-center justify-center z-10 hover:scale-110"
>
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
</button>
        </div>
    );
};

export default Hero;