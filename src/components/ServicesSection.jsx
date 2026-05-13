import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';

const services = [
    {
        icon: '🏥',
        title: 'Health Care',
        description: 'Healthcare is essential for the survival of all, it is not something which is a luxury.',
        link: '/health-care',
        color: 'from-green-500 to-green-700',
        image: 'https://saharaforlife.org/wp-content/uploads/2023/09/DSC_0038-1024x683.jpg',
    },
    {
        icon: '📚',
        title: 'Education',
        description: 'Sahara further plans to expand and improve Pakistan\'s educational institutions for marginalized communities.',
        link: '/education',
        color: 'from-blue-500 to-blue-700',
        image:'https://saharaforlife.org/wp-content/uploads/2023/09/369191240_766300315506314_7255617930391248957_n-1.jpg',
    },
    {
        icon: '🌊',
        title: 'Disaster Management',
        description: 'Sahara For Life Trust has been pivotal in extending support and relief to communities affected by various calamities.',
        link: '/disaster-management',
        color: 'from-orange-500 to-orange-700',
        image: 'https://saharaforlife.org/wp-content/uploads/2023/09/DSC_0030-1024x683.jpg',
    },
    {
        icon: '🔨',
        title: 'Rehabilitation',
        description: 'Sahara actively participates in the rehabilitation phase by contributing to the rebuilding of infrastructure.',
        link: '/rehabilitation',
        color: 'from-purple-500 to-purple-700',
        image: 'https://saharaforlife.org/wp-content/uploads/2022/10/DSC02921-1024x683.jpg',
    },
];

const ServiceCard = ({ service, index }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });
    const [hovered, setHovered] = React.useState(false);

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
                    boxShadow: '0 30px 60px rgba(0,0,0,0.18)',
                    scale: 1.02,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden h-full cursor-pointer relative"
            >
                {/* Sliding Image from Top */}
                <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: hovered ? 180 : 0 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="overflow-hidden relative"
                >
                    <motion.img
                        src={service.image}
                        alt={service.title}
                        animate={{ scale: hovered ? 1.08 : 1 }}
                        transition={{ duration: 0.6 }}
                        className="w-full h-[180px] object-cover"
                    />
                    {/* Green overlay on image */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: hovered ? 0.35 : 0 }}
                        transition={{ duration: 0.3 }}
                        className={`absolute inset-0 bg-gradient-to-b ${service.color}`}
                    />
                </motion.div>

                {/* Top Gradient Bar — hides when image is shown */}
                <motion.div
                    animate={{ height: hovered ? 0 : 8 }}
                    transition={{ duration: 0.2 }}
                    className={`bg-gradient-to-r ${service.color} overflow-hidden`}
                />

                <div className="p-8">
                    {/* Icon */}
                    <motion.div
                        animate={{
                            scale: hovered ? 1.2 : 1,
                            rotate: hovered ? [0, -10, 10, 0] : 0,
                        }}
                        transition={{ duration: 0.5 }}
                        className="text-5xl mb-4"
                    >
                        {service.icon}
                    </motion.div>

                    <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-6">{service.description}</p>

                    <Link to={service.link}>
                        <motion.span
                            animate={{ x: hovered ? 5 : 0 }}
                            transition={{ type: 'spring', stiffness: 400 }}
                            className="text-green-700 font-semibold text-sm flex items-center gap-2"
                        >
                            Read More
                            <motion.span
                                animate={{ x: hovered ? [0, 6, 0] : 0 }}
                                transition={{ repeat: hovered ? Infinity : 0, duration: 0.8 }}
                            >
                                →
                            </motion.span>
                        </motion.span>
                    </Link>
                </div>
            </motion.div>
        </motion.div>
    );
};

const ServicesSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section className="py-20 px-20 bg-gray-50 overflow-hidden">
            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-14"
                >
                    <span className="text-green-700 font-semibold text-sm uppercase tracking-widest mb-3 block">
                        What We Do
                    </span>
                    <h2 className="text-4xl font-bold text-gray-800">
                        Our <span className="text-green-700">Services</span>
                    </h2>
                </motion.div>

                {/* Cards Grid */}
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