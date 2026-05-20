import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ChairmanMessage = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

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
                        Leadership
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold text-white mb-4"
                    >
                        Chairman & ED Message
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-2 text-blue-300 text-sm"
                    >
                        <span>Home</span>
                        <span>›</span>
                        <span>About</span>
                        <span>›</span>
                        <span className="text-white">Chairman & ED Message</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Chairman Section */}
            <section ref={ref} className="py-20 px-20 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto">

                    {/* Chairman */}
                    <div className="flex flex-col md:flex-row items-start gap-16 mb-20">

                        {/* Image */}
                        <motion.div
                            initial={{ opacity: 0, x: -80 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.8 }}
                            className="flex-shrink-0"
                        >
                            <motion.div
                                whileHover={{
                                    rotateY: -5,
                                    rotateX: 3,
                                    scale: 1.02,
                                    boxShadow: '0 40px 80px rgba(0,0,0,0.2)',
                                }}
                                transition={{ type: 'spring', stiffness: 200 }}
                                style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
                                className="rounded-2xl overflow-hidden shadow-2xl w-72"
                            >
                                <img
                                    src="https://pbs.twimg.com/media/D6gkuS_VUAImRy0.jpg"
                                    alt="Abrar Ul Haq"
                                    className="w-full h-80 object-cover"
                                    onError={e => e.target.src = 'https://saharaforlife.org/wp-content/uploads/2019/05/abrar.jpg'}
                                />
                            </motion.div>

                            {/* Name Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.5 }}
                                className="bg-blue-950 text-white rounded-2xl px-6 py-4 mt-4 text-center"
                            >
                                <h3 className="font-bold text-lg">Abrar Ul Haq</h3>
                                <p className="text-blue-200 text-sm">Founder & Chairman</p>
                                <p className="text-red-400 text-xs mt-1">Sitara-e-Eisar | Tamgha-e-Imtiaz</p>
                            </motion.div>
                        </motion.div>

                        {/* Message */}
                        <motion.div
                            initial={{ opacity: 0, x: 80 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="flex-1"
                        >
                            <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                                Message From Chairman
                            </span>
                            <h2 className="text-4xl font-bold text-gray-900 mb-6">
                                A Word From Our <span className="text-blue-950">Chairman</span>
                            </h2>

                            {/* Quote */}
                            <div className="text-6xl text-red-600/20 font-serif leading-none mb-4">"</div>

                            <div className="space-y-4 text-gray-600 leading-relaxed">
                                <p>
                                    Assalam O Alaikum. It is with great pride and humility that I share
                                    with you the journey of Sahara For Life Trust — a journey that began
                                    with a dream to serve humanity and has grown into one of Pakistan's
                                    leading charitable organizations.
                                </p>
                                <p>
                                    When we established the Sughra Shafi Medical Complex in Narowal in 2003,
                                    our vision was simple — to ensure that no one in the remote areas of
                                    Pakistan would be denied quality healthcare due to financial constraints.
                                    Today, I am humbled to say that we have treated over <strong>6 million patients</strong> free of cost.
                                </p>
                                <p>
                                    This incredible achievement would not have been possible without the
                                    generous support of our donors, volunteers, and well-wishers across
                                    Pakistan and around the world. Your trust and confidence in our work
                                    drives us to do more every single day.
                                </p>
                                <p>
                                    I invite you all to be part of this noble mission. Together, we can
                                    reach the unreached, heal the sick, and build a healthier Pakistan
                                    for future generations.
                                </p>
                            </div>

                            <div className="mt-8 flex items-center gap-4">
                                <div className="w-12 h-1 bg-red-600 rounded" />
                                <div>
                                    <div className="font-bold text-blue-950">Abrar Ul Haq</div>
                                    <div className="text-gray-500 text-sm">Founder & Chairman, Sahara For Life Trust</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-100 mb-20" />

                    {/* ED Section */}
                    <div className="flex flex-col md:flex-row-reverse items-start gap-16">

                        {/* Image */}
                        <motion.div
                            initial={{ opacity: 0, x: 80 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="flex-shrink-0"
                        >
                            <motion.div
                                whileHover={{
                                    rotateY: 5,
                                    rotateX: 3,
                                    scale: 1.02,
                                    boxShadow: '0 40px 80px rgba(0,0,0,0.2)',
                                }}
                                transition={{ type: 'spring', stiffness: 200 }}
                                style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
                                className="rounded-2xl overflow-hidden shadow-2xl w-72"
                            >
                                <img
                                    src="https://scontent.flhe33-1.fna.fbcdn.net/v/t1.6435-9/93933282_1108205332911795_1086932518969540608_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=VuFKECnqHfkQ7kNvwGMt0ew&_nc_oc=Adrx3j01rTnsh_ofpVBxgFy-xQVUKUvltwudc72kq4wX8b26lCe5a_kcuNl2dKL3Wqk&_nc_zt=23&_nc_ht=scontent.flhe33-1.fna&_nc_gid=5dIUxRl_-3-X-SfWOhC7FQ&_nc_ss=7b289&oh=00_Af70rEtY_g_NKzpa1E-hoKpQcH9Dh-C-JAw4wTBMWkuwng&oe=6A338B82"
                                    alt="Major Israr Ul Haq"
                                    className="w-full h-80 object-cover"
                                    onError={e => e.target.src = 'https://saharaforlife.org/wp-content/uploads/2022/06/DSC_2672.webp'}
                                />
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 }}
                                className="bg-red-600 text-white rounded-2xl px-6 py-4 mt-4 text-center"
                            >
                                <h3 className="font-bold text-lg">Major (R) Israr Ul Haq</h3>
                                <p className="text-red-100 text-sm">Executive Director</p>
                            </motion.div>
                        </motion.div>

                        {/* Message */}
                        <motion.div
                            initial={{ opacity: 0, x: -80 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="flex-1"
                        >
                            <span className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3 block">
                                Message From Executive Director
                            </span>
                            <h2 className="text-4xl font-bold text-gray-900 mb-6">
                                A Word From Our <span className="text-blue-950">Executive Director</span>
                            </h2>

                            <div className="text-6xl text-red-600/20 font-serif leading-none mb-4">"</div>

                            <div className="space-y-4 text-gray-600 leading-relaxed">
                                <p>
                                    Bismillah ir-Rahman ir-Rahim. On behalf of the entire team at
                                    Sahara For Life Trust, I am delighted to share our continued
                                    commitment to serving the most vulnerable communities of Pakistan.
                                </p>
                                <p>
                                    As Executive Director, I have witnessed first-hand the transformative
                                    power of compassionate healthcare. Every day at Sughra Shafi Medical
                                    Complex, our dedicated doctors, nurses and staff work tirelessly to
                                    bring hope and healing to thousands of patients.
                                </p>
                                <p>
                                    Our ISO certification is not just a badge of quality — it represents
                                    our unwavering commitment to maintaining international standards of
                                    healthcare in a region where access to basic medical facilities
                                    was once a distant dream.
                                </p>
                                <p>
                                    We remain deeply grateful to every donor and volunteer who has
                                    made this mission possible. Your generosity continues to save lives
                                    every single day.
                                </p>
                            </div>

                            <div className="mt-8 flex items-center gap-4">
                                <div className="w-12 h-1 bg-red-600 rounded" />
                                <div>
                                    <div className="font-bold text-blue-950">Major (R) Israr Ul Haq Kahlon</div>
                                    <div className="text-gray-500 text-sm">Executive Director, Sahara For Life Trust</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ChairmanMessage;