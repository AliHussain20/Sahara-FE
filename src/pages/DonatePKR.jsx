import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import api from '../services/api';
import { STORAGE_URL } from '../services/config';

const donationAmounts = [500, 1000, 2500, 5000, 10000, 25000];

// Complete Production-Ready Bank Data List
const zakatBanks = [
    { id: 'abl', name: 'Allied Bank Limited', accountTitle: 'Sahara For Life Trust', accountNumber: '0700-0010000785860011', iban: 'PK72ABPA0010000785860011', branch: 'Abid Majeed Road, Lahore' },
    { id: 'albaraka', name: 'Al Barka Bank Limited', accountTitle: 'Sahara For Life Trust', accountNumber: '01103-52833-013', iban: 'PK79AIIN0000110352833013', branch: 'Shadman Colony, Lahore' },
    { id: 'meezan', name: 'Meezan Bank', accountTitle: 'Sahara For Life Trust', accountNumber: '0201-0100645304', iban: 'PK77MEZN0002010100645304', branch: 'Gulberg, Lahore' },
    { id: 'faysal', name: 'Faysal Bank', accountTitle: 'Sahara For Life Trust', accountNumber: '0147-2002442-149', iban: 'PK65FAYS0001472002442149', branch: 'Upper Mall, Lahore' },
    { id: 'askari', name: 'Askari Commercial Bank', accountTitle: 'Sahara For Life Trust', accountNumber: '0021-0100021216', iban: 'PK13ASCM0000210100021216', branch: 'Gulberg III, Lahore' },
    { id: 'ubl', name: 'United Bank Limited', accountTitle: 'Sahara For Life Trust', accountNumber: '0144-01116921', iban: 'PK63UNIL0112014401116921', branch: 'Railway Road, Narowal' },
    { id: 'alfalah', name: 'Bank Alfalah', accountTitle: 'Sahara For Life Trust', accountNumber: '200200430360201', iban: 'PK68BKIP0200200430360201', branch: 'Jail Road, Lahore' },
    { id: 'mcb', name: 'Muslim Commercial Bank', accountTitle: 'Sahara For Life Trust', accountNumber: '0963-03-01-0000340', iban: 'PK81MUCB0096303010000340', branch: 'Fortress Stadium, Lahore' },
    { id: 'nbp', name: 'National Bank of Pakistan', accountTitle: 'Sahara For Life Trust', accountNumber: '0356-4042356367', iban: 'PK50NBPA0356004042356367', branch: 'Girja Chowk, Cantt, Lahore' },
    { id: 'soneri', name: 'Soneri Bank Limited', accountTitle: 'Sahara For Life Trust', accountNumber: '20001297617', iban: 'PK13SONE0000120001297617', branch: 'Shahrah-e-Quaid-e-Azam, Lahore' },
    { id: 'mcbislamic', name: 'MCB Islamic Bank Ltd', accountTitle: 'Sahara For Life Trust', accountNumber: '0441000586990001', iban: 'PK40MCIB0441000586990001', branch: 'Cavalry Ground, Lahore' },
    { id: 'js', name: 'JS BANK', accountTitle: 'Sahara For Life Trust', accountNumber: '9009-0000115929', iban: 'PK10JSBL9009000000115929', branch: 'Upper Mall Branch, Lahore' },
    { id: 'makramahz', name: 'Bank Makramah Limited (Zakat)', accountTitle: 'Sahara For Life Trust', accountNumber: '01-11-03-20620-714-100230', iban: 'PK16SUMB1103087140100230', branch: 'Narowal' },
    { id: 'alhabib', name: 'Bank Al Habib', accountTitle: 'Sahara For Life Trust', accountNumber: '0002-0071-066357-50-7', iban: 'PK69BAHL0002007106635750', branch: 'Shahrah-e-Quaid-e-Azam, Lahore' },
    { id: 'samba', name: 'SAMBA Bank Limited', accountTitle: 'Sahara For Life Trust', accountNumber: '2000173455', iban: 'PK94samb000002000173455', branch: 'Mian Sarwar Road, Lahore' }
];

