import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import api from '../services/api';
import { STORAGE_URL } from '../services/config';

const donationAmounts = [5000, 10000, 25000, 50000, 100000, 250000];

const CardiacUnit = () => {
    const [selectedAmount, setSelectedAmount] = useState(null);
    const [customAmount, setCustomAmount] = useState('');
    const [form, setForm] = useState({ name: '', email: '', phone: '' });
    const [status, setStatus] = useState({ loading: false, success: false, error: null });
    
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    const finalAmount = selectedAmount || customAmount;

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // 1. Validation check for amount
        if (!finalAmount || Number(finalAmount) <= 0) {
            setStatus({ loading: false, success: false, error: 'Please select or enter a valid donation amount.' });
            return;
        }

        setStatus({ loading: true, success: false, error: null });

        try {
            await api.post('/donations', {
                donor_name: form.name,
                donor_email: form.email,
                donor_phone: form.phone,
                amount: Number(finalAmount), // Ensure it's a number
                currency: 'PKR',
                payment_method: 'bank_transfer',
                status: 'pending',
                appeal_id: 3,
            });

            setStatus({ loading: false, success: true, error: null });
            
            // Reset Form fields
            setForm({ name: '', email: '', phone: '' });
            setSelectedAmount(null);
            setCustomAmount('');

            // Clear success message after 5 seconds
            setTimeout(() => setStatus(prev => ({ ...prev, success: false })), 5000);
        } catch (error) {
            console.error('Error submitting donation:', error);
            setStatus({ 
                loading: false, 
                success: false, 
                error: error.response?.data?.message || 'Something went wrong. Please try again.' 
            });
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
                    /* FIXED: Using environmental STORAGE_URL instead of hardcoded localhost */
                    src={`${STORAGE_URL}/cardiac.jpg`}
                    alt="Cardiac Unit"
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
                        Urgent Appeal
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold text-white mb-4"
                    >
                        Cardiac Unit Appeal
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
                        <span className="text-white">Cardiac Unit</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Content */}
            <section ref={ref} className="py-20 px-6 md:px-20 bg-gray-50">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">

                    {/* Left - Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Save Heart Patients
                        </span>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">
                            Help Us Install A <span className="text-blue-950">Cardiac Cath Lab</span>
                        </h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            Heart disease is one of the leading causes of death in Pakistan.
                            Thousands of patients from remote areas of Narowal and surrounding
                            districts are unable to access cardiac care due to distance and cost.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            Help us install a state-of-the-art Cardiac Catheterization Laboratory
                            at Sughra Shafi Medical Complex to save thousands of heart patients
                            in remote areas of Pakistan — completely free of cost.
                        </p>

                        {/* Progress */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
                            <h3 className="font-bold text-blue-950 mb-4">Appeal Progress</h3>
                            <div className="flex justify-between text-sm text-gray-500 mb-2">
                                <span>Raised: <span className="text-blue-950 font-bold">PKR 8,000,000</span></span>
                                <span>Goal: <span className="text-blue-950 font-bold">PKR 20,000,000</span></span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={isInView ? { width: '40%' } : {}}
                                    transition={{ duration: 1.2, ease: 'easeOut' }}
                                    className="h-3 rounded-full bg-gradient-to-r from-blue-950 to-red-600"
                                />
                            </div>
                            <p className="text-right text-xs text-gray-400 mt-1">40% funded</p>
                        </div>

                        {/* Impact */}
                        <div className="bg-blue-950 rounded-2xl p-6 text-white">
                            <h3 className="font-bold text-lg mb-4">Your Donation Will:</h3>
                            <div className="space-y-2 text-sm">
                                {[
                                    '❤️ Save thousands of heart patients annually',
                                    '🏥 Provide free cardiac procedures',
                                    '🚑 Eliminate long distance travel for patients',
                                    '👨‍⚕️ Create jobs for cardiac specialists',
                                ].map((item, index) => (
                                    <div key={index} className="text-blue-200">{item}</div>
                                ))}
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
                            Donate To <span className="text-blue-950">Cardiac Unit</span>
                        </h2>

                        {/* Success Notification */}
                        {status.success && (
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-xl mb-6"
                            >
                                ✅ JazakAllah! Your donation registration for the Cardiac Unit has been received successfully.
                            </motion.div>
                        )}

                        {/* Error Notification */}
                        {status.error && (
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl mb-6"
                            >
                                ⚠️ {status.error}
                            </motion.div>
                        )}

                        <div className="grid grid-cols-3 gap-3 mb-6">
                            {donationAmounts.map((amount) => (
                                <motion.button
                                    key={amount}
                                    type="button" // Prevents form trigger behavior
                                    onClick={() => { setSelectedAmount(amount); setCustomAmount(''); }}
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

                        <div className="mb-6">
                            <label className="text-sm font-medium text-gray-700 mb-1 block">Custom Amount (PKR)</label>
                            <motion.input
                                whileFocus={{ scale: 1.01, boxShadow: '0 0 0 3px rgba(23,37,84,0.15)' }}
                                type="number"
                                min="1"
                                value={customAmount}
                                onChange={e => { setCustomAmount(e.target.value); setSelectedAmount(null); }}
                                placeholder="Enter custom amount"
                                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-950"
                            />
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

                            {finalAmount > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-blue-50 border border-blue-200 rounded-xl px-6 py-4 flex justify-between items-center"
                                >
                                    <span className="text-blue-950 font-medium">Total Donation:</span>
                                    <span className="text-blue-950 font-bold text-xl">
                                        PKR {Number(finalAmount).toLocaleString()}
                                    </span>
                                </motion.div>
                            )}

                            <motion.button
                                type="submit"
                                disabled={status.loading}
                                whileHover={!status.loading ? { scale: 1.03, boxShadow: '0 15px 35px rgba(220,38,38,0.4)', y: -2 } : {}}
                                whileTap={!status.loading ? { scale: 0.97 } : {}}
                                className={`w-full text-white py-4 rounded-xl font-semibold transition-colors duration-200 ${
                                    status.loading 
                                        ? 'bg-gray-400 cursor-not-allowed' 
                                        : 'bg-red-600 hover:bg-red-700'
                                    }`}
                            >
                                {status.loading ? 'Processing...' : 'Donate Now →'}
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default CardiacUnit;