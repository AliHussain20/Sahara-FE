import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const banks = [
    {
        name: 'Meezan Bank',
        accountTitle: 'Sahara For Life Trust',
        accountNumber: '0290-0101397743',
        iban: 'PK57MEZN0002900101397743',
        branch: 'Lahore Cantt Branch',
        swiftCode: 'MEZNPKKA',
        icon: '🏦',
    },
    {
        name: 'HBL Bank',
        accountTitle: 'Sahara For Life Trust',
        accountNumber: '14427000397303',
        iban: 'PK23HABB0014427000397303',
        branch: 'Lahore Cantt Branch',
        swiftCode: 'HABBPKKA',
        icon: '🏦',
    },
    {
        name: 'Allied Bank',
        accountTitle: 'Sahara For Life Trust',
        accountNumber: '0010009004748450',
        iban: 'PK02ABPA0010009004748450',
        branch: 'Main Branch Lahore',
        swiftCode: 'ABPAPKKA',
        icon: '🏦',
    },
    {
        name: 'Muslim Commercial Bank',
        accountTitle: 'Sahara For Life Trust',
        accountNumber: '0134001600007515',
        iban: 'PK42MUCB0134001600007515',
        branch: 'Lahore Cantt Branch',
        swiftCode: 'MUCBPKKA',
        icon: '🏦',
    },
];

const LocalBankDetails = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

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
                        Donate Via Bank
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold text-white mb-4"
                    >
                        Local Bank Details
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-sm"
                    >
                        <span>Home</span>
                        <span>›</span>
                        <span>Donate</span>
                        <span>›</span>
                        <span className="text-white">Local Bank Details</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Banks Section */}
            <section ref={ref} className="py-20 px-20 bg-gray-50">
                <div className="max-w-4xl mx-auto">

                    {/* Heading */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-14"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Pakistan Accounts
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            Local <span className="text-blue-950">Bank Accounts</span>
                        </h2>
                        <p className="text-gray-500 max-w-xl mx-auto">
                            Transfer your donation directly to any of our local bank accounts
                            below. Please send your payment proof to info@saharaforlife.org
                        </p>
                    </motion.div>

                    {/* Info Banner */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.2 }}
                        className="bg-blue-950 rounded-2xl p-6 mb-10 flex items-center gap-6 text-white"
                    >
                        <div className="text-5xl">📱</div>
                        <div>
                            <h3 className="font-bold text-lg mb-1">Also Available on Easypaisa & JazzCash</h3>
                            <p className="text-blue-200 text-sm">
                                Mobile Number: <strong className="text-white">0300-4788060</strong> — Account Name: Sahara For Life Trust
                            </p>
                        </div>
                    </motion.div>

                    {/* Bank Cards */}
                    <div className="space-y-6">
                        {banks.map((bank, index) => (
                            <motion.div
                                key={bank.name}
                                initial={{ opacity: 0, y: 40 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: index * 0.12, duration: 0.5 }}
                                whileHover={{
                                    y: -6,
                                    boxShadow: '0 30px 60px rgba(0,0,0,0.1)',
                                    scale: 1.01,
                                }}
                                transition={{ type: 'spring', stiffness: 300 }}
                                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
                            >
                                {/* Bank Header */}
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 bg-blue-950 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                                        {bank.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-blue-950 text-xl">{bank.name}</h3>
                                        <p className="text-gray-400 text-sm">{bank.branch}</p>
                                    </div>
                                </div>

                                {/* Bank Details Grid */}
                                <div className="grid grid-cols-2 gap-4">
                                    {[
                                        { label: 'Account Title', value: bank.accountTitle },
                                        { label: 'Account Number', value: bank.accountNumber },
                                        { label: 'IBAN', value: bank.iban },
                                        { label: 'Swift Code', value: bank.swiftCode },
                                    ].map((detail) => (
                                        <div key={detail.label} className="bg-gray-50 rounded-xl p-4">
                                            <p className="text-gray-400 text-xs mb-1">{detail.label}</p>
                                            <p className="font-semibold text-gray-800 text-sm">{detail.value}</p>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* After Transfer Note */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.6 }}
                        className="mt-10 bg-red-50 border border-red-100 rounded-2xl p-6"
                    >
                        <h3 className="font-bold text-red-600 mb-2">📌 After Transfer</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            After making your transfer please send your payment receipt/screenshot
                            along with your name and contact number to{' '}
                            <a href="mailto:info@saharaforlife.org" className="text-blue-950 font-semibold">
                                info@saharaforlife.org
                            </a>{' '}
                            or WhatsApp us at{' '}
                            <a href="tel:03004788060" className="text-blue-950 font-semibold">
                                0300-4788060
                            </a>
                        </p>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default LocalBankDetails;