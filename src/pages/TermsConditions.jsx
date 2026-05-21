import React from 'react';
import { motion } from 'framer-motion';

const sections = [
    {
        title: 'Acceptance of Terms',
        content: `By accessing and using the Sahara For Life Trust website, you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our website.`,
    },
    {
        title: 'Donation Terms',
        content: `All donations made through our website are voluntary and non-refundable unless there has been a technical error in processing. Donations are used to fund Sahara For Life Trust's charitable activities including free healthcare, education and disaster relief. We reserve the right to use donations where they are most needed unless specifically restricted by the donor.`,
    },
    {
        title: 'Zakat & Religious Donations',
        content: `Sahara For Life Trust is certified to receive Zakat by recognized Islamic scholars. We ensure all Zakat funds are used strictly for Zakat-eligible purposes including free medical treatment for the poor. Donors are responsible for calculating their own Zakat obligations.`,
    },
    {
        title: 'Qurbani Terms',
        content: `Qurbani donations are collected before Eid ul Adha and used to purchase, slaughter and distribute animals on behalf of donors. We will make every effort to complete Qurbani on the correct days of Eid. Animals are selected according to Islamic requirements.`,
    },
    {
        title: 'Website Use',
        content: `You may use this website for lawful purposes only. You must not use the website in any way that causes or may cause damage to the website or impairs its availability. You must not use this website to transmit unsolicited communications or for any fraudulent purpose.`,
    },
    {
        title: 'Intellectual Property',
        content: `All content on this website including text, images, logos and videos is the property of Sahara For Life Trust and is protected by copyright. You may not reproduce, distribute or use any content without our express written permission.`,
    },
    {
        title: 'Disclaimer',
        content: `While we make every effort to ensure the accuracy of information on our website, we cannot guarantee that all information is complete or current. Sahara For Life Trust shall not be liable for any losses or damages arising from the use of this website or reliance on its content.`,
    },
    {
        title: 'Changes to Terms',
        content: `Sahara For Life Trust reserves the right to modify these terms at any time. Changes will be effective immediately upon posting to the website. Your continued use of the website after changes are posted constitutes your acceptance of the modified terms.`,
    },
    {
        title: 'Governing Law',
        content: `These Terms and Conditions are governed by and construed in accordance with the laws of Pakistan. Any disputes shall be subject to the exclusive jurisdiction of the courts of Lahore, Pakistan.`,
    },
    {
        title: 'Contact',
        content: `If you have any questions about these Terms and Conditions, please contact us at info@saharaforlife.org or write to us at 50, Bridge Colony, Lahore Cantt, Pakistan.`,
    },
];

const TermsConditions = () => {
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
                        Terms & Conditions
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-sm"
                    >
                        <span>Home</span>
                        <span>›</span>
                        <span className="text-white">Terms & Conditions</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Content */}
            <section className="py-20 px-20 bg-gray-50">
                <div className="max-w-4xl mx-auto">

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-blue-950 text-white rounded-2xl p-6 mb-10"
                    >
                        <p className="text-blue-200 text-sm">
                            <strong className="text-white">Last Updated:</strong> January 2025 |
                            <strong className="text-white ml-2">Organization:</strong> Sahara For Life Trust |
                            <strong className="text-white ml-2">Registered:</strong> Pakistan, UK, USA, Australia
                        </p>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-600 leading-relaxed mb-10 text-lg"
                    >
                        Please read these Terms and Conditions carefully before using the Sahara For Life
                        Trust website or making any donation. These terms govern your use of our website
                        and your relationship with our organization.
                    </motion.p>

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

export default TermsConditions;