// import React from 'react';
// import { Link } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import { STORAGE_URL } from '../services/config'; // Added configuration import

// const Footer = () => {
//     return (
//         <footer
//             style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)' }}
//             className="text-white"
//         >
//             {/* Main Footer */}
//             <div className="px-20 py-16">
//                 <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

//                     {/* Column 1 - Logo & About */}
//                     <div className="col-span-1">
//                         <motion.img
//                             whileHover={{ scale: 1.05 }}
//                             src={`${STORAGE_URL}/logo.png`} // Refactored with dynamic variable
//                             alt="Sahara For Life Trust"
//                             className="h-20 mb-6 brightness-0 invert"
//                         />
//                         <p className="text-blue-200 text-sm leading-relaxed mb-6">
//                             Sahara For Life Trust is a leading charitable organization providing
//                             free healthcare through Sughra Shafi Medical Complex Narowal,
//                             a 600-bed ISO-certified hospital.
//                         </p>
//                         {/* Social Links */}
//                         <div className="flex gap-3">
//                             {[
//                                 { label: 'f', href: 'https://facebook.com/saharaforlifetrust' },
//                                 { label: 'in', href: 'https://instagram.com/saharaforlifetrustofficial' },
//                                 { label: '𝕏', href: 'https://twitter.com/saharaforlife' },
//                                 { label: '▶', href: 'https://youtube.com/channel/UCzNLPx_TeD3s1U2KIvUqhuA' },
//                             ].map((social) => (
//                                 <motion.a
//                                     key={social.label}
//                                     href={social.href}
//                                     target="_blank"
//                                     whileHover={{
//                                         scale: 1.2,
//                                         backgroundColor: '#dc2626',
//                                         y: -3,
//                                     }}
//                                     whileTap={{ scale: 0.9 }}
//                                     transition={{ type: 'spring', stiffness: 400 }}
//                                     className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center text-sm text-white"
//                                 >
//                                     {social.label}
//                                 </motion.a>
//                             ))}
//                         </div>
//                     </div>

//                     {/* Column 2 - Useful Links */}
//                     <div>
//                         <h3 className="text-white font-bold text-lg mb-6 relative">
//                             Useful Links
//                             <span className="absolute -bottom-2 left-0 w-10 h-0.5 bg-red-600 rounded" />
//                         </h3>
//                         <ul className="space-y-3">
//                             {[
//                                 { label: 'About Us', to: '/about' },
//                                 { label: 'Chairman Message', to: '/chairman-message' },
//                                 { label: 'Board of Trustees', to: '/board-of-trustees' },
//                                 { label: 'Certification', to: '/certification' },
//                                 { label: 'Appeals', to: '/appeals' },
//                                 { label: 'Health Care', to: '/health-care' },
//                                 { label: 'Education', to: '/education' },
//                                 { label: 'Disaster Management', to: '/disaster-management' },
//                                 { label: 'Rehabilitation', to: '/rehabilitation' },
//                                 { label: 'Local Bank Details', to: '/local-bank-details' },
//                                 { label: 'International Bank', to: '/international-bank' },
//                                 { label: 'Financials', to: '/financials' },
//                                 { label: 'Progress Reports', to: '/progress-reports' },
//                             ].map((link) => (
//                                 <motion.li key={link.label}>
//                                     <Link
//                                         to={link.to}
//                                         className="text-blue-200 text-sm hover:text-red-400 transition-colors duration-200 flex items-center gap-2 group"
//                                     >
//                                         <motion.span className="w-1.5 h-1.5 rounded-full bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
//                                         {link.label}
//                                     </Link>
//                                 </motion.li>
//                             ))}
//                         </ul>
//                     </div>

