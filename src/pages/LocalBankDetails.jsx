// import React, { useRef } from 'react';
// import { motion, useInView } from 'framer-motion';

// const banks = [
//     {
//         name: 'Meezan Bank',
//         accountTitle: 'Sahara For Life Trust',
//         accountNumber: '0290-0101397743',
//         iban: 'PK57MEZN0002900101397743',
//         branch: 'Lahore Cantt Branch',
//         swiftCode: 'MEZNPKKA',
//         icon: '🏦',
//     },
//     {
//         name: 'HBL Bank',
//         accountTitle: 'Sahara For Life Trust',
//         accountNumber: '14427000397303',
//         iban: 'PK23HABB0014427000397303',
//         branch: 'Lahore Cantt Branch',
//         swiftCode: 'HABBPKKA',
//         icon: '🏦',
//     },
//     {
//         name: 'Allied Bank',
//         accountTitle: 'Sahara For Life Trust',
//         accountNumber: '0010009004748450',
//         iban: 'PK02ABPA0010009004748450',
//         branch: 'Main Branch Lahore',
//         swiftCode: 'ABPAPKKA',
//         icon: '🏦',
//     },
//     {
//         name: 'Muslim Commercial Bank',
//         accountTitle: 'Sahara For Life Trust',
//         accountNumber: '0134001600007515',
//         iban: 'PK42MUCB0134001600007515',
//         branch: 'Lahore Cantt Branch',
//         swiftCode: 'MUCBPKKA',
//         icon: '🏦',
//     },
// ];

// const LocalBankDetails = () => {
//     const ref = useRef(null);
//     const isInView = useInView(ref, { once: true });

//     return (
//         <div className="pt-[112px]">

//             {/* Page Hero */}
//             <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ duration: 0.8 }}
//                 className="relative h-64 flex items-center justify-center overflow-hidden"
//                 style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)' }}
//             >
//                 <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
//                 <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-600/10 rounded-full translate-x-1/2 translate-y-1/2" />
//                 <div className="text-center relative z-10">
//                     <motion.p
//                         initial={{ opacity: 0, y: -20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.2 }}
//                         className="text-red-400 font-semibold text-sm uppercase tracking-widest mb-3"
//                     >
//                         Donate Via Bank
//                     </motion.p>
//                     <motion.h1
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.3 }}
//                         className="text-5xl font-bold text-white mb-4"
//                     >
//                         Local Bank Details
//                     </motion.h1>
//                     <motion.div
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         transition={{ delay: 0.4 }}
//                         className="flex items-center justify-center gap-2 text-blue-300 text-sm"
//                     >
//                         <span>Home</span>
//                         <span>›</span>
//                         <span>Donate</span>
//                         <span>›</span>
//                         <span className="text-white">Local Bank Details</span>
//                     </motion.div>
//                 </div>
//             </motion.div>

//             {/* Banks Section */}
//             <section ref={ref} className="py-20 px-20 bg-gray-50">
//                 <div className="max-w-4xl mx-auto">

//                     {/* Heading */}
//                     <motion.div
//                         initial={{ opacity: 0, y: 40 }}
//                         animate={isInView ? { opacity: 1, y: 0 } : {}}
//                         transition={{ duration: 0.6 }}
//                         className="text-center mb-14"
//                     >
//                         <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
//                             Pakistan Accounts
//                         </span>
//                         <h2 className="text-4xl font-bold text-gray-900 mb-4">
//                             Local <span className="text-blue-950">Bank Accounts</span>
//                         </h2>
//                         <p className="text-gray-500 max-w-xl mx-auto">
//                             Transfer your donation directly to any of our local bank accounts
//                             below. Please send your payment proof to info@saharaforlife.org
//                         </p>
//                     </motion.div>

