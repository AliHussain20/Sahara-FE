    import React, { useState, useRef } from 'react';
    import { motion, useInView } from 'framer-motion';
    import api from '../services/api';
import { STORAGE_URL } from '../services/config';

    const donationAmounts = [500, 1000, 2500, 5000, 10000, 25000];

    const banks = [
        {
            name: 'Meezan Bank',
            accountTitle: 'Sahara For Life Trust',
            accountNumber: '0290-0101397743',
            iban: 'PK57MEZN0002900101397743',
            branch: 'Lahore Cantt Branch',
        },
        {
            name: 'HBL Bank',
            accountTitle: 'Sahara For Life Trust',
            accountNumber: '14427000397303',
            iban: 'PK23HABB0014427000397303',
            branch: 'Lahore Cantt Branch',
        },
        {
            name: 'Allied Bank',
            accountTitle: 'Sahara For Life Trust',
            accountNumber: '0010009004748450',
            iban: 'PK02ABPA0010009004748450',
            branch: 'Main Branch Lahore',
        },
    ];

    const DonatePKR = () => {
        const searchParams = new URLSearchParams(window.location.search);
        const appealId = searchParams.get('appeal_id');
        const appealName = searchParams.get('appeal');
        const [selectedAmount, setSelectedAmount] = useState(null);
        const [customAmount, setCustomAmount] = useState('');
        const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
        const [submitted, setSubmitted] = useState(false);
        const ref = useRef(null);
        const isInView = useInView(ref, { once: true });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/donations', {
        donor_name: form.name,
        donor_email: form.email,
        donor_phone: form.phone,
        amount: selectedAmount || customAmount,
        currency: 'PKR',
        payment_method: 'bank_transfer',
        status: 'pending',
        appeal_id: appealId || null,
    });
            setSubmitted(true);
            setTimeout(() => setSubmitted(false), 4000);
            setForm({ name: '', email: '', phone: '', message: '' });
            setSelectedAmount(null);
            setCustomAmount('');
        } catch (error) {
            console.error('Error submitting donation:', error);
        }
    };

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
                            Support Us
                        </motion.p>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-5xl font-bold text-white mb-4"
                        >
                            Donate in PKR
                        </motion.h1>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="flex items-center justify-center gap-2 text-blue-300 text-sm"
                        >
                            <span>Home</span>
                            <span>›</span>
                            <span className="text-white">Donate in PKR</span>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Donation Form + Bank Details */}
                <section ref={ref} className="py-20 px-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">

                        {/* Left - Donation Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -60 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.7 }}
                        >
                            <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                                Make A Difference
                            </span>
                            <h2 className="text-3xl font-bold text-gray-900 mb-8">
        {appealName
            ? <>Donating For <span className="text-blue-950">{appealName}</span></>
            : <>Choose Your <span className="text-blue-950">Donation</span></>
        }
    </h2>

                            {submitted && (
                                <motion.div
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-xl mb-6"
                                >
                                    ✅ Thank you! Your donation request has been received.
                                </motion.div>
                            )}

                            {/* Amount Selection */}
                            <div className="grid grid-cols-3 gap-3 mb-6">
                                {donationAmounts.map((amount) => (
                                    <motion.button
                                        key={amount}
                                        onClick={() => {
                                            setSelectedAmount(amount);
                                            setCustomAmount('');
                                        }}
                                        whileHover={{ scale: 1.05, y: -3 }}
                                        whileTap={{ scale: 0.95 }}
                                        transition={{ type: 'spring', stiffness: 400 }}
                                        className={`py-3 rounded-xl font-semibold text-sm border-2 transition-all duration-200 ${
                                            selectedAmount === amount
                                                ? 'bg-blue-950 text-white border-blue-950 shadow-lg shadow-blue-950/30'
                                                : 'bg-white text-gray-700 border-gray-200 hover:border-blue-950'
                                        }`}
                                    >
                                        PKR {amount.toLocaleString()}
                                    </motion.button>
                                ))}
                            </div>

                            {/* Custom Amount */}
                            <div className="mb-6">
                                <label className="text-sm font-medium text-gray-700 mb-1 block">
                                    Or Enter Custom Amount (PKR)
                                </label>
                                <motion.input
                                    whileFocus={{ scale: 1.01, boxShadow: '0 0 0 3px rgba(23,37,84,0.15)' }}
                                    type="number"
                                    value={customAmount}
                                    onChange={e => {
                                        setCustomAmount(e.target.value);
                                        setSelectedAmount(null);
                                    }}
                                    placeholder="Enter amount in PKR"
                                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-blue-950"
                                />
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-medium text-gray-700 mb-1 block">Full Name *</label>
                                        <motion.input
                                            whileFocus={{ scale: 1.01, boxShadow: '0 0 0 3px rgba(23,37,84,0.15)' }}
                                            type="text"
                                            required
                                            value={form.name}
                                            onChange={e => setForm({ ...form, name: e.target.value })}
                                            placeholder="Your full name"
                                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-950"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-700 mb-1 block">Email *</label>
                                        <motion.input
                                            whileFocus={{ scale: 1.01, boxShadow: '0 0 0 3px rgba(23,37,84,0.15)' }}
                                            type="email"
                                            required
                                            value={form.email}
                                            onChange={e => setForm({ ...form, email: e.target.value })}
                                            placeholder="Your email"
                                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-950"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-1 block">Phone *</label>
                                    <motion.input
                                        whileFocus={{ scale: 1.01, boxShadow: '0 0 0 3px rgba(23,37,84,0.15)' }}
                                        type="tel"
                                        required
                                        value={form.phone}
                                        onChange={e => setForm({ ...form, phone: e.target.value })}
                                        placeholder="Your phone number"
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-950"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-1 block">Message (Optional)</label>
                                    <motion.textarea
                                        whileFocus={{ scale: 1.01, boxShadow: '0 0 0 3px rgba(23,37,84,0.15)' }}
                                        rows={3}
                                        value={form.message}
                                        onChange={e => setForm({ ...form, message: e.target.value })}
                                        placeholder="Any special instructions..."
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-950 resize-none"
                                    />
                                </div>

                                {/* Selected Amount Display */}
                                {(selectedAmount || customAmount) && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="bg-blue-50 border border-blue-200 rounded-xl px-6 py-4 flex justify-between items-center"
                                    >
                                        <span className="text-blue-950 font-medium">Total Donation:</span>
                                        <span className="text-blue-950 font-bold text-xl">
                                            PKR {Number(selectedAmount || customAmount).toLocaleString()}
                                        </span>
                                    </motion.div>
                                )}

                                <motion.button
                                    type="submit"
                                    whileHover={{
                                        scale: 1.03,
                                        boxShadow: '0 15px 35px rgba(220,38,38,0.4)',
                                        y: -2,
                                    }}
                                    whileTap={{ scale: 0.97 }}
                                    className="w-full bg-red-600 text-white py-4 rounded-xl font-semibold hover:bg-red-700 transition-colors duration-200"
                                >
                                    Donate Now →
                                </motion.button>
                            </form>
                        </motion.div>

                        {/* Right - Bank Details */}
                        <motion.div
                            initial={{ opacity: 0, x: 60 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.7, delay: 0.2 }}
                        >
                            <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                                Bank Transfer
                            </span>
                            <h2 className="text-3xl font-bold text-gray-900 mb-8">
                                Local Bank <span className="text-blue-950">Details</span>
                            </h2>

                            <div className="space-y-5">
                                {banks.map((bank, index) => (
                                    <motion.div
                                        key={bank.name}
                                        initial={{ opacity: 0, x: 30 }}
                                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                                        transition={{ delay: index * 0.15 + 0.3 }}
                                        whileHover={{
                                            x: 6,
                                            boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                                            scale: 1.01,
                                        }}
                                        className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
                                    >
                                        {/* Bank Header */}
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-10 h-10 bg-blue-950 rounded-xl flex items-center justify-center text-white font-bold text-sm">
                                                {bank.name.charAt(0)}
                                            </div>
                                            <h3 className="font-bold text-blue-950 text-lg">{bank.name}</h3>
                                        </div>

                                        <div className="space-y-2 text-sm">
                                            <div className="flex justify-between items-center py-2 border-b border-gray-50">
                                                <span className="text-gray-500">Account Title</span>
                                                <span className="font-semibold text-gray-800">{bank.accountTitle}</span>
                                            </div>
                                            <div className="flex justify-between items-center py-2 border-b border-gray-50">
                                                <span className="text-gray-500">Account Number</span>
                                                <span className="font-semibold text-gray-800">{bank.accountNumber}</span>
                                            </div>
                                            <div className="flex justify-between items-center py-2 border-b border-gray-50">
                                                <span className="text-gray-500">IBAN</span>
                                                <span className="font-semibold text-gray-800 text-xs">{bank.iban}</span>
                                            </div>
                                            <div className="flex justify-between items-center py-2">
                                                <span className="text-gray-500">Branch</span>
                                                <span className="font-semibold text-gray-800">{bank.branch}</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Easypaisa / JazzCash */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.7 }}
                                className="mt-6 bg-gradient-to-r from-blue-950 to-blue-900 rounded-2xl p-6 text-white"
                            >
                                <h3 className="font-bold text-lg mb-2">📱 Mobile Payments</h3>
                                <p className="text-blue-200 text-sm mb-3">
                                    You can also donate via Easypaisa or JazzCash:
                                </p>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-blue-300">Easypaisa / JazzCash</span>
                                        <span className="font-bold">0300-4788060</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-blue-300">Account Name</span>
                                        <span className="font-bold">Sahara For Life Trust</span>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </section>
            </div>
        );
    };

    export default DonatePKR;