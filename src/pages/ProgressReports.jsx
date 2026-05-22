import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import api from '../services/api';
import { STORAGE_URL } from '../services/config';

const ReportCard = ({ report, index }) => {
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
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <motion.div
                            whileHover={{ rotate: [-5, 5, 0], scale: 1.1 }}
                            transition={{ duration: 0.4 }}
                            className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-3xl"
                        >
                            📊
                        </motion.div>
                        <div>
                            <h3 className="font-bold text-gray-900">{report.title}</h3>
                            <div className="flex items-center gap-3 mt-1">
                                <span className="text-blue-950 text-xs font-semibold">Year {report.year}</span>
                            </div>
                        </div>
                    </div>

                    <motion.a
                        href={report.file_path}
                        target="_blank"
                        whileHover={{
                            scale: 1.08,
                            boxShadow: '0 10px 25px rgba(23,37,84,0.3)',
                            y: -2,
                        }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: 'spring', stiffness: 400 }}
                        className="bg-blue-950 text-white px-5 py-2 rounded-xl text-sm font-semibold flex items-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        Download
                    </motion.a>
                </div>

                <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${(report.year - 2016) * 12}%` } : {}}
                    transition={{ duration: 1, delay: index * 0.07 + 0.3 }}
                    className="h-1 bg-gradient-to-r from-blue-950 to-red-600 rounded-full mt-4"
                />
            </motion.div>
        </motion.div>
    );
};

const ProgressReports = () => {
    const [reports, setReports] = useState([]);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        api.get('/documents')
            .then(res => {
                const filtered = res.data.filter(d => d.type === 'progress_report');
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
                        Our Journey
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold text-white mb-4"
                    >
                        Progress Reports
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
                        <span className="text-white">Progress Reports</span>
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
                            Year By Year
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            Annual <span className="text-blue-950">Progress Reports</span>
                        </h2>
                        <p className="text-gray-500 max-w-xl mx-auto">
                            Track our journey year by year. Each report highlights our achievements,
                            patient statistics and milestones reached.
                        </p>
                    </motion.div>

                    {/* Stats Banner */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.3 }}
                        className="grid grid-cols-3 gap-4 mb-10"
                    >
                        {[
                            { number: '8+', label: 'Years Reported', icon: '📅' },
                            { number: '6M+', label: 'Patients Covered', icon: '🏥' },
                            { number: '100%', label: 'Transparent', icon: '✅' },
                        ].map((stat) => (
                            <motion.div
                                key={stat.label}
                                whileHover={{ y: -5, scale: 1.03 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                                className="bg-blue-950 rounded-2xl p-5 text-white text-center"
                            >
                                <div className="text-3xl mb-2">{stat.icon}</div>
                                <div className="text-2xl font-bold">{stat.number}</div>
                                <div className="text-blue-200 text-xs mt-1">{stat.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Reports List */}
                    {reports.length === 0 ? (
                        <div className="text-center text-gray-400 py-10">Loading reports...</div>
                    ) : (
                        <div className="space-y-4">
                            {reports.map((report, index) => (
                                <ReportCard
                                    key={report.id}
                                    report={report}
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

export default ProgressReports;