//                     {/* Info Banner */}
//                     <motion.div
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={isInView ? { opacity: 1, y: 0 } : {}}
//                         transition={{ delay: 0.2 }}
//                         className="bg-blue-950 rounded-2xl p-6 mb-10 flex items-center gap-6 text-white"
//                     >
//                         <div className="text-5xl">📱</div>
//                         <div>
//                             <h3 className="font-bold text-lg mb-1">Also Available on Easypaisa & JazzCash</h3>
//                             <p className="text-blue-200 text-sm">
//                                 Mobile Number: <strong className="text-white">0300-4788060</strong> — Account Name: Sahara For Life Trust
//                             </p>
//                         </div>
//                     </motion.div>

//                     {/* Bank Cards */}
//                     <div className="space-y-6">
//                         {banks.map((bank, index) => (
//                             <motion.div
//                                 key={bank.name}
//                                 initial={{ opacity: 0, y: 40 }}
//                                 animate={isInView ? { opacity: 1, y: 0 } : {}}
//                                 transition={{ delay: index * 0.12, duration: 0.5 }}
//                                 whileHover={{
//                                     y: -6,
//                                     boxShadow: '0 30px 60px rgba(0,0,0,0.1)',
//                                     scale: 1.01,
//                                 }}
//                                 transition={{ type: 'spring', stiffness: 300 }}
//                                 className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
//                             >
//                                 {/* Bank Header */}
//                                 <div className="flex items-center gap-4 mb-6">
//                                     <div className="w-12 h-12 bg-blue-950 rounded-xl flex items-center justify-center text-white font-bold text-lg">
//                                         {bank.name.charAt(0)}
//                                     </div>
//                                     <div>
//                                         <h3 className="font-bold text-blue-950 text-xl">{bank.name}</h3>
//                                         <p className="text-gray-400 text-sm">{bank.branch}</p>
//                                     </div>
//                                 </div>

//                                 {/* Bank Details Grid */}
//                                 <div className="grid grid-cols-2 gap-4">
//                                     {[
//                                         { label: 'Account Title', value: bank.accountTitle },
//                                         { label: 'Account Number', value: bank.accountNumber },
//                                         { label: 'IBAN', value: bank.iban },
//                                         { label: 'Swift Code', value: bank.swiftCode },
//                                     ].map((detail) => (
//                                         <div key={detail.label} className="bg-gray-50 rounded-xl p-4">
//                                             <p className="text-gray-400 text-xs mb-1">{detail.label}</p>
//                                             <p className="font-semibold text-gray-800 text-sm">{detail.value}</p>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </motion.div>
//                         ))}
//                     </div>

//                     {/* After Transfer Note */}
//                     <motion.div
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={isInView ? { opacity: 1, y: 0 } : {}}
//                         transition={{ delay: 0.6 }}
//                         className="mt-10 bg-red-50 border border-red-100 rounded-2xl p-6"
//                     >
//                         <h3 className="font-bold text-red-600 mb-2">📌 After Transfer</h3>
//                         <p className="text-gray-600 text-sm leading-relaxed">
//                             After making your transfer please send your payment receipt/screenshot
//                             along with your name and contact number to{' '}
//                             <a href="mailto:info@saharaforlife.org" className="text-blue-950 font-semibold">
//                                 info@saharaforlife.org
//                             </a>{' '}
//                             or WhatsApp us at{' '}
//                             <a href="tel:03004788060" className="text-blue-950 font-semibold">
//                                 0300-4788060
//                             </a>
//                         </p>
//                     </motion.div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default LocalBankDetails;




import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import api from '../services/api';

