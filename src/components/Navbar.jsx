import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { STORAGE_URL } from '../services/config';
const dropdowns = {
    About: [
        { label: "Chairman & ED Message", to: "/chairman-message" },
        { label: "Board of Trustees", to: "/board-of-trustees" },
        { label: "Certification", to: "/certification" },
    ],
    Appeals: [
        { label: "Donate Qurbani", to: "/donate-qurbani" },
        { label: "Zakat", to: "/zakat" },
        { label: "Cardiac Unit", to: "/cardiac-unit" },
    ],
    Projects: [
        { label: "SSMCN", to: "/ssmcn" },
        { label: "SMCN", to: "/smcn", external: true, href: "https://smcn.edu.pk/" },
    ],
    Donate: [
        { label: "Donate in PKR", to: "/donate-pkr" },
        { label: "International Bank Details", to: "/international-bank" },
        { label: "Local Bank Details", to: "/local-bank-details" },
    ],
    Resources: [
        { label: 'Financials', to: '/financials' },
        { label: 'Progress Reports', to: '/progress-reports' },
    ],
    
};

const socials = [
    { label: 'Facebook', href: 'https://facebook.com/saharaforlifetrust' },
    { label: 'Instagram', href: 'https://instagram.com/saharaforlifetrustofficial' },
    { label: 'Twitter', href: 'https://twitter.com/saharaforlife' },
    { label: 'Youtube', href: 'https://youtube.com/channel/UCzNLPx_TeD3s1U2KIvUqhuA' },
    { label: 'LinkedIn', href: 'http://www.linkedin.com/company/sahara-for-life-trust-official/' },
];

