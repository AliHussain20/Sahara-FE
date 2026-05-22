import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import api from '../services/api';
import { STORAGE_URL } from '../services/config';

const ReportCard = ({ year, file, index }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.07 }}
        >
            <motion.div
                whileHover={{
                    y: -8,
                    boxShadow: '0 30px 60px rgba(0,0,0,0.12)',
                    scale: 1.02,
                }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between"
            >
                <div className="flex items-center gap-4">
                    <motion.div
                        whileHover={{ rotate: [-5, 5, 0], scale: 1.1 }}
                        transition={{ duration: 0.4 }}
                        className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-2xl"
                    >
                        📄
                    </motion.div>
                    <div>
                        <h3 className="font-bold text-gray-900">Audit Report {year}</h3>
                        <p className="text-gray-400 text-xs mt-0.5">Annual Financial Report — PDF</p>
                    </div>
                </div>

                <motion.a
                    href={file}
                    target="_blank"
                    whileHover={{
                        scale: 1.08,
                        boxShadow: '0 10px 25px rgba(220,38,38,0.3)',
                        y: -2,
                    }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                    className="bg-red-600 text-white px-5 py-2 rounded-xl text-sm font-semibold flex items-center gap-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download
                </motion.a>
            </motion.div>
        </motion.div>
    );
};

const Financials = () => {
    const [reports, setReports] = useState([]);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        api.get('/documents')
            .then(res => {
                const filtered = res.data.filter(d => d.type === 'audit_report');
                setReports(filtered);
            })
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="pt-[112px]">

            {/* Page Hero */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative h-64 flex items-center justify-center overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)' }}
            >
                <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-600/10 rounded-full translate-x-1/2 translate-y-1/2" />
                <div className="text-center relative z-10">
                    <motion.p
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-red-400 font-semibold text-sm uppercase tracking-widest mb-3"
                    >
                        Transparency
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold text-white mb-4"
                    >
                        Financials
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-sm"
                    >
                        <span>Home</span>
                        <span>›</span>
                        <span>Resources</span>
                        <span>›</span>
                        <span className="text-white">Financials</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Reports Section */}
            <section ref={ref} className="py-20 px-20 bg-gray-50">
                <div className="max-w-4xl mx-auto">

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-14"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Our Records
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            Audit <span className="text-blue-950">Reports</span>
                        </h2>
                        <p className="text-gray-500 max-w-xl mx-auto">
                            Sahara For Life Trust maintains complete financial transparency.
                            Download our annual audit reports below.
                        </p>
                    </motion.div>

                    {/* Transparency Banner */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.3 }}
                        className="bg-blue-950 rounded-2xl p-6 mb-10 flex items-center gap-6 text-white"
                    >
                        <div className="text-5xl">🏆</div>
                        <div>
                            <h3 className="font-bold text-lg mb-1">Certified by Pakistan Centre for Philanthropy</h3>
                            <p className="text-blue-200 text-sm">
                                All financial records are publicly available for complete donor transparency.
                            </p>
                        </div>
                    </motion.div>

                    {/* Reports List */}
                    {reports.length === 0 ? (
                        <div className="text-center text-gray-400 py-10">Loading reports...</div>
                    ) : (
                        <div className="space-y-4">
                            {reports.map((report, index) => (
                                <ReportCard
                                    key={report.id}
                                    year={report.year}
                                    file={report.file_path}
                                    index={index}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Financials;