const donationAmounts = [500, 1000, 2500, 5000, 10000, 25000];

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
    const [activeBankTab, setActiveBankTab] = useState('zakat');

    const ref = useRef(null);
    const bankDetailsContainerRef = useRef(null);
    const isInView = useInView(ref, { once: true });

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

    const handleSubmitDonationLog = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        const finalAmount = selectedAmount || customAmount;

        if (!finalAmount || Number(finalAmount) <= 0) {
            setErrorMessage('Please select or enter a valid donation amount.');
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
                appeal_id: appealId ? Number(appealId) : null,
                donor_message: form.message || null,
            });

            setSubmitted(true);
            clearForm();
        } catch (error) {
            console.error('Error logging transactional declaration:', error);
            setErrorMessage('Failed to submit donation reference. Please verify your details.');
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
                    <p className="text-red-400 font-semibold text-sm uppercase tracking-widest mb-3">Direct Transfer</p>
                    <h1 className="text-5xl font-bold text-white mb-4">Donate via Bank Transfer</h1>
                    <div className="flex items-center justify-center gap-2 text-blue-300 text-sm">
                        <span>Home</span><span>›</span><span className="text-white">Donate in PKR</span>
                    </div>
                </div>
            </motion.div>

            {/* Main Content Area */}
            <section ref={ref} className="py-16 px-4 md:px-12 lg:px-20 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    
                    {/* Left Side: Submission & Amount Declaration Form */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }} 
                        animate={isInView ? { opacity: 1, y: 0 } : {}} 
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm"
                    >
                        <span className="text-red-600 font-semibold text-xs uppercase tracking-widest mb-2 block">Step 1: Form Declaration</span>
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">
                            {appealName ? <>Support <span className="text-blue-900">{appealName}</span></> : <>Donation <span className="text-blue-900">Declaration</span></>}
                        </h2>

                        {submitted && (
                            <div className="bg-green-50 border border-green-200 text-green-800 text-sm px-4 py-3 rounded-xl mb-6">
                                ✅ Declaration successfully logged! Please finalize the transfer using the bank details on the right.
                            </div>
                        )}

                        {errorMessage && (
                            <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl mb-6">
                                ⚠️ {errorMessage}
                            </div>
                        )}

                        <div className="grid grid-cols-3 gap-2.5 mb-4">
                            {donationAmounts.map((amount) => (
                                <button
                                    key={amount} type="button"
                                    onClick={() => { setSelectedAmount(amount); setCustomAmount(''); }}
                                    className={`py-2.5 rounded-xl font-bold text-xs border dynamic-transition ${selectedAmount === amount ? 'bg-blue-950 text-white border-blue-950 shadow-md' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}`}
                                >
                                    PKR {amount.toLocaleString()}
                                </button>
                            ))}
                        </div>

                        <div className="mb-5">
                            <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Or Specify Custom Amount (PKR)</label>
                            <input
                                type="number" value={customAmount} min="1"
                                onChange={e => { setCustomAmount(e.target.value); setSelectedAmount(null); }}
                                placeholder="Enter custom amount"
                                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-950"
                            />
                        </div>

                        <form onSubmit={handleSubmitDonationLog} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-semibold text-gray-600 mb-1 block">Full Name *</label>
                                    <input type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-950" />
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-gray-600 mb-1 block">Email Address *</label>
                                    <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Your email" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-950" />
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-gray-600 mb-1 block">Phone Number *</label>
                                <input type="tel" required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="e.g., 03001234567" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-950" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-gray-600 mb-1 block">Message / Notes (Optional)</label>
                                <textarea rows={2} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Special tracking or layout notes..." className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-950 resize-none" />
                            </div>

                            <div className="min-h-[50px] transition-all">
                                {(selectedAmount || customAmount) && (
                                    <div className="bg-blue-50/60 border border-blue-100 rounded-xl px-4 py-3 flex justify-between items-center">
                                        <span className="text-xs font-semibold text-blue-950">Declared Target:</span>
                                        <span className="text-blue-950 font-black text-base">PKR {Number(selectedAmount || customAmount).toLocaleString()}</span>
                                    </div>
                                )}
                            </div>

                            <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-bold text-sm shadow-sm transition-colors duration-200">
                                Submit Transfer Declaration →
                            </button>
                        </form>
                    </motion.div>

                    {/* Right Side: Exposed Local Bank Ledger & Listing Routing Index */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }} 
                        animate={isInView ? { opacity: 1, y: 0 } : {}} 
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="lg:col-span-7 flex flex-col h-[680px] bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden"
                    >
                        {/* Tab Switchers */}
                        <div className="flex border-b border-gray-100 shrink-0 bg-gray-50/50">
                            <button 
                                type="button" 
                                onClick={() => setActiveBankTab('zakat')} 
                                className={`flex-1 py-4 font-bold text-sm border-b-2 transition-all ${activeBankTab === 'zakat' ? 'border-blue-950 text-blue-950 bg-white' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                            >
                                Zakat Channels ({zakatBanks.length})
                            </button>
                            <button 
                                type="button" 
                                onClick={() => setActiveBankTab('sadqa')} 
                                className={`flex-1 py-4 font-bold text-sm border-b-2 transition-all ${activeBankTab === 'sadqa' ? 'border-blue-950 text-blue-950 bg-white' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                            >
                                Sadqa Channels ({sadqaBanks.length})
                            </button>
                        </div>

                        {/* Ribbon Index Navigation Links */}
                        <div className="p-4 bg-gray-50/70 border-b border-gray-100 shrink-0">
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-2">Quick Navigation Index (Click to jump):</p>
                            <div className="flex flex-wrap gap-1.5 max-h-[64px] overflow-y-auto pr-1 text-[11px]">
                                {(activeBankTab === 'zakat' ? zakatBanks : sadqaBanks).map((bank) => (
                                    <button
                                        key={bank.id} type="button" onClick={() => handleScrollToBank(bank.id)}
                                        className="px-2.5 py-1 bg-white hover:bg-blue-950 hover:text-white border border-gray-200 rounded-lg text-gray-600 font-medium transition-all shadow-2xs active:scale-95"
                                    >
                                        {bank.name.replace(' Limited', '').replace(' Bank', '')}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Banks Cards Container with Hover Scales */}
                        <div 
                            ref={bankDetailsContainerRef} 
                            className="p-6 space-y-4 overflow-y-auto flex-1 scroll-smooth bg-white"
                        >
                            {(activeBankTab === 'zakat' ? zakatBanks : sadqaBanks).map((bank) => (
                                <div 
                                    id={`bankcard-${bank.id}`} 
                                    key={bank.id} 
                                    className="p-4 bg-gray-50/50 rounded-2xl border border-gray-100 text-xs text-gray-600 transition-all duration-200 hover:bg-white hover:border-blue-900 hover:shadow-md hover:-translate-y-0.5 group"
                                >
                                    <h4 className="font-bold text-sm text-blue-950 mb-3 border-b border-gray-100 pb-2 flex items-center justify-between">
                                        <span className="group-hover:text-blue-950 transition-colors">{bank.name}</span>
                                        <span className="text-[9px] tracking-wider uppercase bg-emerald-50 border border-emerald-200 text-emerald-700 px-2 py-0.5 rounded-md font-semibold">Verify Active</span>
                                    </h4>
                                    
                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center gap-4">
                                            <span className="text-gray-400">Account Title:</span>
                                            <span className="font-semibold text-right text-gray-800">{bank.accountTitle}</span>
                                        </div>
                                        <div className="flex justify-between items-center gap-4">
                                            <span className="text-gray-400">Account Number:</span>
                                            <span className="font-bold text-right text-gray-900 bg-gray-100/60 group-hover:bg-blue-50/40 px-2 py-0.5 rounded transition-colors">{bank.accountNumber}</span>
                                        </div>
                                        <div className="flex justify-between items-center gap-4">
                                            <span className="text-gray-400">IBAN Code:</span>
                                            <span className="font-mono text-right text-[11px] font-bold text-blue-950 bg-gray-100 px-2 py-0.5 rounded select-all group-hover:bg-blue-50/80 transition-colors">{bank.iban}</span>
                                        </div>
                                        <div className="flex justify-between items-start gap-4 pt-1 border-t border-dashed border-gray-200">
                                            <span className="text-gray-400">Branch Location:</span>
                                            <span className="font-medium text-right text-gray-500 text-[11px]">{bank.branch}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </section>
        </div>
    );
};

export default DonatePKR;