//                     {/* Column 3 - Local Contact */}
//                     <div>
//                         <h3 className="text-white font-bold text-lg mb-6 relative">
//                             Local Contact
//                             <span className="absolute -bottom-2 left-0 w-10 h-0.5 bg-red-600 rounded" />
//                         </h3>
//                         <ul className="space-y-4 text-blue-200 text-sm">
//                             <li className="flex gap-3">
//                                 <span className="text-red-400 mt-0.5">📍</span>
//                                 <span>
//                                     <strong className="text-white block mb-1">Sughra Shafi Medical Complex</strong>
//                                     2-KM Muridke Road, Narowal
//                                 </span>
//                             </li>
//                             <li className="flex gap-3">
//                                 <span className="text-red-400 mt-0.5">📞</span>
//                                 <a href="tel:+92542413406" className="hover:text-red-400 transition-colors duration-200">
//                                     (0542) 413406
//                                 </a>
//                             </li>
//                             <li className="flex gap-3">
//                                 <span className="text-red-400 mt-0.5">📍</span>
//                                 <span>
//                                     <strong className="text-white block mb-1">Head Office</strong>
//                                     50, Bridge Colony, Lahore Cantt, Pakistan
//                                 </span>
//                             </li>
//                             <li className="flex gap-3">
//                                 <span className="text-red-400 mt-0.5">📞</span>
//                                 <a href="tel:+924236687564" className="hover:text-red-400 transition-colors duration-200">
//                                     0092-42-36687564
//                                 </a>
//                             </li>
//                             <li className="flex gap-3">
//                                 <span className="text-red-400 mt-0.5">✉</span>
//                                 <a href="mailto:info@saharaforlife.org" className="hover:text-red-400 transition-colors duration-200">
//                                     info@saharaforlife.org
//                                 </a>
//                             </li>
//                         </ul>
//                     </div>

//                     {/* Column 4 - International Contact */}
//                     <div>
//                         <h3 className="text-white font-bold text-lg mb-6 relative">
//                             International Contact
//                             <span className="absolute -bottom-2 left-0 w-10 h-0.5 bg-red-600 rounded" />
//                         </h3>
//                         <ul className="space-y-4 text-blue-200 text-sm">
//                             <li className="flex gap-3">
//                                 <span className="text-red-400 mt-0.5">🇬🇧</span>
//                                 <span>
//                                     <strong className="text-white block mb-1">UK Office</strong>
//                                     <span className="block">167-169 Great Portland Street, 5th Floor London W1W 5PF</span>
//                                     <a href="tel:00447733811784" className="block mt-1 hover:text-red-400 transition-colors duration-200">
                                        
//                                         +44 20 30511207
//                                     </a>
//                                 </span>
//                             </li>
//                             <li className="flex gap-3">
//                                 <span className="text-red-400 mt-0.5">🇺🇸</span>
//                                 <span>
//                                     <strong className="text-white block mb-1">USA Office</strong>
//                                     <span className="block">10866 Washington Blvd Suite 323, Culver City CA 90232</span>
//                                     <a href="tel:0015038376008" className="block mt-1 hover:text-red-400 transition-colors duration-200">
//                                         001 503 837 6008
//                                     </a>
//                                 </span>
//                             </li>
//                             <li className="flex gap-3">
//                                 <span className="text-red-400 mt-0.5">🇦🇺</span>
//                                 <span>
//                                     <strong className="text-white block mb-1">Australia Office</strong>
//                                     <span className="block">13 Central Gr Broadmeadows VIC 3047</span>
//                                     <a href="tel:0061280144790" className="block mt-1 hover:text-red-400 transition-colors duration-200">
//                                         006 128 014 4790
//                                     </a>
//                                 </span>
//                             </li>
//                         </ul>
//                     </div>
//                 </div>
//             </div>

