        import React from 'react';
        import { BrowserRouter, Routes, Route } from 'react-router-dom';
        import Navbar from './components/Navbar';
        import Footer from './components/Footer';
        import ScrollToTop from './components/ScrollToTop';
        import RouteScrollToTop from './components/RouteScrollToTop';
        import Home from './pages/Home';
        import Appeals from './pages/Appeals';
        import Contact from './pages/Contact';
        import About from './components/About';
        import DonatePKR from './pages/DonatePKR';
        import Financials from './pages/Financials';
        import ProgressReports from './pages/ProgressReports';
        import ChairmanMessage from './pages/ChairmanMessage';
        import HealthCare from './pages/HealthCare';
        import Education from './pages/Education';
        import DisasterManagement from './pages/DisasterManagement';
        import Rehabilitation from './pages/Rehabilitation';
        import SSMCN from './pages/SSMCN';
        import BoardOfTrustees from './pages/BoardOfTrustees';
        import DonateQurbani from './pages/DonateQurbani';
        import Zakat from './pages/Zakat';
        import CardiacUnit from './pages/CardiacUnit';
        import LocalBankDetails from './pages/LocalBankDetails';
        import InternationalBank from './pages/InternationalBank';
        import Certification from './pages/Certification';
        import NotFound from './pages/NotFound';
        import PrivacyPolicy from './pages/PrivacyPolicy';
        import TermsConditions from './pages/TermsConditions';
        function App() {
            return (
                <BrowserRouter>
            <RouteScrollToTop />
            <Navbar />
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
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                    <Footer />
                <ScrollToTop />
            </BrowserRouter>
            );
        }

        export default App;