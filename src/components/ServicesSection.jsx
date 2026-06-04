// import React, { useState, useRef } from 'react';
// import { motion, useInView } from 'framer-motion';
// import { Link } from 'react-router-dom';
// // 1. Import your dynamic storage URL configuration
// import { STORAGE_URL } from '../services/config';

// const services = [
//     {
//         icon: '🏥',
//         title: 'Health Care',
//         description: 'Healthcare is essential for the survival of all, it is not something which is a luxury.',
//         link: '/health-care',
//         color: 'from-green-500 to-green-700',
//         textColor: 'text-green-700',
//         // 2. Change full absolute URLs to relative paths from the storage root
//         imagePath: '/healthcare.jpg',
//     },
//     {
//         icon: '📚',
//         title: 'Education',
//         description: "Sahara further plans to expand and improve Pakistan's educational institutions for marginalized communities.",
//         link: '/education',
//         color: 'from-blue-500 to-blue-700',
//         textColor: 'text-blue-700',
//         imagePath: '/education.jpg',
//     },
//     {
//         icon: '🌊',
//         title: 'Disaster Management',
//         description: 'Sahara For Life Trust has been pivotal in extending support and relief to communities affected by various calamities.',
//         link: '/disaster-management',
//         color: 'from-orange-500 to-orange-700',
//         textColor: 'text-orange-700',
//         imagePath: '/disaster.jpg',
//     },
//     {
//         icon: '🔨',
//         title: 'Rehabilitation',
//         description: 'Sahara actively participates in the rehabilitation phase by contributing to the rebuilding of infrastructure.',
//         link: '/rehabilitation',
//         color: 'from-purple-500 to-purple-700',
//         textColor: 'text-purple-700',
//         imagePath: '/rehabilitation.jpg',
//     },
// ];

// const ServiceCard = ({ service, index }) => {
//     const ref = useRef(null);
//     const isInView = useInView(ref, { once: true, margin: '-50px' });
//     const [hovered, setHovered] = useState(false);

//     // 3. Construct the source securely by combining base backend storage URL + path
//     const imageUrl = `${STORAGE_URL}${service.imagePath}`;

//     return (
//         <motion.div
//             ref={ref}
//             initial={{ opacity: 0, y: 60, rotateX: -15 }}
//             animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
//             transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
//             style={{ perspective: '1000px' }}
//             className="h-full"
//         >
//             <Link to={service.link} className="block h-full">
//                 <motion.div
//                     onHoverStart={() => setHovered(true)}
//                     onHoverEnd={() => setHovered(false)}
//                     whileHover={{
//                         y: -12,
//                         boxShadow: '0 30px 60px rgba(0,0,0,0.15)',
//                         scale: 1.02,
//                     }}
//                     transition={{ type: 'spring', stiffness: 300, damping: 20 }}
//                     style={{ transformStyle: 'preserve-3d' }}
//                     className="bg-white rounded-2xl shadow-md overflow-hidden h-full cursor-pointer relative flex flex-col justify-between"
//                 >
//                     <div>
//                         {/* Sliding Image from Top */}
//                         <motion.div
//                             initial={{ height: 0 }}
//                             animate={{ height: hovered ? 180 : 0 }}
//                             transition={{ duration: 0.4, ease: 'easeInOut' }}
//                             className="overflow-hidden relative"
//                         >
//                             <motion.img
//                                 src={imageUrl} // 4. Placed dynamic URL here
//                                 alt={service.title}
//                                 animate={{ scale: hovered ? 1.08 : 1 }}
//                                 transition={{ duration: 0.6 }}
//                                 className="w-full h-[180px] object-cover"
//                             />
//                             {/* Theme overlay on image */}
//                             <motion.div
//                                 initial={{ opacity: 0 }}
//                                 animate={{ opacity: hovered ? 0.35 : 0 }}
//                                 transition={{ duration: 0.3 }}
//                                 className={`absolute inset-0 bg-gradient-to-b ${service.color}`}
//                             />
//                         </motion.div>

//                         {/* Top Gradient Bar — hides when image is shown */}
//                         <motion.div
//                             animate={{ height: hovered ? 0 : 8 }}
//                             transition={{ duration: 0.2 }}
//                             className={`bg-gradient-to-r ${service.color} overflow-hidden`}
//                         />

//                         {/* Text Container */}
//                         <motion.div layout="position" className="p-8">
//                             <motion.div
//                                 animate={{
//                                     scale: hovered ? 1.2 : 1,
//                                     rotate: hovered ? [0, -10, 10, 0] : 0,
//                                 }}
//                                 transition={{ duration: 0.5 }}
//                                 className="text-5xl mb-4 origin-left inline-block"
//                             >
//                                 {service.icon}
//                             </motion.div>

//                             <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
//                             <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
//                         </motion.div>
//                     </div>

//                     {/* Bottom Link Segment */}
//                     <motion.div layout="position" className="px-8 pb-8 pt-2">
//                         <motion.span
//                             animate={{ x: hovered ? 5 : 0 }}
//                             transition={{ type: 'spring', stiffness: 400 }}
//                             className={`${service.textColor} font-semibold text-sm flex items-center gap-2`}
//                         >
//                             Read More
//                             <motion.span
//                                 animate={{ x: hovered ? [0, 6, 0] : 0 }}
//                                 transition={{ repeat: hovered ? Infinity : 0, duration: 0.8 }}
//                             >
//                                 →
//                             </motion.span>
//                         </motion.span>
//                     </motion.div>
//                 </motion.div>
//             </Link>
//         </motion.div>
//     );
// };