//             {/* Bottom Bar */}
//             <div className="border-t border-white/10 px-20 py-5">
//                 <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
//                     <p className="text-blue-300 text-sm">
//                         © 2025 <span className="text-white font-semibold">Sahara For Life Trust</span> — All Rights Reserved.
//                     </p>
//                     <div className="flex gap-6 text-sm">
//                         <Link to="/privacy-policy" className="text-blue-300 hover:text-red-400 transition-colors duration-200">
//                             Privacy Policy
//                         </Link>
//                         <Link to="/terms-conditions" className="text-blue-300 hover:text-red-400 transition-colors duration-200">
//                             Terms & Conditions
//                         </Link>
//                             <a
//                             onClick={() => {
//                                 const link = document.createElement('a');
//                                 link.href = '/images/volunteerForn.jpg';
//                                 link.download = 'volunteer_form.jpg';
//                                 document.body.appendChild(link);
//                                 link.click();
//                                 document.body.removeChild(link);
//                             }}
//                             className="text-blue-300 hover:text-red-400 transition-colors duration-200 cursor-pointer"
//                             >
//                             Become A Volunteer
//                             </a>
//                         <a
//                             href="https://whatsapp.com/channel/0029VaJPTAC0AgW6wJ8Zgh2E"
//                             target="_blank"
//                             rel="noreferrer"
//                             className="text-blue-300 hover:text-red-400 transition-colors duration-200"
//                         >
//                             WhatsApp Channel
//                         </a>
//                     </div>
//                 </div>
//             </div>
//         </footer>
//     );
// };

// export default Footer;




// import React from 'react';
// import { Link } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import { STORAGE_URL } from '../services/config'; // Added configuration import

// const Footer = () => {
//     return (
//         <footer
//             style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)' }}
//             className="text-white"
//         >
//             {/* Main Footer */}
//             <div className="px-20 py-16">
//                 <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

//                     {/* Column 1 - Logo & About */}
//                     <div className="col-span-1">
//                         <motion.img
//                             whileHover={{ scale: 1.05 }}
//                             src={`${STORAGE_URL}/logo.png`} // Refactored with dynamic variable
//                             alt="Sahara For Life Trust"
//                             className="h-20 mb-6 brightness-0 invert"
//                         />
//                         <p className="text-blue-200 text-sm leading-relaxed mb-6">
//                             Sahara For Life Trust is a leading charitable organization providing
//                             free healthcare through Sughra Shafi Medical Complex Narowal,
//                             a 600-bed ISO-certified hospital.
//                         </p>
//                         {/* Social Links */}
//                         <div className="flex gap-3">
//                             {[
//                                 { label: 'f', href: 'https://facebook.com/saharaforlifetrust' },
//                                 { label: 'in', href: 'https://instagram.com/saharaforlifetrustofficial' },
//                                 { label: '𝕏', href: 'https://twitter.com/saharaforlife' },
//                                 { label: '▶', href: 'https://youtube.com/channel/UCzNLPx_TeD3s1U2KIvUqhuA' },
//                             ].map((social) => (
//                                 <motion.a
//                                     key={social.label}
//                                     href={social.href}
//                                     target="_blank"
//                                     whileHover={{
//                                         scale: 1.2,
//                                         backgroundColor: '#dc2626',
//                                         y: -3,
//                                     }}
//                                     whileTap={{ scale: 0.9 }}
//                                     transition={{ type: 'spring', stiffness: 400 }}
//                                     className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center text-sm text-white"
//                                 >
//                                     {social.label}
//                                 </motion.a>
//                             ))}
//                         </div>
//                     </div>