const sadqaBanks = [
    { id: 'makramahs', name: 'Bank Makramah Limited (Sadqa)', accountTitle: 'Sahara For Life Trust', accountNumber: 'N/A', iban: 'PK30SUMB9904227140101562', branch: 'Township, Lahore' }
];

const DonatePKR = () => {
    const searchParams = new URLSearchParams(window.location.search);
    const appealId = searchParams.get('appeal_id');
    const appealName = searchParams.get('appeal');

    const [selectedAmount, setSelectedAmount] = useState(null);
    const [customAmount, setCustomAmount] = useState('');
    const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
    const [submitted, setSubmitted] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    
    // Popup Modal States
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [showBankDetails, setShowBankDetails] = useState(false);
    const [activeBankTab, setActiveBankTab] = useState('zakat');

    const ref = useRef(null);
    const bankDetailsContainerRef = useRef(null);
    const isInView = useInView(ref, { once: true });

    const handleOpenGatewayModal = (e) => {
        e.preventDefault();
        setErrorMessage('');
        const finalAmount = selectedAmount || customAmount;
        if (!finalAmount || Number(finalAmount) <= 0) {
            setErrorMessage('Please select or enter a valid donation amount.');
            return;
        }
        setIsModalOpen(true);
    };

    const handleScrollToBank = (bankId) => {
        const targetElement = document.getElementById(`bankcard-${bankId}`);
        const container = bankDetailsContainerRef.current;
        
        if (targetElement && container) {
            const containerTop = container.offsetTop;
            const elementTop = targetElement.offsetTop;
            const scrollTarget = elementTop - containerTop - 12;

            container.scrollTo({
                top: scrollTarget,
                behavior: 'smooth'
            });
        }
    };

    const handleSelectPaymentMethod = async (method) => {
        const finalAmount = selectedAmount || customAmount;
        
        if (method === 'bank_transfer') {
            setShowBankDetails(true);
            return;
        }

        try {
            if (method === 'stripe') {
                alert('Redirecting to Stripe payment gateway...');
            } else if (method === 'paypal') {
                alert('Redirecting to PayPal payment gateway...');
            }

            setIsModalOpen(false);
            await api.post('/donations', {
                donor_name: form.name,
                donor_email: form.email,
                donor_phone: form.phone,
                amount: finalAmount,
                currency: 'PKR',
                payment_method: method,
                status: 'pending',
                appeal_id: appealId ? Number(appealId) : null,
                donor_message: form.message || null,
            });

            setSubmitted(true);
            clearForm();
        } catch (error) {
            console.error(`Error processing ${method} donation:`, error);
            setErrorMessage('Gateway routing failed. Please try another method.');
        }
    };

    const handleConfirmBankTransfer = async () => {
        const finalAmount = selectedAmount || customAmount;
        try {
            await api.post('/donations', {
                donor_name: form.name,
                donor_email: form.email,
                donor_phone: form.phone,
                amount: finalAmount,
                currency: 'PKR',
                payment_method: 'bank_transfer',
                status: 'pending',
                appeal_id: appealId ? Number(appealId) : null,
                donor_message: form.message || null,
            });

            setIsModalOpen(false);
            setShowBankDetails(false);
            setSubmitted(true);
            clearForm();
        } catch (error) {
            console.error('Error submitting offline logging:', error);
            setErrorMessage('Failed to log donation transaction. Please check back.');
        }
    };

    const clearForm = () => {
        setForm({ name: '', email: '', phone: '', message: '' });
        setSelectedAmount(null);
        setCustomAmount('');
        setTimeout(() => setSubmitted(false), 5000);
    };

    return (
        <div className="pt-[112px] relative min-h-screen bg-gray-50">
            {/* Page Hero */}
            <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}
                className="relative h-64 flex items-center justify-center overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)' }}
            >
                <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-600/10 rounded-full translate-x-1/2 translate-y-1/2" />
                <div className="text-center relative z-10">
                    <p className="text-red-400 font-semibold text-sm uppercase tracking-widest mb-3">Support Us</p>
                    <h1 className="text-5xl font-bold text-white mb-4">Donate in PKR</h1>
                    <div className="flex items-center justify-center gap-2 text-blue-300 text-sm">
                        <span>Home</span><span>›</span><span className="text-white">Donate in PKR</span>
                    </div>
                </div>
            </motion.div>

            {/* Main Area */}
            <section ref={ref} className="py-20 px-6 md:px-20">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
                    
                    {/* Left Column - Form */}
                    <motion.div initial={{ opacity: 0, x: -60 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">Make A Difference</span>
                        <h2 className="text-3xl font-bold text-gray-900 mb-8">
                            {appealName ? <>Donating For <span className="text-blue-950">{appealName}</span></> : <>Choose Your <span className="text-blue-950">Donation</span></>}
                        </h2>

                        {submitted && (
                            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-xl mb-6">
                                ✅ Thank you! Your donation request records have been logged successfully.
                            </motion.div>
                        )}

                        {errorMessage && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl mb-6 text-sm">
                                ⚠️ {errorMessage}
                            </div>
                        )}

                        <div className="grid grid-cols-3 gap-3 mb-6">
                            {donationAmounts.map((amount) => (
                                <motion.button
                                    key={amount} type="button"
                                    onClick={() => { setSelectedAmount(amount); setCustomAmount(''); }}
                                    whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}
                                    className={`py-3 rounded-xl font-semibold text-sm border-2 transition-all duration-200 ${selectedAmount === amount ? 'bg-blue-950 text-white border-blue-950 shadow-lg' : 'bg-white text-gray-700 border-gray-200 hover:border-blue-950'}`}
                                >
                                    PKR {amount.toLocaleString()}
                                </motion.button>
                            ))}
                        </div>

                        <div className="mb-6">
                            <label className="text-sm font-medium text-gray-700 mb-1 block">Or Enter Custom Amount (PKR)</label>
                            <motion.input
                                whileFocus={{ scale: 1.01 }} type="number" value={customAmount} min="1"
                                onChange={e => { setCustomAmount(e.target.value); setSelectedAmount(null); }}
                                placeholder="Enter amount in PKR"
                                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-950"
                            />
                        </div>

                        <form onSubmit={handleOpenGatewayModal} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-1 block">Full Name *</label>
                                    <input type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your full name" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-950" />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-1 block">Email *</label>
                                    <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Your email" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-950" />
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-1 block">Phone *</label>
                                <input type="tel" required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Your phone number" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-950" />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-1 block">Message (Optional)</label>
                                <textarea rows={3} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Any special instructions..." className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-950 resize-none" />
                            </div>

                            <div className="min-h-[60px]">
                                {(selectedAmount || customAmount) && (
                                    <div className="bg-blue-50 border border-blue-200 rounded-xl px-6 py-4 flex justify-between items-center">
                                        <span className="text-blue-950 font-medium">Total Donation:</span>
                                        <span className="text-blue-950 font-bold text-xl">PKR {Number(selectedAmount || customAmount).toLocaleString()}</span>
                                    </div>
                                )}
                            </div>

                            <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full bg-red-600 text-white py-4 rounded-xl font-semibold hover:bg-red-700 transition-colors">
                                Donate Now →
                            </motion.button>
                        </form>
                    </motion.div>

                    {/* Right Column - Mission Info Card */}
                    <motion.div initial={{ opacity: 0, x: 60 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }} className="flex flex-col justify-center">
                        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-md border-t-4 border-t-blue-950">
                            <h3 className="text-2xl font-bold text-blue-950 mb-4">Empower Lives Through Your Support</h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-6">
                                Your contributions directly fund healthcare diagnostics, medical trust camps, clean water initiatives, and sustainable life upgrades for deserving families through **Sahara For Life Trust**.
                            </p>
                            <div className="space-y-4 bg-gray-50 p-4 rounded-xl text-xs text-gray-500">
                                <div className="flex gap-2"><span>✔</span><p>Secure SSL encrypted transactional integrations.</p></div>
                                <div className="flex gap-2"><span>✔</span><p>Transparent funds application audits tracking.</p></div>
                                <div className="flex gap-2"><span>✔</span><p>Zakat and Sadqa streams strictly segregated as per standards.</p></div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Popup Modal Window */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
                        {/* Backdrop */}
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => { setIsModalOpen(false); setShowBankDetails(false); }} className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
                        
                        {/* Box Panel */}
                        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative z-10 max-h-[90vh] flex flex-col">
                            
                            {/* Modal Header */}
                            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-blue-950 text-white shrink-0">
                                <div>
                                    <h3 className="font-bold text-xl">Select Payment Method</h3>
                                    <p className="text-xs text-blue-200 mt-1">Donation Amount: PKR {Number(selectedAmount || customAmount).toLocaleString()}</p>
                                </div>
                                <button type="button" onClick={() => { setIsModalOpen(false); setShowBankDetails(false); }} className="text-white/80 hover:text-white font-bold text-xl">✕</button>
                            </div>

                            {/* Modal Body Container */}
                            <div className="p-6 flex-1 flex flex-col overflow-hidden">
                                {!showBankDetails ? (
                                    /* Method Chooser View */
                                    <div className="space-y-4 overflow-y-auto">
                                        <p className="text-sm text-gray-500 mb-4">Please select your preferred option to complete the transaction safely:</p>
                                        
                                        <button onClick={() => handleSelectPaymentMethod('bank_transfer')} className="w-full group p-4 border border-gray-200 rounded-2xl flex items-center justify-between hover:border-blue-950 hover:bg-blue-50/50 transition-all">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-950 flex items-center justify-center font-bold text-lg">🏦</div>
                                                <div className="text-left">
                                                    <h4 className="font-bold text-gray-900 group-hover:text-blue-950">Local / International Bank Transfer</h4>
                                                    <p className="text-xs text-gray-500">View checking account numbers and IBAN routes</p>
                                                </div>
                                            </div>
                                            <span className="text-xl font-bold text-gray-400 group-hover:text-blue-950">→</span>
                                        </button>

                                        <button onClick={() => handleSelectPaymentMethod('stripe')} className="w-full group p-4 border border-gray-200 rounded-2xl flex items-center justify-between hover:border-indigo-600 hover:bg-indigo-50/40 transition-all">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm">Stripe</div>
                                                <div className="text-left">
                                                    <h4 className="font-bold text-gray-900 group-hover:text-indigo-600">Credit or Debit Card (Stripe)</h4>
                                                    <p className="text-xs text-gray-500">Visa, Mastercard, AMEX global processing instantly</p>
                                                </div>
                                            </div>
                                            <span className="text-xl font-bold text-gray-400 group-hover:text-indigo-600">→</span>
                                        </button>

                                        <button onClick={() => handleSelectPaymentMethod('paypal')} className="w-full group p-4 border border-gray-200 rounded-2xl flex items-center justify-between hover:border-amber-500 hover:bg-amber-50/40 transition-all">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-sm">PayPal</div>
                                                <div className="text-left">
                                                    <h4 className="font-bold text-gray-900 group-hover:text-amber-600">PayPal Checkout</h4>
                                                    <p className="text-xs text-gray-500">Donate directly via international PayPal wallets</p>
                                                </div>
                                            </div>
                                            <span className="text-xl font-bold text-gray-400 group-hover:text-amber-500">→</span>
                                        </button>
                                    </div>
                                ) : (
                                    /* Bank Transfer Detailed Ledger View */
                                    <div className="flex flex-col h-full overflow-hidden">
                                        <button type="button" onClick={() => setShowBankDetails(false)} className="text-xs font-semibold text-blue-950 mb-3 inline-block hover:underline self-start">← Change Method Selection</button>
                                        
                                        {/* Zakat vs Sadqa Tabs */}
                                        <div className="flex border-b border-gray-200 mb-3 shrink-0">
                                            <button type="button" onClick={() => setActiveBankTab('zakat')} className={`flex-1 py-2 font-bold text-sm border-b-2 transition-all ${activeBankTab === 'zakat' ? 'border-blue-950 text-blue-950' : 'border-transparent text-gray-400'}`}>
                                                Zakat Accounts ({zakatBanks.length})
                                            </button>
                                            <button type="button" onClick={() => setActiveBankTab('sadqa')} className={`flex-1 py-2 font-bold text-sm border-b-2 transition-all ${activeBankTab === 'sadqa' ? 'border-blue-950 text-blue-950' : 'border-transparent text-gray-400'}`}>
                                                Sadqa Account ({sadqaBanks.length})
                                            </button>
                                        </div>

                                        {/* Quick Jump Bank Shortcut Links Ribbon */}
                                        <div className="mb-4 p-2.5 bg-gray-100/80 rounded-xl shrink-0">
                                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1.5 px-1">Available Banks Ledger Index (Click to jump):</p>
                                            <div className="flex flex-wrap gap-1.5 max-h-[72px] overflow-y-auto pr-1 text-[11px]">
                                                {(activeBankTab === 'zakat' ? zakatBanks : sadqaBanks).map((bank) => (
                                                    <button
                                                        key={bank.id}
                                                        type="button"
                                                        onClick={() => handleScrollToBank(bank.id)}
                                                        className="px-2.5 py-1 bg-white hover:bg-blue-950 hover:text-white border border-gray-200 rounded-lg text-gray-700 font-medium transition-all shadow-sm active:scale-95"
                                                    >
                                                        {bank.name.replace(' Limited', '').replace(' Bank', '')}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Scrollable Bank Info Cards Listing Layout */}
                                        <div ref={bankDetailsContainerRef} className="space-y-4 overflow-y-auto pr-1 flex-1 scroll-smooth">
                                            {(activeBankTab === 'zakat' ? zakatBanks : sadqaBanks).map((bank) => (
                                                <div id={`bankcard-${bank.id}`} key={bank.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-xs text-gray-700 transition-all hover:border-gray-300">
                                                    <h5 className="font-bold text-sm text-blue-950 mb-2 border-b pb-1 flex items-center justify-between">
                                                        <span>{bank.name}</span>
                                                        <span className="text-[10px] bg-blue-100 text-blue-950 px-2 py-0.5 rounded-full font-normal">Active</span>
                                                    </h5>
                                                    <div className="grid grid-cols-2 gap-y-1.5">
                                                        <span className="text-gray-400">Title:</span> <span className="font-medium text-right text-gray-900">{bank.accountTitle}</span>
                                                        <span className="text-gray-400">Account No:</span> <span className="font-semibold text-right text-gray-900">{bank.accountNumber}</span>
                                                        <span className="text-gray-400">IBAN:</span> <span className="font-mono text-right text-[11px] font-bold text-blue-950 bg-gray-100 px-1 rounded select-all">{bank.iban}</span>
                                                        <span className="text-gray-400">Branch:</span> <span className="font-medium text-right text-gray-500">{bank.branch}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Modal Bottom Confirm CTA Section */}
                                        <div className="mt-4 pt-3 border-t flex flex-col gap-3 shrink-0">
                                            <p className="text-[11px] text-gray-400 leading-tight">Please execute the wire transfer via your banking application using the parameters displayed above. Click below to complete filing your reference log statement.</p>
                                            <button type="button" onClick={handleConfirmBankTransfer} className="w-full bg-blue-950 text-white font-semibold py-3 rounded-xl hover:bg-blue-900 transition-colors text-sm shadow-md">
                                                I Have Transferred via Bank →
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default DonatePKR;