const Navbar = () => {
    const [openMenu, setOpenMenu] = useState(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [mobileOpenSubmenu, setMobileOpenSubmenu] = useState(null);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Helper to toggle accordion layers on mobile views
    const handleMobileSubmenuToggle = (menuName) => {
        setMobileOpenSubmenu(mobileOpenSubmenu === menuName ? null : menuName);
    };

    return (
        <div className="w-full font-sans fixed top-0 left-0 right-0 z-50">

            {/* Top Bar */}
            <motion.div
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-blue-950 text-white text-xs py-2 px-6 md:px-20 flex justify-between items-center"
            >
                <div className="flex gap-5 items-center">
                    <motion.a
                        href="mailto:info@saharaforlife.org"
                        whileHover={{ y: -2, color: '#dc2626' }}
                        className="flex items-center gap-1 transition-colors duration-200"
                    >
                        ✉ info@saharaforlife.org
                    </motion.a>
                    <motion.a
                        href="tel:111800111"
                        whileHover={{ y: -2, color: '#dc2626' }}
                        className="hidden sm:flex items-center gap-1 transition-colors duration-200"
                    >
                        📞 UAN: 111-800-111
                    </motion.a>
                </div>
                <div className="flex gap-4 items-center">
                    <div className="hidden lg:flex gap-4 items-center">
                        {socials.map((s) => (
                            <motion.a
                                key={s.label}
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ y: -3, scale: 1.1, color: '#dc2626' }}
                                whileTap={{ scale: 0.9 }}
                                transition={{ type: 'spring', stiffness: 400 }}
                                className="text-white"
                            >
                                {s.label}
                            </motion.a>
                        ))}
                        <span className="text-blue-400">|</span>
                    </div>
                    <motion.a
                        href="https://saharaforlife.org/wp-content/uploads/2019/05/Standing-Order-form-Gift-aid.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -2, color: '#dc2626' }}
                        className="transition-colors duration-200"
                    >
                        Standing Order
                    </motion.a>
                    <motion.a
                        href="/donate-pkr"
                        whileHover={{
                            scale: 1.08,
                            boxShadow: '0 8px 25px rgba(220,38,38,0.5)',
                            y: -2,
                        }}
                        whileTap={{ scale: 0.93, y: 2 }}
                        transition={{ type: 'spring', stiffness: 400 }}
                        className="bg-red-600 text-white px-3 py-1 rounded text-xs font-semibold"
                        style={{ display: 'inline-block' }}
                    >
                        Donate in PKR
                    </motion.a>
                </div>
            </motion.div>

            {/* Main Navbar */}
            <motion.nav
                initial={{ y: -60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                style={{
                    backdropFilter: scrolled ? 'blur(16px)' : 'blur(0px)',
                    backgroundColor: scrolled ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,1)',
                    boxShadow: scrolled
                        ? '0 8px 32px rgba(0,0,0,0.15), 0 2px 8px rgba(0,0,0,0.08)'
                        : '0 2px 8px rgba(0,0,0,0.08)',
                    transition: 'all 0.4s ease',
                }}
                className="py-3 px-6 md:px-20 flex justify-between items-center relative z-50"
            >
                {/* Logo */}
                <motion.div
                    whileHover={{
                        scale: 1.05,
                        rotateY: 5,
                        rotateX: -3,
                        filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.2))',
                    }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
                >

<Link to="/">
    <img
        src={`${STORAGE_URL}/logo.png`}
        alt="Sahara For Life Trust"
        className="h-14 md:h-16"
    />
</Link>
                </motion.div>

                {/* Desktop Menu */}
                <div className="hidden md:flex gap-7 text-gray-900 font-medium text-sm items-center">
                    {Object.entries(dropdowns).map(([name, items]) => (
                        <div
                            key={name}
                            className="relative py-2" // Added wrapper vertical padding to remove hovering dead zones
                            onMouseEnter={() => setOpenMenu(name)}
                            onMouseLeave={() => setOpenMenu(null)}
                        >
                            <motion.button
                                whileHover={{ y: -2, color: '#dc2626' }}
                                transition={{ type: 'spring', stiffness: 400 }}
                                className="flex items-center gap-1 relative"
                            >
                                {name}
                                <motion.span
                                    animate={{ rotate: openMenu === name ? 180 : 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="text-xs inline-block"
                                >
                                    ▾
                                </motion.span>
                                <motion.span
                                    className="absolute -bottom-1 left-0 h-0.5 bg-red-600 rounded"
                                    initial={{ width: 0 }}
                                    animate={{ width: openMenu === name ? '100%' : 0 }}
                                    transition={{ duration: 0.2 }}
                                />
                            </motion.button>

                            <AnimatePresence>
                                {openMenu === name && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10, rotateX: -15, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: -10, rotateX: -15, scale: 0.95 }}
                                        transition={{ duration: 0.2, ease: 'easeOut' }}
                                        style={{
                                            transformOrigin: 'top center',
                                            perspective: '1000px',
                                            boxShadow: '0 20px 60px rgba(0,0,0,0.15), 0 4px 16px rgba(0,0,0,0.08)',
                                        }}
                                        className="absolute top-full left-0 bg-white rounded-xl w-56 py-2 z-50 border-t-2 border-red-600 overflow-hidden"
                                    >
                                        {items.map((item, index) => (
                                            <motion.div
                                                key={item.label} // Fixed missing key error on loop wrappers
                                                initial={{ opacity: 0, x: -15 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.04, duration: 0.2 }}
                                            >
                                                {item.external ? (
                                                    <motion.a
                                                        href={item.href}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        whileHover={{
                                                            x: 6,
                                                            backgroundColor: '#eff6ff',
                                                            color: '#dc2626',
                                                        }}
                                                        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-800 transition-colors duration-150"
                                                    >
                                                        {item.label}
                                                    </motion.a>
                                                ) : (
                                                    <motion.div
                                                        whileHover={{
                                                            x: 6,
                                                            backgroundColor: '#eff6ff',
                                                        }}
                                                    >
                                                        <Link
                                                            to={item.to}
                                                            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-800 hover:text-red-600 transition-colors duration-150 w-full"
                                                        >
                                                            {item.label}
                                                        </Link>
                                                    </motion.div>
                                                )}
                                            </motion.div>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}

                    <motion.div
                        whileHover={{ y: -2, color: '#dc2626' }}
                        transition={{ type: 'spring', stiffness: 400 }}
                    >
                        <Link to="/contact" className="transition-colors duration-200">
                            Contact Us
                        </Link>
                    </motion.div>
                </div>

                {/* Mobile Hamburger */}
                <motion.button
                    whileTap={{ scale: 0.85, rotate: 90 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                    className="md:hidden text-2xl text-gray-900 focus:outline-none"
                    onClick={() => setMobileOpen(!mobileOpen)}
                >
                    <AnimatePresence mode="wait">
                        <motion.span
                            key={mobileOpen ? 'close' : 'open'}
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="inline-block"
                        >
                            {mobileOpen ? '✕' : '☰'}
                        </motion.span>
                    </AnimatePresence>
                </motion.button>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0, y: -10 }}
                        animate={{ opacity: 1, height: 'auto', y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -10 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        style={{ backdropFilter: 'blur(16px)', backgroundColor: 'rgba(255,255,255,0.98)' }}
                        className="md:hidden shadow-xl px-6 py-4 flex flex-col gap-1 text-gray-900 font-medium text-sm overflow-hidden max-h-[85vh] overflow-y-auto"
                    >
                        {Object.entries(dropdowns).map(([name, items]) => {
                            const isSubmenuOpen = mobileOpenSubmenu === name;
                            return (
                                <div key={name} className="border-b border-gray-100 py-2">
                                    <button
                                        onClick={() => handleMobileSubmenuToggle(name)}
                                        className="w-full flex justify-between items-center text-left font-semibold py-1 text-gray-800"
                                    >
                                        <span>{name}</span>
                                        <motion.span
                                            animate={{ rotate: isSubmenuOpen ? 180 : 0 }}
                                            className="text-xs"
                                        >
                                            ▾
                                        </motion.span>
                                    </button>
                                    
                                    <motion.div
                                        initial={false}
                                        animate={{ height: isSubmenuOpen ? 'auto' : 0, opacity: isSubmenuOpen ? 1 : 0 }}
                                        className="overflow-hidden flex flex-col pl-4 gap-2 bg-gray-50/50 rounded-lg"
                                    >
                                        {items.map((subItem) => (
                                            subItem.external ? (
                                                <a
                                                    key={subItem.label}
                                                    href={subItem.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="block py-2 text-gray-600 hover:text-red-600 text-xs"
                                                    onClick={() => setMobileOpen(false)}
                                                >
                                                    {subItem.label} ↗
                                                </a>
                                            ) : (
                                                <Link
                                                    key={subItem.label}
                                                    to={subItem.to}
                                                    className="block py-2 text-gray-600 hover:text-red-600 text-xs"
                                                    onClick={() => setMobileOpen(false)}
                                                >
                                                    {subItem.label}
                                                </Link>
                                            )
                                        ))}
                                    </motion.div>
                                </div>
                            );
                        })}

                        {/* Flat Route for Contact Us on Mobile */}
                        <div className="py-3 border-b border-gray-100">
                            <Link
                                to="/contact"
                                onClick={() => setMobileOpen(false)}
                                className="block font-semibold text-gray-800"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Navbar;