//                     {/* Column 2 - Useful Links (Divided in half) */}
//                     <div>
//                         <h3 className="text-white font-bold text-lg mb-6 relative">
//                             Useful Links
//                             <span className="absolute -bottom-2 left-0 w-10 h-0.5 bg-red-600 rounded" />
//                         </h3>
//                         <div className="grid grid-cols-2 gap-x-8">
//                             <ul className="space-y-3">
//                                 {[
//                                     { label: 'About Us', to: '/about' },
//                                     { label: 'Chairman Message', to: '/chairman-message' },
//                                     { label: 'Board of Trustees', to: '/board-of-trustees' },
//                                     { label: 'Certification', to: '/certification' },
//                                     { label: 'Appeals', to: '/appeals' },
//                                     { label: 'Health Care', to: '/health-care' },
//                                     { label: 'Education', to: '/education' },
//                                 ].map((link) => (
//                                     <motion.li key={link.label}>
//                                         <Link
//                                             to={link.to}
//                                             className="text-blue-200 text-sm hover:text-red-400 transition-colors duration-200 flex items-center gap-2 group"
//                                         >
//                                             <motion.span className="w-1.5 h-1.5 rounded-full bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
//                                             {link.label}
//                                         </Link>
//                                     </motion.li>
//                                 ))}
//                             </ul>
//                             <ul className="space-y-3">
//                                 {[
//                                     { label: 'Disaster Management', to: '/disaster-management' },
//                                     { label: 'Rehabilitation', to: '/rehabilitation' },
//                                     { label: 'Local Bank Details', to: '/local-bank-details' },
//                                     { label: 'International Bank', to: '/international-bank' },
//                                     { label: 'Financials', to: '/financials' },
//                                     { label: 'Progress Reports', to: '/progress-reports' },
//                                 ].map((link) => (
//                                     <motion.li key={link.label}>
//                                         <Link
//                                             to={link.to}
//                                             className="text-blue-200 text-sm hover:text-red-400 transition-colors duration-200 flex items-center gap-2 group"
//                                         >
//                                             <motion.span className="w-1.5 h-1.5 rounded-full bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
//                                             {link.label}
//                                         </Link>
//                                     </motion.li>
//                                 ))}
//                             </ul>
//                         </div>
//                     </div>

//                     {/* Column 3 - Local Contact */}
//                     <div>
//                         <h3 className="text-white font-bold text-lg mb-6 relative">
//                             Local Contact
//                             <span className="absolute -bottom-2 left-0 w-10 h-0.5 bg-red-600 rounded" />
//                         </h3>
//                         <ul className="space-y-4 text-blue-200 text-sm">
//                             <li className="flex gap-3">
//                                 <span className="text-red-400 mt-0.5">📍</span>
//                                 <a 
//                                     href="https://maps.google.com/?q=Sughra+Shafi+Medical+Complex+2-KM+Muridke+Road+Narowal" 
//                                     target="_blank" 
//                                     rel="noreferrer" 
//                                     className="hover:text-red-400 transition-colors duration-200"
//                                 >
//                                     <strong className="text-white block mb-1">Sughra Shafi Medical Complex</strong>
//                                     2-KM Muridke Road, Narowal
//                                 </a>
//                             </li>
//                             <li className="flex gap-3">
//                                 <span className="text-red-400 mt-0.5">📞</span>
//                                 <a href="tel:+92542413406" className="hover:text-red-400 transition-colors duration-200">
//                                     (0542) 413406
//                                 </a>
//                             </li>
//                             <li className="flex gap-3">
//                                 <span className="text-red-400 mt-0.5">📍</span>
//                                 <a 
//                                     href="https://maps.google.com/?q=50+Bridge+Colony+Lahore+Cantt+Pakistan" 
//                                     target="_blank" 
//                                     rel="noreferrer" 
//                                     className="hover:text-red-400 transition-colors duration-200"
//                                 >
//                                     <strong className="text-white block mb-1">Head Office</strong>
//                                     50, Bridge Colony, Lahore Cantt, Pakistan
//                                 </a>
//                             </li>
//                             <li className="flex gap-3">
//                                 <span className="text-red-400 mt-0.5">📞</span>
//                                 <a href="tel:+924236687564" className="hover:text-red-400 transition-colors duration-200">
//                                     0092-42-36687564
//                                 </a>
//                             </li>
//                             <li className="flex gap-3">
//                                 <span className="text-red-400 mt-0.5">✉</span>
//                                 <a href="mailto:info@saharaforlife.org" className="hover:text-red-400 transition-colors duration-200">
//                                     info@saharaforlife.org
//                                 </a>
//                             </li>
//                         </ul>
//                     </div>

