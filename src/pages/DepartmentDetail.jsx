import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { API_URL, STORAGE_URL } from '../services/config';

// ─── Skeleton Loader ──────────────────────────────────────────────────────────
const Skeleton = ({ className }) => (
    <div className={`animate-pulse bg-gray-200 rounded-xl ${className}`} />
);

// ─── Doctor Card ──────────────────────────────────────────────────────────────
const DoctorCard = ({ doctor }) => (
    <motion.div
        variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
        whileHover={{ y: -6, boxShadow: '0 24px 48px rgba(0,0,0,0.12)' }}
        className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 text-center"
    >
        <div className="relative overflow-hidden h-52">
            <img
                src={`${STORAGE_URL}/${doctor.photo}`}
                alt={doctor.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=1e3a5f&color=fff&size=200`;
                }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 to-transparent" />
        </div>
        <div className="p-5">
            <h3 className="font-bold text-gray-900 text-base mb-1">{doctor.name}</h3>
            <p className="text-red-600 text-xs font-semibold mb-1">{doctor.designation}</p>
            <p className="text-gray-400 text-xs">{doctor.qualification}</p>
        </div>
    </motion.div>
);

// ─── Main Component ───────────────────────────────────────────────────────────
const DepartmentDetail = () => {
    const { slug } = useParams();
    const [department, setDepartment] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);
        fetch(`${API_URL}/departments/${slug}`)
            .then((res) => {
                if (!res.ok) throw new Error('Department not found');
                return res.json();
            })
            .then((data) => {
                setDepartment(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, [slug]);

    // ── Loading State ────────────────────────────────────────────────────────
    if (loading) {
        return (
            <div className="pt-[112px]">
                <Skeleton className="h-64 rounded-none" />
                <div className="py-20 px-6 md:px-20 max-w-7xl mx-auto space-y-6">
                    <Skeleton className="h-8 w-1/3" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <Skeleton className="h-4 w-4/6" />
                </div>
            </div>
        );
    }

    // ── Error State ──────────────────────────────────────────────────────────
    if (error) {
        return (
            <div className="pt-[112px] flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
                <div className="text-6xl mb-4">🏥</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Department Not Found</h2>
                <p className="text-gray-500 mb-6">{error}</p>
                <Link to="/healthcare" className="bg-red-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition-colors">
                    ← Back to Healthcare
                </Link>
            </div>
        );
    }

    const { name, icon, description, patient_count, banner_image, doctors = [], gallery = [] } = department;

    // Pick a main image — first gallery image, or banner, or fallback
    const mainImage = gallery[0]
        ? `${STORAGE_URL}/${gallery[0]}`
        : banner_image
        ? `${STORAGE_URL}/${banner_image}`
        : `${STORAGE_URL}/healthcare.jpg`;

    return (
        <div className="pt-[112px]">

            {/* ── Hero Banner ─────────────────────────────────────────────── */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative h-72 flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-950 to-blue-900"
            >
                {banner_image && (
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-20"
                        style={{ backgroundImage: `url(${STORAGE_URL}/${banner_image})` }}
                    />
                )}
                <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-72 h-72 bg-red-600/10 rounded-full translate-x-1/2 translate-y-1/2" />

                <div className="text-center relative z-10 px-6">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }} className="text-5xl mb-3">
                        {icon}
                    </motion.div>
                    <motion.p initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-red-400 font-semibold text-sm uppercase tracking-widest mb-2">
                        Department
                    </motion.p>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="text-4xl md:text-5xl font-bold text-white mb-4">
                        {name}
                    </motion.h1>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex items-center justify-center gap-2 text-blue-300 text-sm">
                        <Link to="/" className="hover:text-white transition-colors">Home</Link>
                        <span>›</span>
                        <Link to="/healthcare" className="hover:text-white transition-colors">Health Care</Link>
                        <span>›</span>
                        <span className="text-white">{name}</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* ── Image Left + Description Right ───────────────────────────── */}
            <section className="py-20 px-6 md:px-20 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">

                    {/* Left — Main Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -80 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        style={{ perspective: '1000px' }}
                        className="flex-1 relative w-full"
                    >
                        <motion.div
                            whileHover={{ rotateY: -5, rotateX: 3, scale: 1.02, boxShadow: '0 40px 80px rgba(0,0,0,0.2)' }}
                            transition={{ type: 'spring', stiffness: 200 }}
                            style={{ transformStyle: 'preserve-3d' }}
                            className="rounded-2xl overflow-hidden shadow-2xl"
                        >
                            <img
                                src={mainImage}
                                alt={`${name} department`}
                                className="w-full h-[420px] object-cover"
                                onError={(e) => { e.target.src = `${STORAGE_URL}/healthcare.jpg`; }}
                            />
                        </motion.div>

                        {/* Floating Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.6, type: 'spring' }}
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            className="absolute -bottom-6 -right-6 bg-red-600 text-white rounded-2xl shadow-2xl px-6 py-4 text-center select-none"
                        >
                            <div className="text-2xl font-bold">{patient_count}</div>
                            <div className="text-xs opacity-80">Patients Treated</div>
                        </motion.div>
                    </motion.div>

                    {/* Right — Text + Stats */}
                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            About the Department
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
                            {name} <span className="text-blue-950">Department</span>
                        </h2>
                        <p className="text-gray-600 leading-relaxed mb-8">
                            {description}
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { label: 'Patients Treated', value: patient_count, icon: '👥' },
                                { label: 'Doctors Available', value: doctors.length, icon: '👨‍⚕️' },
                                { label: 'Gallery Images', value: gallery.length, icon: '🖼️' },
                                { label: 'Service', value: '24/7', icon: '🕐' },
                            ].map((stat, i) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 + 0.4 }}
                                    className="flex items-center gap-3 bg-gray-50 rounded-2xl px-4 py-3 border border-gray-100"
                                >
                                    <div className="text-2xl">{stat.icon}</div>
                                    <div>
                                        <div className="text-lg font-bold text-blue-950">{stat.value}</div>
                                        <div className="text-gray-500 text-xs">{stat.label}</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── Doctors ──────────────────────────────────────────────────── */}
            {doctors.length > 0 && (
                <section className="py-20 px-6 md:px-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-14">
                            <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                                Meet the Team
                            </span>
                            <h2 className="text-4xl font-bold text-gray-900">
                                Our <span className="text-blue-950">Doctors</span>
                            </h2>
                        </div>
                        <motion.div
                            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
                            initial="hidden"
                            animate="show"
                            className="grid grid-cols-2 md:grid-cols-4 gap-6"
                        >
                            {doctors.map((doctor) => (
                                <DoctorCard key={doctor.id} doctor={doctor} />
                            ))}
                        </motion.div>
                    </div>
                </section>
            )}

            {/* ── Gallery ───────────────────────────────────────────────────── */}
            {gallery.length > 0 && (
                <section className="py-20 px-6 md:px-20 bg-white">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-14">
                            <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                                Facilities
                            </span>
                            <h2 className="text-4xl font-bold text-gray-900">
                                Department <span className="text-blue-950">Gallery</span>
                            </h2>
                        </div>
                        <motion.div
                            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
                            initial="hidden"
                            animate="show"
                            className="grid grid-cols-1 md:grid-cols-3 gap-6"
                        >
                            {gallery.map((img, i) => (
                                <motion.div
                                    key={i}
                                    variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
                                    whileHover={{ scale: 1.03, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
                                    className="rounded-2xl overflow-hidden aspect-video shadow-sm"
                                >
                                    <img
                                        src={`${STORAGE_URL}/${img}`}
                                        alt={`Gallery image ${i + 1}`}
                                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                                    />
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>
            )}

            {/* ── CTA ───────────────────────────────────────────────────────── */}
            <section className="py-20 px-6 md:px-20 bg-gradient-to-br from-blue-950 to-blue-900">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-bold text-white mb-6"
                    >
                        Help Us Keep Healthcare <span className="text-red-400">Free</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-blue-200 mb-8 text-lg"
                    >
                        Your donation directly funds free treatment for patients who cannot afford healthcare.
                    </motion.p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <motion.a
                            href="/donate-pkr"
                            whileHover={{ scale: 1.05, boxShadow: '0 15px 35px rgba(220,38,38,0.4)', y: -3 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-block bg-red-600 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all"
                        >
                            Donate Now →
                        </motion.a>
                        <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
                            <Link
                                to="/healthcare"
                                className="inline-block border-2 border-white/30 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all"
                            >
                                ← All Departments
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DepartmentDetail;