// const ServicesSection = () => {
//     const ref = useRef(null);
//     const isInView = useInView(ref, { once: true, margin: '-100px' });

//     return (
//         <section className="py-20 px-6 sm:px-12 md:px-20 bg-gray-50 overflow-hidden">
//             <div className="max-w-7xl mx-auto">
//                 <motion.div
//                     ref={ref}
//                     initial={{ opacity: 0, y: 40 }}
//                     animate={isInView ? { opacity: 1, y: 0 } : {}}
//                     transition={{ duration: 0.6 }}
//                     className="text-center mb-14"
//                 >
//                     <span className="text-green-700 font-semibold text-sm uppercase tracking-widest mb-3 block">
//                         What We Do
//                     </span>
//                     <h2 className="text-4xl font-bold text-gray-800">
//                         Our <span className="text-green-700">Services</span>
//                     </h2>
//                 </motion.div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//                     {services.map((service, index) => (
//                         <ServiceCard key={service.title} service={service} index={index} />
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default ServicesSection;




import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
// 1. Import your dynamic storage URL configuration
import { STORAGE_URL } from '../services/config';

const services = [
    {
        icon: '🏥',
        title: 'Health Care',
        description: 'Healthcare is essential for the survival of all, it is not something which is a luxury.',
        link: '/health-care',
        color: 'from-green-500 to-green-700',
        textColor: 'text-green-700',
        imagePath: '/healthcare.jpg',
    },
    {
        icon: '📚',
        title: 'Education',
        description: "Sahara further plans to expand and improve Pakistan's educational institutions for marginalized communities.",
        link: '/education',
        color: 'from-blue-500 to-blue-700',
        textColor: 'text-blue-700',
        imagePath: '/education.jpg',
    },
    {
        icon: '🌊',
        title: 'Disaster Management',
        description: 'Sahara For Life Trust has been pivotal in extending support and relief to communities affected by various calamities.',
        link: '/disaster-management',
        color: 'from-orange-500 to-orange-700',
        textColor: 'text-orange-700',
        imagePath: '/disaster.jpg',
    },
    {
        icon: '🔨',
        title: 'Rehabilitation',
        description: 'Sahara actively participates in the rehabilitation phase by contributing to the rebuilding of infrastructure.',
        link: '/rehabilitation',
        color: 'from-purple-500 to-purple-700',
        textColor: 'text-purple-700',
        imagePath: '/rehabilitation.jpg',
    },
];

const ServiceCard = ({ service, index }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });

    // 2. Construct the source securely by combining base backend storage URL + path
    const imageUrl = `${STORAGE_URL}${service.imagePath}`;

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
            className="h-full"
        >
            <Link to={service.link} className="block h-full">
                <motion.div
                    whileHover="hover"
                    initial="rest"
                    variants={{
                        rest: { y: 0, boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' },
                        hover: { y: -8, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }
                    }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="bg-white rounded-xl overflow-hidden h-full flex flex-col border border-gray-100"
                >
                    {/* Top Accent Line */}
                    <div className={`h-1.5 w-full bg-gradient-to-r ${service.color}`} />

                    {/* Image Section - Always visible, zooms slightly on hover */}
                    <div className="relative h-48 overflow-hidden bg-gray-100">
                        <motion.img
                            variants={{
                                rest: { scale: 1 },
                                hover: { scale: 1.08 }
                            }}
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                            src={imageUrl}
                            alt={service.title}
                            className="w-full h-full object-cover"
                        />
                        {/* Subtle dark gradient overlay to make the image look premium */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60" />
                        
                        {/* Floating Icon */}
                        <motion.div 
                            className="absolute bottom-4 left-6 bg-white p-3 rounded-lg shadow-lg flex items-center justify-center text-3xl"
                            variants={{
                                rest: { y: 0 },
                                hover: { y: -4 }
                            }}
                            transition={{ duration: 0.3 }}
                        >
                            {service.icon}
                        </motion.div>
                    </div>

                    {/* Text Container */}
                    <div className="p-6 flex flex-col flex-grow">
                        <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                        <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
                            {service.description}
                        </p>

                        {/* Bottom Link Segment */}
                        <div className={`${service.textColor} font-semibold text-sm flex items-center gap-2 mt-auto`}>
                            Read More
                            <motion.span
                                variants={{
                                    rest: { x: 0 },
                                    hover: { x: 6 }
                                }}
                                transition={{ duration: 0.3, ease: 'easeOut' }}
                            >
                                →
                            </motion.span>
                        </div>
                    </div>
                </motion.div>
            </Link>
        </motion.div>
    );
};

const ServicesSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section className="py-24 px-6 sm:px-12 md:px-20 bg-gray-50 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="text-center mb-16"
                >
                    <span className="text-green-700 font-bold text-sm uppercase tracking-widest mb-3 block">
                        What We Do
                    </span>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                        Our <span className="text-green-700">Services</span>
                    </h2>
                    <div className="w-24 h-1 bg-green-600 mx-auto mt-6 rounded-full" />
                </motion.div>

                {/* Service Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <ServiceCard key={service.title} service={service} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;