//                     {/* Column 4 - International Contact */}
//                     <div>
//                         <h3 className="text-white font-bold text-lg mb-6 relative">
//                             International Contact
//                             <span className="absolute -bottom-2 left-0 w-10 h-0.5 bg-red-600 rounded" />
//                         </h3>
//                         <ul className="space-y-4 text-blue-200 text-sm">
//                             <li className="flex gap-3">
//                                 <span className="text-red-400 mt-0.5">🇬🇧</span>
//                                 <span>
//                                     <strong className="text-white block mb-1">UK Office</strong>
//                                     <span className="block">167-169 Great Portland Street, 5th Floor London W1W 5PF</span>
//                                     <a href="tel:00447733811784" className="block mt-1 hover:text-red-400 transition-colors duration-200">
//                                         +44 20 30511207
//                                     </a>
//                                 </span>
//                             </li>
//                             <li className="flex gap-3">
//                                 <span className="text-red-400 mt-0.5">🇺🇸</span>
//                                 <span>
//                                     <strong className="text-white block mb-1">USA Office</strong>
//                                     <span className="block">10866 Washington Blvd Suite 323, Culver City CA 90232</span>
//                                     <a href="tel:0015038376008" className="block mt-1 hover:text-red-400 transition-colors duration-200">
//                                         001 503 837 6008
//                                     </a>
//                                 </span>
//                             </li>
//                             <li className="flex gap-3">
//                                 <span className="text-red-400 mt-0.5">🇦🇺</span>
//                                 <span>
//                                     <strong className="text-white block mb-1">Australia Office</strong>
//                                     <span className="block">13 Central Gr Broadmeadows VIC 3047</span>
//                                     <a href="tel:0061280144790" className="block mt-1 hover:text-red-400 transition-colors duration-200">
//                                         006 128 014 4790
//                                     </a>
//                                 </span>
//                             </li>
//                         </ul>
//                     </div>
//                 </div>
//             </div>

//             {/* Bottom Bar */}
//             <div className="border-t border-white/10 px-20 py-5">
//                 <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
//                     <p className="text-blue-300 text-sm">
//                         © 2025 <span className="text-white font-semibold">Sahara For Life Trust</span> — All Rights Reserved.
//                     </p>
//                     <div className="flex gap-6 text-sm">
//                         <Link to="/privacy-policy" className="text-blue-300 hover:text-red-400 transition-colors duration-200">
//                             Privacy Policy
//                         </Link>
//                         <Link to="/terms-conditions" className="text-blue-300 hover:text-red-400 transition-colors duration-200">
//                             Terms & Conditions
//                         </Link>
//                         <a
//                             onClick={() => {
//                                 const link = document.createElement('a');
//                                 link.href = '/images/volunteerForn.jpg';
//                                 link.download = 'volunteer_form.jpg';
//                                 document.body.appendChild(link);
//                                 link.click();
//                                 document.body.removeChild(link);
//                             }}
//                             className="text-blue-300 hover:text-red-400 transition-colors duration-200 cursor-pointer"
//                         >
//                             Become A Volunteer
//                         </a>
//                         <a
//                             href="https://whatsapp.com/channel/0029VaJPTAC0AgW6wJ8Zgh2E"
//                             target="_blank"
//                             rel="noreferrer"
//                             className="text-blue-300 hover:text-red-400 transition-colors duration-200"
//                         >
//                             WhatsApp Channel
//                         </a>
//                     </div>
//                 </div>
//             </div>
//         </footer>
//     );
// };

// export default Footer;


import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { STORAGE_URL } from '../services/config'; // Added configuration import

