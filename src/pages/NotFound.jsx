import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="pt-[112px] min-h-screen bg-gray-50 flex items-center justify-center px-20">
            <div className="text-center">
                {/* Animated 404 */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    className="mb-8"
                >
                    <span className="text-[180px] font-bold text-blue-950/10 leading-none block">
                        404
                    </span>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="-mt-16"
                >
                    <div className="text-6xl mb-6">😕</div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        Page Not Found
                    </h1>
                    <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto">
                        The page you are looking for doesn't exist or has been moved.
                    </p>

                    <div className="flex gap-4 justify-center">
                        <motion.div
                            whileHover={{ scale: 1.05, y: -3 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Link
                                to="/"
                                className="inline-block bg-blue-950 text-white px-8 py-3 rounded-xl font-semibold"
                            >
                                Go Home →
                            </Link>
                        </motion.div>
                        <motion.div
                            whileHover={{ scale: 1.05, y: -3 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Link
                                to="/contact"
                                className="inline-block bg-red-600 text-white px-8 py-3 rounded-xl font-semibold"
                            >
                                Contact Us →
                            </Link>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default NotFound;