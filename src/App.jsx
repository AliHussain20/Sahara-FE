// import React, { Suspense, lazy } from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import ScrollToTop from './components/ScrollToTop';
// import RouteScrollToTop from './components/RouteScrollToTop';

// // Lazy load all pages
// const Home = lazy(() => import('./pages/Home'));
// const Appeals = lazy(() => import('./pages/Appeals'));
// const Contact = lazy(() => import('./pages/Contact'));
// const About = lazy(() => import('./components/About'));
// const DonatePKR = lazy(() => import('./pages/DonatePKR'));
// const Financials = lazy(() => import('./pages/Financials'));
// const ProgressReports = lazy(() => import('./pages/ProgressReports'));
// const ChairmanMessage = lazy(() => import('./pages/ChairmanMessage'));
// const HealthCare = lazy(() => import('./pages/HealthCare'));
// const Education = lazy(() => import('./pages/Education'));
// const DisasterManagement = lazy(() => import('./pages/DisasterManagement'));
// const Rehabilitation = lazy(() => import('./pages/Rehabilitation'));
// const SSMCN = lazy(() => import('./pages/SSMCN'));
// const BoardOfTrustees = lazy(() => import('./pages/BoardOfTrustees'));
// const DonateQurbani = lazy(() => import('./pages/DonateQurbani'));
// const Zakat = lazy(() => import('./pages/Zakat'));
// const CardiacUnit = lazy(() => import('./pages/CardiacUnit'));
// const LocalBankDetails = lazy(() => import('./pages/LocalBankDetails'));
// const InternationalBank = lazy(() => import('./pages/InternationalBank'));
// const Certification = lazy(() => import('./pages/Certification'));
// const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
// const TermsConditions = lazy(() => import('./pages/TermsConditions'));
// const NotFound = lazy(() => import('./pages/NotFound'));

// // Loading spinner
// const PageLoader = () => (
//     <div className="min-h-screen flex items-center justify-center bg-white">
//         <div className="text-center">
//             <div className="w-16 h-16 border-4 border-blue-950/20 border-t-red-600 rounded-full animate-spin mx-auto mb-4" />
//             <p className="text-blue-950 font-semibold text-sm">Loading...</p>
//         </div>
//     </div>
// );

// function App() {
//     return (
//         <BrowserRouter>
//             <RouteScrollToTop />
//             <Navbar />
//             <Suspense fallback={<PageLoader />}>
//                 <Routes>
//                     <Route path="/" element={<Home />} />
//                     <Route path="/appeals" element={<Appeals />} />
//                     <Route path="/contact" element={<Contact />} />
//                     <Route path="/about" element={<About />} />
//                     <Route path="/donate-pkr" element={<DonatePKR />} />
//                     <Route path="/financials" element={<Financials />} />
//                     <Route path="/progress-reports" element={<ProgressReports />} />
//                     <Route path="/chairman-message" element={<ChairmanMessage />} />
//                     <Route path="/health-care" element={<HealthCare />} />
//                     <Route path="/education" element={<Education />} />
//                     <Route path="/disaster-management" element={<DisasterManagement />} />
//                     <Route path="/rehabilitation" element={<Rehabilitation />} />
//                     <Route path="/ssmcn" element={<SSMCN />} />
//                     <Route path="/board-of-trustees" element={<BoardOfTrustees />} />
//                     <Route path="/donate-qurbani" element={<DonateQurbani />} />
//                     <Route path="/zakat" element={<Zakat />} />
//                     <Route path="/cardiac-unit" element={<CardiacUnit />} />
//                     <Route path="/local-bank-details" element={<LocalBankDetails />} />
//                     <Route path="/international-bank" element={<InternationalBank />} />
//                     <Route path="/certification" element={<Certification />} />
//                     <Route path="/privacy-policy" element={<PrivacyPolicy />} />
//                     <Route path="/terms-conditions" element={<TermsConditions />} />
//                     <Route path="*" element={<NotFound />} />
//                 </Routes>
//             </Suspense>
//             <Footer />
//             <ScrollToTop />
//         </BrowserRouter>
//     );
// }

// export default App;



import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import RouteScrollToTop from './components/RouteScrollToTop';
import DepartmentDetail from './pages/DepartmentDetail';

// Lazy load all pages
const Home = lazy(() => import('./pages/Home'));
const Appeals = lazy(() => import('./pages/Appeals'));
const Contact = lazy(() => import('./pages/Contact'));
const About = lazy(() => import('./components/About'));
const DonatePKR = lazy(() => import('./pages/DonatePKR'));
const Financials = lazy(() => import('./pages/Financials'));
const ProgressReports = lazy(() => import('./pages/ProgressReports'));
const ChairmanMessage = lazy(() => import('./pages/ChairmanMessage'));
const HealthCare = lazy(() => import('./pages/HealthCare')); // Kept this one
const Education = lazy(() => import('./pages/Education'));
const DisasterManagement = lazy(() => import('./pages/DisasterManagement'));
const Rehabilitation = lazy(() => import('./pages/Rehabilitation'));
const SSMCN = lazy(() => import('./pages/SSMCN'));
const BoardOfTrustees = lazy(() => import('./pages/BoardOfTrustees'));
const DonateQurbani = lazy(() => import('./pages/DonateQurbani'));
const Zakat = lazy(() => import('./pages/Zakat'));
const CardiacUnit = lazy(() => import('./pages/CardiacUnit'));
const LocalBankDetails = lazy(() => import('./pages/LocalBankDetails'));
const InternationalBank = lazy(() => import('./pages/InternationalBank'));
const Certification = lazy(() => import('./pages/Certification'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsConditions = lazy(() => import('./pages/TermsConditions'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Loading spinner
const PageLoader = () => (
    <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-950/20 border-t-red-600 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-blue-950 font-semibold text-sm">Loading...</p>
        </div>
    </div>
);

function App() {
    return (
        <BrowserRouter>
            <RouteScrollToTop />
            <Navbar />
            <Suspense fallback={<PageLoader />}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/appeals" element={<Appeals />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/donate-pkr" element={<DonatePKR />} />
                    <Route path="/financials" element={<Financials />} />
                    <Route path="/progress-reports" element={<ProgressReports />} />
                    <Route path="/chairman-message" element={<ChairmanMessage />} />
                    <Route path="/health-care" element={<HealthCare />} />
                    <Route path="/education" element={<Education />} />
                    <Route path="/disaster-management" element={<DisasterManagement />} />
                    <Route path="/rehabilitation" element={<Rehabilitation />} />
                    <Route path="/ssmcn" element={<SSMCN />} />
                    <Route path="/board-of-trustees" element={<BoardOfTrustees />} />
                    <Route path="/donate-qurbani" element={<DonateQurbani />} />
                    <Route path="/zakat" element={<Zakat />} />
                    <Route path="/cardiac-unit" element={<CardiacUnit />} />
                    <Route path="/local-bank-details" element={<LocalBankDetails />} />
                    <Route path="/international-bank" element={<InternationalBank />} />
                    <Route path="/certification" element={<Certification />} />
                    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                    <Route path="/terms-conditions" element={<TermsConditions />} />
                    <Route path="/healthcare" element={<HealthCare />} />
                    <Route path="/healthcare/:slug" element={<DepartmentDetail />} />

                    <Route path="*" element={<NotFound />} />
                </Routes>
            </Suspense>
            <Footer />
            <ScrollToTop />
        </BrowserRouter>
    );
}

export default App;