const Footer = () => {
    return (
        <footer
            style={{ background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)' }}
            className="text-white"
        >
            {/* Main Footer */}
            <div className="px-20 py-16">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

                    {/* Column 1 - Logo & About */}
                    <div className="col-span-1">
                        <motion.img
                            whileHover={{ scale: 1.05 }}
                            src={`${STORAGE_URL}/logo.png`} // Refactored with dynamic variable
                            alt="Sahara For Life Trust"
                            className="h-20 mb-6 brightness-0 invert"
                        />
                        <p className="text-blue-200 text-sm leading-relaxed mb-6">
                            Sahara For Life Trust is a leading charitable organization providing
                            free healthcare through Sughra Shafi Medical Complex Narowal,
                            a 600-bed ISO-certified hospital.
                        </p>
                        {/* Social Links */}
                        <div className="flex gap-3">
                            {[
                                { label: 'f', href: 'https://facebook.com/saharaforlifetrust' },
                                { label: 'in', href: 'https://instagram.com/saharaforlifetrustofficial' },
                                { label: '𝕏', href: 'https://twitter.com/saharaforlife' },
                                { label: '▶', href: 'https://youtube.com/channel/UCzNLPx_TeD3s1U2KIvUqhuA' },
                            ].map((social) => (
                                <motion.a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    whileHover={{
                                        scale: 1.2,
                                        backgroundColor: '#dc2626',
                                        y: -3,
                                    }}
                                    whileTap={{ scale: 0.9 }}
                                    transition={{ type: 'spring', stiffness: 400 }}
                                    className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center text-sm text-white"
                                >
                                    {social.label}
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2 - Useful Links (Divided in half) */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6 relative">
                            Useful Links
                            <span className="absolute -bottom-2 left-0 w-10 h-0.5 bg-red-600 rounded" />
                        </h3>
                        <div className="grid grid-cols-2 gap-x-8">
                            <ul className="space-y-3">
                                {[
                                    { label: 'About Us', to: '/about' },
                                    { label: 'Chairman Message', to: '/chairman-message' },
                                    { label: 'Board of Trustees', to: '/board-of-trustees' },
                                    { label: 'Certification', to: '/certification' },
                                    { label: 'Appeals', to: '/appeals' },
                                    { label: 'Health Care', to: '/health-care' },
                                    { label: 'Education', to: '/education' },
                                ].map((link) => (
                                    <motion.li key={link.label}>
                                        <Link
                                            to={link.to}
                                            className="text-blue-200 text-sm hover:text-red-400 transition-colors duration-200 flex items-center gap-2 group"
                                        >
                                            <motion.span className="w-1.5 h-1.5 rounded-full bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                                            {link.label}
                                        </Link>
                                    </motion.li>
                                ))}
                            </ul>
                            <ul className="space-y-3">
                                {[
                                    { label: 'Disaster Management', to: '/disaster-management' },
                                    { label: 'Rehabilitation', to: '/rehabilitation' },
                                    { label: 'Local Bank Details', to: '/local-bank-details' },
                                    { label: 'International Bank', to: '/international-bank' },
                                    { label: 'Financials', to: '/financials' },
                                    { label: 'Progress Reports', to: '/progress-reports' },
                                ].map((link) => (
                                    <motion.li key={link.label}>
                                        <Link
                                            to={link.to}
                                            className="text-blue-200 text-sm hover:text-red-400 transition-colors duration-200 flex items-center gap-2 group"
                                        >
                                            <motion.span className="w-1.5 h-1.5 rounded-full bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                                            {link.label}
                                        </Link>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Column 3 - Local Contact */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6 relative">
                            Local Contact
                            <span className="absolute -bottom-2 left-0 w-10 h-0.5 bg-red-600 rounded" />
                        </h3>
                        <ul className="space-y-4 text-blue-200 text-sm">
                            <li className="flex gap-3">
                                <span className="text-red-400 mt-0.5">📍</span>
                                <a 
                                    href="https://www.google.com/maps/search/?api=1&query=Sughra+Shafi+Medical+Complex+Narowal+Pakistan" 
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="hover:text-red-400 transition-colors duration-200 block"
                                >
                                    <strong className="text-white block mb-1">Sughra Shafi Medical Complex</strong>
                                    2-KM Muridke Road, Narowal
                                </a>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-red-400 mt-0.5">📞</span>
                                <a href="tel:+92542413406" className="hover:text-red-400 transition-colors duration-200">
                                    (0542) 413406
                                </a>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-red-400 mt-0.5">📍</span>
                                <a 
                                    href="https://www.google.com/maps/search/?api=1&query=Sahara+For+Life+Trust+Head+Office+Lahore" 
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="hover:text-red-400 transition-colors duration-200 block"
                                >
                                    <strong className="text-white block mb-1">Head Office</strong>
                                    50, Bridge Colony, Lahore Cantt, Pakistan
                                </a>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-red-400 mt-0.5">📞</span>
                                <a href="tel:+924236687564" className="hover:text-red-400 transition-colors duration-200">
                                    0092-42-36687564
                                </a>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-red-400 mt-0.5">✉</span>
                                <a href="mailto:info@saharaforlife.org" className="hover:text-red-400 transition-colors duration-200">
                                    info@saharaforlife.org
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4 - International Contact */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-6 relative">
                            International Contact
                            <span className="absolute -bottom-2 left-0 w-10 h-0.5 bg-red-600 rounded" />
                        </h3>
                        <ul className="space-y-4 text-blue-200 text-sm">
                            <li className="flex gap-3">
                                <span className="text-red-400 mt-0.5">🇬🇧</span>
                                <a 
                                    href="https://www.google.com/maps/search/?api=1&query=167-169+Great+Portland+Street+London+W1W+5PF" 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="hover:text-red-400 transition-colors duration-200 block"
                                >
                                    <strong className="text-white block mb-1">UK Office</strong>
                                    <span className="block text-blue-200 hover:text-red-400">167-169 Great Portland Street, 5th Floor London W1W 5PF</span>
                                </a>
                            </li>
                            <li className="ml-8">
                                <a href="tel:00442030511207" className="block hover:text-red-400 transition-colors duration-200">
                                    +44 20 30511207
                                </a>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-red-400 mt-0.5">🇺🇸</span>
                                <a 
                                    href="https://www.google.com/maps/search/?api=1&query=10866+Washington+Blvd+Suite+323+Culver+City+CA+90232" 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="hover:text-red-400 transition-colors duration-200 block"
                                >
                                    <strong className="text-white block mb-1">USA Office</strong>
                                    <span className="block text-blue-200 hover:text-red-400">10866 Washington Blvd Suite 323, Culver City CA 90232</span>
                                </a>
                            </li>
                            <li className="ml-8">
                                <a href="tel:0015038376008" className="block hover:text-red-400 transition-colors duration-200">
                                    001 503 837 6008
                                </a>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-red-400 mt-0.5">🇦🇺</span>
                                <a 
                                    href="https://www.google.com/maps/search/?api=1&query=13+Central+Gr+Broadmeadows+VIC+3047" 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="hover:text-red-400 transition-colors duration-200 block"
                                >
                                    <strong className="text-white block mb-1">Australia Office</strong>
                                    <span className="block text-blue-200 hover:text-red-400">13 Central Gr Broadmeadows VIC 3047</span>
                                </a>
                            </li>
                            <li className="ml-8">
                                <a href="tel:0061280144790" className="block hover:text-red-400 transition-colors duration-200">
                                    006 128 014 4790
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10 px-20 py-5">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-blue-300 text-sm">
                        © 2025 <span className="text-white font-semibold">Sahara For Life Trust</span> — All Rights Reserved.
                    </p>
                    <div className="flex gap-6 text-sm">
                        <Link to="/privacy-policy" className="text-blue-300 hover:text-red-400 transition-colors duration-200">
                            Privacy Policy
                        </Link>
                        <Link to="/terms-conditions" className="text-blue-300 hover:text-red-400 transition-colors duration-200">
                            Terms & Conditions
                        </Link>
                        <a
                            onClick={() => {
                                const link = document.createElement('a');
                                link.href = '/images/volunteerForn.jpg';
                                link.download = 'volunteer_form.jpg';
                                document.body.appendChild(link);
                                link.click();
                                document.body.removeChild(link);
                            }}
                            className="text-blue-300 hover:text-red-400 transition-colors duration-200 cursor-pointer"
                        >
                            Become A Volunteer
                        </a>
                        <a
                            href="https://whatsapp.com/channel/0029VaJPTAC0AgW6wJ8Zgh2E"
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-300 hover:text-red-400 transition-colors duration-200"
                        >
                            WhatsApp Channel
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;