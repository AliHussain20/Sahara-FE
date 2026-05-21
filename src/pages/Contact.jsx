import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import api from '../services/api';

const offices = [
    {
        flag: '🇵🇰',
        title: 'Head Office — Pakistan',
        address: '50, Bridge Colony, Lahore Cantt, Pakistan',
        phone: '0092-42-36687564',
        phone2: '0092-42-36669095 (Overseas)',
        email: 'info@saharaforlife.org',
        map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.0!2d74.364255!3d31.5232149!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391905012a218d45%3A0x11b24ae2fe3b5e9b!2sSahara%20For%20Life%20Trust!5e0!3m2!1sen!2s!4v1234567890',
    },
    {
        flag: '🏥',
        title: 'Sughra Shafi Medical Complex',
        address: '2-KM Muridke Road, Narowal, Punjab, Pakistan',
        phone: '(0542) 413406',
        email: 'info@saharaforlife.org',
    },
    {
        flag: '🇬🇧',
        title: 'UK Office',
        address: '167-169 Great Portland Street, 5th Floor London W1W 5PF',
        phone: '0044 7733 811784',
        phone2: '0044 20 88546379',
        email: 'info@saharaforlife.org',
    },
    {
        flag: '🇺🇸',
        title: 'USA Office',
        address: '10866 Washington Boulevard Suite 323 Culver City CA 90232 USA',
        phone: '001 503 837 6008',
        email: 'info@saharaforlife.org',
    },
    {
        flag: '🇦🇺',
        title: 'Australia Office',
        address: '13 Central Gr Broadmeadows VIC 3047 Australia',
        phone: '006 128 014 4790',
        email: 'info@saharaforlife.org',
    },
];

const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
    const [submitted, setSubmitted] = useState(false);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

   const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        await api.post('/contact', form);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
        console.error('Error sending message:', error);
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
                        Get In Touch
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold text-white mb-4"
                    >
                        Contact Us
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-sm"
                    >
                        <span>Home</span>
                        <span>›</span>
                        <span className="text-white">Contact Us</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Contact Form + Info */}
            <section className="py-20 px-20 bg-gray-50" ref={ref}>
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">

                    {/* Left - Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Send A Message
                        </span>
                        <h2 className="text-3xl font-bold text-gray-900 mb-8">
                            We'd Love To <span className="text-blue-950">Hear From You</span>
                        </h2>

                        {submitted && (
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-xl mb-6 flex items-center gap-3"
                            >
                                ✅ Thank you! Your message has been sent successfully.
                            </motion.div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-1 block">Full Name *</label>
                                    <motion.input
                                        whileFocus={{ scale: 1.01, boxShadow: '0 0 0 3px rgba(23,37,84,0.15)' }}
                                        type="text"
                                        required
                                        value={form.name}
                                        onChange={e => setForm({ ...form, name: e.target.value })}
                                        placeholder="Your full name"
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-blue-950"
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
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-blue-950"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-1 block">Phone</label>
                                    <motion.input
                                        whileFocus={{ scale: 1.01, boxShadow: '0 0 0 3px rgba(23,37,84,0.15)' }}
                                        type="tel"
                                        value={form.phone}
                                        onChange={e => setForm({ ...form, phone: e.target.value })}
                                        placeholder="Your phone number"
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-blue-950"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-1 block">Subject</label>
                                    <motion.input
                                        whileFocus={{ scale: 1.01, boxShadow: '0 0 0 3px rgba(23,37,84,0.15)' }}
                                        type="text"
                                        value={form.subject}
                                        onChange={e => setForm({ ...form, subject: e.target.value })}
                                        placeholder="Subject"
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-blue-950"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-1 block">Message *</label>
                                <motion.textarea
                                    whileFocus={{ scale: 1.01, boxShadow: '0 0 0 3px rgba(23,37,84,0.15)' }}
                                    required
                                    rows={5}
                                    value={form.message}
                                    onChange={e => setForm({ ...form, message: e.target.value })}
                                    placeholder="Write your message here..."
                                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-blue-950 resize-none"
                                />
                            </div>

                            <motion.button
                                type="submit"
                                whileHover={{
                                    scale: 1.03,
                                    boxShadow: '0 15px 35px rgba(220,38,38,0.4)',
                                    y: -2,
                                }}
                                whileTap={{ scale: 0.97 }}
                                transition={{ type: 'spring', stiffness: 400 }}
                                className="w-full bg-red-600 text-white py-4 rounded-xl font-semibold hover:bg-red-700 transition-colors duration-200"
                            >
                                Send Message →
                            </motion.button>
                        </form>
                    </motion.div>

                    {/* Right - Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                            Our Offices
                        </span>
                        <h2 className="text-3xl font-bold text-gray-900 mb-8">
                            Find Us <span className="text-blue-950">Worldwide</span>
                        </h2>

                        <div className="space-y-4">
                            {offices.map((office, index) => (
                                <motion.div
                                    key={office.title}
                                    initial={{ opacity: 0, x: 30 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ delay: index * 0.1 + 0.3 }}
                                    whileHover={{
                                        x: 6,
                                        boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                                    }}
                                    className="bg-white rounded-2xl p-5 border border-gray-100 transition-all duration-200"
                                >
                                    <div className="flex items-start gap-4">
                                        <span className="text-3xl">{office.flag}</span>
                                        <div>
                                            <h3 className="font-bold text-blue-950 mb-1">{office.title}</h3>
                                            <p className="text-gray-500 text-sm mb-1">📍 {office.address}</p>
                                            <a href={`tel:${office.phone}`} className="text-sm text-gray-500 hover:text-red-600 transition-colors duration-200 block">
                                                📞 {office.phone}
                                            </a>
                                            {office.phone2 && (
                                                <a href={`tel:${office.phone2}`} className="text-sm text-gray-500 hover:text-red-600 transition-colors duration-200 block">
                                                    📞 {office.phone2}
                                                </a>
                                            )}
                                            <a href={`mailto:${office.email}`} className="text-sm text-gray-500 hover:text-red-600 transition-colors duration-200 block">
                                                ✉ {office.email}
                                            </a>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>
{/* Google Map Section */}
<section className="h-96 w-full relative group">
    <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3400.316447814421!2d74.37340037628886!3d31.542918845431697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391905005b6329e7%3A0xc3458c56fa76657c!2sSahara%20For%20Life%20Trust!5e0!3m2!1sen!2spk!4v1716300000000!5m2!1sen!2spk"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Sahara For Life Trust Head Office Map"
        className="grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
    />
</section>
        </div>
    );
};

export default Contact;