import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { STORAGE_URL } from '../services/config';
import api from '../services/api';

const donationAmounts = [5000, 10000, 15000, 20000, 25000, 50000];

const DonateQurbani = () => {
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
                appeal_id: 1,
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

    const priceData = [
        { currency: 'PKR', goatSheep: '65,000', cowShare: '28,000', fullCow: '196,000' },
        { currency: 'US Dollar', goatSheep: '230', cowShare: '100', fullCow: '700' },
        { currency: 'UK Pound', goatSheep: '175', cowShare: '75', fullCow: '520' },
        { currency: 'Euro', goatSheep: '200', cowShare: '85', fullCow: '600' },
        { currency: 'CAD Dollar', goatSheep: '325', cowShare: '140', fullCow: '970' },
        { currency: 'AUD Dollar', goatSheep: '330', cowShare: '140', fullCow: '990' },
        { currency: 'AED', goatSheep: '855', cowShare: '370', fullCow: '2,580' },
    ];

    return (
        <div className="pt-[112px]">
            {/* Page Hero */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative h-80 flex items-center justify-center overflow-hidden"
            >
                <img
                    src="https://saharaforlife.org/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-05-at-1.02.37-PM.jpeg"
                    alt="Qurbani"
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
                        Eid Ul Adha Appeal
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold text-white mb-4"
                    >
                        Donate Qurbani 2026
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
                        <span className="text-white">Donate Qurbani</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Content Section */}
            <section ref={ref} className="py-20 px-4 md:px-20 bg-gray-50">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
                    
                    {/* Left Column - Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Eid Ul Adha 2026
                        </span>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">
                            Give The Gift of <span className="text-blue-950">Qurbani</span>
                        </h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            This Eid ul Adha, give the gift of Qurbani to those who cannot
                            afford it. Your sacrifice will feed hundreds of underprivileged
                            families across Pakistan.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            Sahara For Life Trust will purchase, slaughter and distribute
                            your Qurbani meat to the most deserving families in remote areas
                            of Pakistan on your behalf.
                        </p>

                        {/* What's Included Card */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
                            <h3 className="font-bold text-blue-950 mb-4">What Your Qurbani Includes:</h3>
                            <div className="space-y-3">
                                {[
                                    '🐄 One share of a cow or full goat',
                                    '🔪 Professional slaughter by trained staff',
                                    '📦 Distribution to deserving families',
                                    '📸 Photo/video update of your Qurbani',
                                    '🧾 Digital receipt for your records',
                                ].map((item, index) => (
                                    <div key={index} className="flex items-center gap-3 text-sm text-gray-600">
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* International Pricing Table */}
                        <div className="bg-blue-950 rounded-2xl p-6 text-white overflow-x-auto shadow-md">
                            <h3 className="font-bold text-lg mb-4">Qurbani Prices 2026 (International)</h3>
                            <table className="w-full text-sm min-w-[400px]">
                                <thead>
                                    <tr className="border-b border-white/20">
                                        <th className="text-left py-2 font-semibold text-blue-200">Currency</th>
                                        <th className="text-left py-2 font-semibold text-blue-200">Goat/Sheep</th>
                                        <th className="text-left py-2 font-semibold text-blue-200">Cow Share</th>
                                        <th className="text-left py-2 font-semibold text-blue-200">Full Cow</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {priceData.map((item, idx) => (
                                        <tr key={idx} className="border-b border-white/10 last:border-0 hover:bg-white/5 transition-colors">
                                            <td className="py-2 font-medium">{item.currency}</td>
                                            <td className="py-2">{item.goatSheep}</td>
                                            <td className="py-2">{item.cowShare}</td>
                                            <td className="py-2">{item.fullCow}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <p className="text-xs text-blue-300 mt-4 text-center">
                                * Prices are per animal/share. For cow shares, 7 shares make one full cow.
                            </p>
                        </div>
                    </motion.div>

                    {/* Right Column - Donation Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <h2 className="text-3xl font-bold text-gray-900 mb-8">
                            Donate <span className="text-blue-950">Now</span>
                        </h2>

                        {submitted && (
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-xl mb-6"
                            >
                                ✅ JazakAllah! Your Qurbani donation has been received.
                            </motion.div>
                        )}

                        {/* Preset Amount Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                            {donationAmounts.map((amount) => (
                                <motion.button
                                    type="button"
                                    key={amount}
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

                        {/* Custom Amount Entry */}
                        <div className="mb-6">
                            <label className="text-sm font-medium text-gray-700 mb-1 block">Custom Amount (PKR)</label>
                            <motion.input
                                whileFocus={{ scale: 1.01, boxShadow: '0 0 0 3px rgba(23,37,84,0.15)' }}
                                type="number"
                                value={customAmount}
                                onChange={e => { setCustomAmount(e.target.value); setSelectedAmount(null); }}
                                placeholder="Enter custom amount"
                                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-950"
                            />
                        </div>

                        {/* Donor Information Fields */}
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

                            {/* Sticky Dynamic Checkout Preview */}
                            {(selectedAmount || customAmount) && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-blue-50 border border-blue-200 rounded-xl px-6 py-4 flex justify-between items-center"
                                Mention
                                >
                                    <span className="text-blue-950 font-medium">Total Donation:</span>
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
                                Donate Qurbani Now →
                            </motion.button>
                        </form>
                    </motion.div>

                </div>
            </section>
        </div>
    );
};

export default DonateQurbani;