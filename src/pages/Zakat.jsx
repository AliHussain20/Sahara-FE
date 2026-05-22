import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import api from '../services/api';
import { STORAGE_URL } from '../services/config';

const donationAmounts = [1000, 2500, 5000, 10000, 25000, 50000];

const Zakat = () => {
    const [selectedAmount, setSelectedAmount] = useState(null);
    const [customAmount, setCustomAmount] = useState('');
    const [form, setForm] = useState({ name: '', email: '', phone: '' });
    const [submitted, setSubmitted] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');

        const finalAmount = selectedAmount || customAmount;
        
        // Validation: Ensure an amount is chosen
        if (!finalAmount || Number(finalAmount) <= 0) {
            setErrorMessage('Please select or enter a valid Zakat amount.');
            return;
        }

        try {
            await api.post('/donations', {
                donor_name: form.name,
                donor_email: form.email,
                donor_phone: form.phone,
                amount: finalAmount,
                currency: 'PKR',
                payment_method: 'bank_transfer',
                status: 'pending',
                appeal_id: 2,
            });
            
            setSubmitted(true);
            setTimeout(() => setSubmitted(false), 4000);
            
            // Reset form states
            setForm({ name: '', email: '', phone: '' });
            setSelectedAmount(null);
            setCustomAmount('');
        } catch (error) {
            console.error('Error submitting donation:', error);
            setErrorMessage('Something went wrong. Please try again.');
        }
    };

    return (
        <div className="pt-[112px]">

            {/* Hero */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative h-80 flex items-center justify-center overflow-hidden"
            >
                <img
                    src={`${STORAGE_URL}/zakat.jpg`} // Dynamically uses your config URL
                    alt="Zakat Appeal"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-blue-950/70" />
                <div className="text-center relative z-10">
                    <motion.p
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-red-400 font-semibold text-sm uppercase tracking-widest mb-3"
                    >
                        Zakat Appeal
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold text-white mb-4"
                    >
                        Give Your Zakat
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-sm"
                    >
                        <span>Home</span>
                        <span>›</span>
                        <span>Appeals</span>
                        <span>›</span>
                        <span className="text-white">Zakat</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Content Section */}
            <section ref={ref} className="py-20 px-6 md:px-20 bg-gray-50">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">

                    {/* Left - Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Fulfill Your Obligation
                        </span>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">
                            Give Your <span className="text-blue-950">Zakat</span> Here
                        </h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            Zakat is one of the five pillars of Islam. By giving your Zakat
                            to Sahara For Life Trust you are helping provide free healthcare
                            to millions of patients at Sughra Shafi Medical Complex Narowal.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            Your Zakat is used to cover the costs of free medical treatment,
                            medicines, diagnostics and surgical procedures for patients who
                            cannot afford to pay for healthcare.
                        </p>

                        {/* Why Give Zakat Here */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
                            <h3 className="font-bold text-blue-950 mb-4">Why Give Zakat to SFLT?</h3>
                            <div className="space-y-3">
                                {[
                                    '✅ Zakat certified by leading Islamic scholars',
                                    '✅ 100% of Zakat goes to deserving patients',
                                    '✅ Certified by Pakistan Centre for Philanthropy',
                                    '✅ Full financial transparency & audit reports',
                                    '✅ Over 6 million patients treated free of cost',
                                ].map((item, index) => (
                                    <div key={index} className="text-sm text-gray-600">{item}</div>
                                ))}
                            </div>
                        </div>

                        {/* Nisab Info */}
                        <div className="bg-blue-950 rounded-2xl p-6 text-white">
                            <h3 className="font-bold text-lg mb-2">Zakat Nisab 2026</h3>
                            <p className="text-blue-200 text-sm mb-3">
                                Zakat is obligatory on Muslims who possess wealth above the Nisab threshold for one lunar year.
                            </p>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between border-b border-white/10 pb-2">
                                    <span className="text-blue-200">Gold Nisab (87.48g)</span>
                                    <span className="font-bold">~PKR 1,500,000</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-blue-200">Zakat Rate</span>
                                    <span className="font-bold">2.5% of total wealth</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right - Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <h2 className="text-3xl font-bold text-gray-900 mb-8">
                            Pay Your <span className="text-blue-950">Zakat</span>
                        </h2>

                        {/* Success Message */}
                        {submitted && (
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-xl mb-6"
                            >
                                ✅ JazakAllah! Your Zakat has been received. May Allah accept it.
                            </motion.div>
                        )}

                        {/* Error Message */}
                        {errorMessage && (
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl mb-6"
                            >
                                ❌ {errorMessage}
                            </motion.div>
                        )}

                        <div className="grid grid-cols-3 gap-3 mb-6">
                            {donationAmounts.map((amount) => (
                                <motion.button
                                    key={amount}
                                    type="button" // Prevents unintentional form submission
                                    onClick={() => { setSelectedAmount(amount); setCustomAmount(''); setErrorMessage(''); }}
                                    whileHover={{ scale: 1.05, y: -3 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={`py-3 rounded-xl font-semibold text-sm border-2 transition-all duration-200 ${
                                        selectedAmount === amount
                                            ? 'bg-blue-950 text-white border-blue-950 shadow-lg'
                                            : 'bg-white text-gray-700 border-gray-200 hover:border-blue-950'
                                    }`}
                                >
                                    PKR {amount.toLocaleString()}
                                </motion.button>
                            ))}
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="mb-2">
                                <label htmlFor="custom-amount" className="text-sm font-medium text-gray-700 mb-1 block">Custom Amount (PKR)</label>
                                <motion.input
                                    id="custom-amount"
                                    whileFocus={{ scale: 1.01, boxShadow: '0 0 0 3px rgba(23,37,84,0.15)' }}
                                    type="number"
                                    min="1"
                                    value={customAmount}
                                    onChange={e => { setCustomAmount(e.target.value); setSelectedAmount(null); setErrorMessage(''); }}
                                    placeholder="Enter your Zakat amount"
                                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-950"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="donor-name" className="text-sm font-medium text-gray-700 mb-1 block">Full Name *</label>
                                    <motion.input
                                        id="donor-name"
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
                                    <label htmlFor="donor-email" className="text-sm font-medium text-gray-700 mb-1 block">Email *</label>
                                    <motion.input
                                        id="donor-email"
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
                                <label htmlFor="donor-phone" className="text-sm font-medium text-gray-700 mb-1 block">Phone *</label>
                                <motion.input
                                    id="donor-phone"
                                    whileFocus={{ scale: 1.01, boxShadow: '0 0 0 3px rgba(23,37,84,0.15)' }}
                                    type="tel"
                                    required
                                    value={form.phone}
                                    onChange={e => setForm({ ...form, phone: e.target.value })}
                                    placeholder="Your phone number"
                                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-950"
                                />
                            </div>

                            {/* Summary Badge */}
                            {(selectedAmount || customAmount) && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-blue-50 border border-blue-200 rounded-xl px-6 py-4 flex justify-between items-center"
                                >
                                    <span className="text-blue-950 font-medium">Zakat Amount:</span>
                                    <span className="text-blue-950 font-bold text-xl">
                                        PKR {Number(selectedAmount || customAmount).toLocaleString()}
                                    </span>
                                </motion.div>
                            )}

                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.03, boxShadow: '0 15px 35px rgba(220,38,38,0.4)', y: -2 }}
                                whileTap={{ scale: 0.97 }}
                                className="w-full bg-red-600 text-white py-4 rounded-xl font-semibold hover:bg-red-700 transition-colors duration-200"
                            >
                                Give Zakat Now →
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Zakat;