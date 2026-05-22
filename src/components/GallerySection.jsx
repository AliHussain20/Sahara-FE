import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import api from '../services/api';
import { STORAGE_URL } from '../services/config';

const staticImages = [
    { id: 1, title: 'Hospital Ward',    image: `${STORAGE_URL}/gallery-1.jpg` },
    { id: 2, title: 'Bed Dedication',  image: `${STORAGE_URL}/gallery-2.jpg` },
    { id: 3, title: 'New Born Baby',   image: `${STORAGE_URL}/gallery-3.jpg` },
    { id: 4, title: 'Radiology',       image: `${STORAGE_URL}/gallery-4.jpg` },
    { id: 5, title: 'Medical Complex', image: `${STORAGE_URL}/gallery-5.jpg` },
    { id: 6, title: 'Baby Nursery',    image: `${STORAGE_URL}/gallery-6.jpg` },
];

const spanClasses = [
    'col-span-1 row-span-1',
    'col-span-2 row-span-1',
    'col-span-1 row-span-2',
    'col-span-1 row-span-1',
    'col-span-1 row-span-1',
    'col-span-2 row-span-1',
];

const GallerySection = () => {
    const [images, setImages] = useState(staticImages);
    const [selectedImage, setSelectedImage] = useState(null);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    useEffect(() => {
        api.get('/gallery')
            .then(res => {
                const data = Array.isArray(res.data) ? res.data : [];
                if (data.length > 0) {
                    // Prepend STORAGE_URL to API response images if they are stored relatively
                    const formattedData = data.map(img => ({
                        ...img,
                        image: img.image.startsWith('http') ? img.image : `${STORAGE_URL}/${img.image}`
                    }));
                    setImages(formattedData);
                }
            })
            .catch(() => setImages(staticImages));
    }, []);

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
                        Our Work
                    </span>
                    <h2 className="text-4xl font-bold text-gray-900">
                        Photo <span className="text-blue-950">Gallery</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-3 grid-rows-3 gap-4 h-[600px]">
                    {images.map((image, index) => (
                        <motion.div
                            key={image.id}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative overflow-hidden rounded-2xl cursor-pointer group ${spanClasses[index % spanClasses.length]}`}
                            onClick={() => setSelectedImage(image)}
                        >
                            <img
                                src={image.image}
                                alt={image.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-blue-950/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="text-white text-4xl mb-2">🔍</div>
                                <p className="text-white font-semibold text-sm">{image.title}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImage(null)}
                        className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-8"
                    >
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0, rotateY: -30 }}
                            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                            exit={{ scale: 0.5, opacity: 0, rotateY: 30 }}
                            transition={{ type: 'spring', stiffness: 200 }}
                            className="relative max-w-4xl max-h-[80vh] rounded-2xl overflow-hidden shadow-2xl"
                            onClick={e => e.stopPropagation()}
                        >
                            <img
                                src={selectedImage.image}
                                alt={selectedImage.title}
                                className="w-full h-full object-contain"
                            />
                            <motion.button
                                whileHover={{ scale: 1.1, backgroundColor: '#dc2626' }}
                                onClick={() => setSelectedImage(null)}
                                className="absolute top-4 right-4 bg-blue-950 text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </motion.button>
                            <div className="absolute bottom-0 left-0 right-0 bg-blue-950/80 text-white text-center py-3 text-sm font-medium">
                                {selectedImage.title}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default GallerySection;