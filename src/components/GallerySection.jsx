    import React, { useRef, useState } from 'react';
    import { motion, useInView, AnimatePresence } from 'framer-motion';

    const images = [
        {
            src: 'https://saharaforlife.org/wp-content/uploads/2023/09/IMG_6777-scaled.jpg',
            alt: 'Hospital Ward',
            span: 'col-span-1 row-span-1',
        },
        {
            src: 'https://saharaforlife.org/wp-content/uploads/2023/09/DSC_0030-scaled.jpg',
            alt: 'Bed Dedication',
            span: 'col-span-2 row-span-1',
        },
        {
            src: 'https://saharaforlife.org/wp-content/uploads/2023/09/DSC_3004-scaled.jpg',
            alt: 'New Born Baby',
            span: 'col-span-1 row-span-2',
        },
        {
            src: 'https://saharaforlife.org/wp-content/uploads/2023/09/DSC_0038-scaled.jpg',
            alt: 'Radiology Treatment',
            span: 'col-span-1 row-span-1',
        },
        {
            src: 'https://saharaforlife.org/wp-content/uploads/2023/09/IMG_7850-scaled.jpg',
            alt: 'Medical Complex',
            span: 'col-span-1 row-span-1',
        },
        {
            src: 'https://saharaforlife.org/wp-content/uploads/2023/09/IMG_7857-scaled.jpg',
            alt: 'Baby Nursery',
            span: 'col-span-2 row-span-1',
        },
    ];

    const GallerySection = () => {
        const ref = useRef(null);
        const isInView = useInView(ref, { once: true, margin: '-100px' });
        const [selectedImage, setSelectedImage] = useState(null);

        return (
            <section className="py-20 px-20 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto">

                    {/* Heading */}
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

                    {/* Grid */}
                    <div className="grid grid-cols-3 grid-rows-3 gap-4 h-[600px]">
                        {images.map((image, index) => (
                        <motion.div
        key={index}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className={`relative overflow-hidden rounded-2xl cursor-pointer group ${image.span}`}
        onClick={() => setSelectedImage(image)}
    >
        <img
            src={image.src}
            alt={image.alt}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-blue-950/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        whileHover={{ scale: 1 }}
                                        transition={{ type: 'spring', stiffness: 300 }}
                                        className="text-white text-4xl mb-2"
                                    >
                                        🔍
                                    </motion.div>
                                    <p className="text-white font-semibold text-sm">{image.alt}</p>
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
                                style={{ perspective: '1000px' }}
                                className="relative max-w-4xl max-h-[80vh] rounded-2xl overflow-hidden shadow-2xl"
                                onClick={e => e.stopPropagation()}
                            >
                                <img
                                    src={selectedImage.src}
                                    alt={selectedImage.alt}
                                    className="w-full h-full object-contain"
                                />
                                {/* Close Button */}
                                <motion.button
                                    whileHover={{ scale: 1.1, backgroundColor: '#dc2626' }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setSelectedImage(null)}
                                    className="absolute top-4 right-4 bg-blue-950 text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </motion.button>
                                <div className="absolute bottom-0 left-0 right-0 bg-blue-950/80 text-white text-center py-3 text-sm font-medium">
                                    {selectedImage.alt}
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </section>
        );
    };

    export default GallerySection;