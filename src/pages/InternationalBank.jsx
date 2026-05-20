import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const internationalAccounts = [
    {
        country: '🇬🇧 United Kingdom',
        bankName: 'Lloyds Bank',
        accountTitle: 'Sahara For Life Trust',
        accountNumber: '63820268',
        sortCode: '30-90-89',
        iban: 'GB29LOYD30908963820268',
        swiftCode: 'LOYDGB21',
        address: '167-169 Great Portland Street, 5th Floor London W1W 5PF',
        phone: '0044 7733 811784',
    },
    {
        country: '🇺🇸 United States',
        bankName: 'Bank of America',
        accountTitle: 'Sahara For Life Trust',
        accountNumber: '325070760',
        routingNumber: '026009593',
        swiftCode: 'BOFAUS3N',
        address: '10866 Washington Boulevard Suite 323, Culver City CA 90232',
        phone: '001 503 837 6008',
    },
    {
        country: '🇦🇺 Australia',
        bankName: 'Commonwealth Bank',
        accountTitle: 'Sahara For Life Trust',
        accountNumber: '10435917',
        bsb: '063-000',
        swiftCode: 'CTBAAU2S',
        address: '13 Central Gr Broadmeadows VIC 3047',
        phone: '006 128 014 4790',
    },
];

const InternationalBank = () => {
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
                        Donate From Abroad
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold text-white mb-4"
                    >
                        International Bank Details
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
                        <span className="text-white">International Bank Details</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Content */}
            <section ref={ref} className="py-20 px-20 bg-gray-50">
                <div className="max-w-4xl mx-auto">

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-14"
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Worldwide Donations
                        </span>
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            International <span className="text-blue-950">Bank Accounts</span>
                        </h2>
                        <p className="text-gray-500 max-w-xl mx-auto">
                            Donate from UK, USA or Australia using our local bank accounts
                            in each country. Gift Aid available for UK donors.
                        </p>
                    </motion.div>

                    {/* Gift Aid Banner */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.2 }}
                        className="bg-blue-950 rounded-2xl p-6 mb-10 flex items-center gap-6 text-white"
                    >
                        <div className="text-5xl">🎁</div>
                        <div>
                            <h3 className="font-bold text-lg mb-1">UK Donors — Claim Gift Aid!</h3>
                            <p className="text-blue-200 text-sm">
                                If you are a UK taxpayer, Sahara For Life Trust can claim Gift Aid
                                on your donation — boosting it by 25% at no extra cost to you!
                            </p>
                        </div>
                    </motion.div>

                    {/* Account Cards */}
                    <div className="space-y-8">
                        {internationalAccounts.map((account, index) => (
                            <motion.div
                                key={account.country}
                                initial={{ opacity: 0, y: 40 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: index * 0.15, duration: 0.5 }}
                                whileHover={{
                                    y: -6,
                                    boxShadow: '0 30px 60px rgba(0,0,0,0.1)',
                                }}
                                transition={{ type: 'spring', stiffness: 300 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
                            >
                                {/* Country Header */}
                                <div className="bg-blue-950 px-6 py-4 flex items-center justify-between">
                                    <h3 className="text-white font-bold text-lg">{account.country}</h3>
                                    <span className="text-blue-200 text-sm">{account.bankName}</span>
                                </div>

                                <div className="p-6">
                                    <div className="grid grid-cols-2 gap-4 mb-4">
                                        {[
                                            { label: 'Account Title', value: account.accountTitle },
                                            { label: 'Account Number', value: account.accountNumber },
                                            { label: 'IBAN', value: account.iban || 'N/A' },
                                            { label: 'Swift Code', value: account.swiftCode },
                                            account.sortCode && { label: 'Sort Code', value: account.sortCode },
                                            account.routingNumber && { label: 'Routing Number', value: account.routingNumber },
                                            account.bsb && { label: 'BSB', value: account.bsb },
                                        ].filter(Boolean).map((detail) => (
                                            <div key={detail.label} className="bg-gray-50 rounded-xl p-4">
                                                <p className="text-gray-400 text-xs mb-1">{detail.label}</p>
                                                <p className="font-semibold text-gray-800 text-sm">{detail.value}</p>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="border-t border-gray-100 pt-4 flex items-start gap-8 text-sm">
                                        <div>
                                            <p className="text-gray-400 text-xs mb-1">Address</p>
                                            <p className="text-gray-700">{account.address}</p>
                                        </div>
                                        <div>
                                            <p className="text-gray-400 text-xs mb-1">Phone</p>
                                            <a href={`tel:${account.phone}`} className="text-blue-950 font-semibold hover:text-red-600">
                                                {account.phone}
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Note */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.6 }}
                        className="mt-10 bg-red-50 border border-red-100 rounded-2xl p-6"
                    >
                        <h3 className="font-bold text-red-600 mb-2">📌 After Transfer</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            After making your transfer please email your receipt to{' '}
                            <a href="mailto:info@saharaforlife.org" className="text-blue-950 font-semibold">
                                info@saharaforlife.org
                            </a>{' '}
                            with your name, country and donation purpose.
                        </p>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default InternationalBank;