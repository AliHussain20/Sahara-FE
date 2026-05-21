import React from 'react';
import { motion } from 'framer-motion';

const sections = [
    {
        title: 'Information We Collect',
        content: `When you make a donation or contact us through our website, we collect personal information including your name, email address, phone number, and payment details. We also collect non-personal information such as browser type, IP address, and pages visited to improve our website experience.`,
    },
    {
        title: 'How We Use Your Information',
        content: `We use the information we collect to process your donations, send you receipts and tax documentation, keep you updated about our work and appeals, respond to your enquiries, and improve our website and services. We will never sell, trade, or rent your personal information to third parties.`,
    },
    {
        title: 'Donation Information',
        content: `All donation transactions are processed securely. We store donation records for accounting and tax purposes as required by law. Your financial information is encrypted and never stored in plain text on our servers.`,
    },
    {
        title: 'Cookies',
        content: `Our website uses cookies to enhance your browsing experience. Cookies are small files stored on your device that help us remember your preferences. You can disable cookies through your browser settings, though this may affect some website functionality.`,
    },
    {
        title: 'Third Party Services',
        content: `We use trusted third-party services including payment processors (Stripe, PayPal) and analytics tools. These services have their own privacy policies and we encourage you to review them. We only share the minimum information necessary to process your transactions.`,
    },
    {
        title: 'Data Security',
        content: `We implement industry-standard security measures to protect your personal information. Our website uses SSL encryption for all data transmission. However, no method of transmission over the internet is 100% secure and we cannot guarantee absolute security.`,
    },
    {
        title: 'Your Rights',
        content: `You have the right to access, correct, or delete your personal information at any time. You can unsubscribe from our communications at any time by clicking the unsubscribe link in our emails or contacting us directly at info@saharaforlife.org.`,
    },
    {
        title: 'Contact Us',
        content: `If you have any questions about this Privacy Policy or how we handle your data, please contact us at info@saharaforlife.org or write to us at 50, Bridge Colony, Lahore Cantt, Pakistan.`,
    },
];

const PrivacyPolicy = () => {
    return (
        <div className="pt-[112px]">

            {/* Hero */}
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
                        Legal
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold text-white mb-4"
                    >
                        Privacy Policy
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-sm"
                    >
                        <span>Home</span>
                        <span>›</span>
                        <span className="text-white">Privacy Policy</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Content */}
            <section className="py-20 px-20 bg-gray-50">
                <div className="max-w-4xl mx-auto">

                    {/* Last Updated */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-blue-950 text-white rounded-2xl p-6 mb-10"
                    >
                        <p className="text-blue-200 text-sm">
                            <strong className="text-white">Last Updated:</strong> January 2025 |
                            <strong className="text-white ml-2">Organization:</strong> Sahara For Life Trust |
                            <strong className="text-white ml-2">Website:</strong> saharaforlife.org
                        </p>
                    </motion.div>

                    {/* Intro */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-600 leading-relaxed mb-10 text-lg"
                    >
                        Sahara For Life Trust is committed to protecting your privacy. This Privacy Policy
                        explains how we collect, use, and safeguard your personal information when you
                        visit our website or make a donation.
                    </motion.p>

                    {/* Sections */}
                    <div className="space-y-6">
                        {sections.map((section, index) => (
                            <motion.div
                                key={section.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ x: 4 }}
                                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
                            >
                                <h3 className="text-xl font-bold text-blue-950 mb-3 flex items-center gap-3">
                                    <span className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                                        {index + 1}
                                    </span>
                                    {section.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">{section.content}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PrivacyPolicy;