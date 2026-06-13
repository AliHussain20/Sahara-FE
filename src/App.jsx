// import React, { Suspense, lazy } from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import ScrollToTop from './components/ScrollToTop';
// import RouteScrollToTop from './components/RouteScrollToTop';
// import DepartmentDetail from './pages/DepartmentDetail';

// // Lazy load all pages
// const Home = lazy(() => import('./pages/Home'));
// const Appeals = lazy(() => import('./pages/Appeals'));
// const Contact = lazy(() => import('./pages/Contact'));
// const About = lazy(() => import('./components/About'));
// const DonatePKR = lazy(() => import('./pages/DonatePKR'));
// const Financials = lazy(() => import('./pages/Financials'));
// const ProgressReports = lazy(() => import('./pages/ProgressReports'));
// const ChairmanMessage = lazy(() => import('./pages/ChairmanMessage'));
// const HealthCare = lazy(() => import('./pages/HealthCare')); // Kept this one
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
//      <div className="min-h-screen flex items-center justify-center bg-white">
//          <div className="text-center">
//              <div className="w-16 h-16 border-4 border-blue-950/20 border-t-red-600 rounded-full animate-spin mx-auto mb-4" />
//              <p className="text-blue-950 font-semibold text-sm">Loading...</p>
//          </div>
//      </div>
// );

// function App() {
//      return (
//          <BrowserRouter>
//              <RouteScrollToTop />
//              <Navbar />
//              <Suspense fallback={<PageLoader />}>
//                  <Routes>
//                      <Route path="/" element={<Home />} />
//                      <Route path="/appeals" element={<Appeals />} />
//                      <Route path="/contact" element={<Contact />} />
//                      <Route path="/about" element={<About />} />
//                      <Route path="/donate-pkr" element={<DonatePKR />} />
//                      <Route path="/financials" element={<Financials />} />
//                      <Route path="/progress-reports" element={<ProgressReports />} />
//                      <Route path="/chairman-message" element={<ChairmanMessage />} />
//                      <Route path="/health-care" element={<HealthCare />} />
//                      <Route path="/education" element={<Education />} />
//                      <Route path="/disaster-management" element={<DisasterManagement />} />
//                      <Route path="/rehabilitation" element={<Rehabilitation />} />
//                      <Route path="/ssmcn" element={<SSMCN />} />
//                      <Route path="/board-of-trustees" element={<BoardOfTrustees />} />
//                      <Route path="/donate-qurbani" element={<DonateQurbani />} />
//                      <Route path="/zakat" element={<Zakat />} />
//                      <Route path="/cardiac-unit" element={<CardiacUnit />} />
//                      <Route path="/local-bank-details" element={<LocalBankDetails />} />
//                      <Route path="/international-bank" element={<InternationalBank />} />
//                      <Route path="/certification" element={<Certification />} />
//                      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
//                      <Route path="/terms-conditions" element={<TermsConditions />} />
//                      <Route path="/healthcare" element={<HealthCare />} />
//                      <Route path="/healthcare/:slug" element={<DepartmentDetail />} />

//                      <Route path="*" element={<NotFound />} />
//                  </Routes>
//              </Suspense>
//              <Footer />
//              <ScrollToTop />
//          </BrowserRouter>
//      );
// }

// export default App;

// import React, { Suspense, lazy } from "react";
// import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";

// // Core Layout & Utility Components
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import ScrollToTop from "./components/ScrollToTop";
// import RouteScrollToTop from "./components/RouteScrollToTop";
// import DepartmentDetail from "./pages/DepartmentDetail";
// import CreateAdmin from "./components/admin/CreateAdmin"; // 🟢 Added intact right here

// // Admin Core Protection Guards
// import AdminLayout from "./components/admin/AdminLayout";
// import ProtectedRoute from "./components/admin/ProtectedRoute";

// // Lazy-Loaded Public Website Pages
// const Home = lazy(() => import("./pages/Home"));
// const Appeals = lazy(() => import("./pages/Appeals"));
// const Contact = lazy(() => import("./pages/Contact"));
// const About = lazy(() => import("./components/About"));
// const DonatePKR = lazy(() => import("./pages/DonatePKR"));
// const Financials = lazy(() => import("./pages/Financials"));
// const ProgressReports = lazy(() => import("./pages/ProgressReports"));
// const ChairmanMessage = lazy(() => import("./pages/ChairmanMessage"));
// const HealthCare = lazy(() => import("./pages/HealthCare"));
// const Education = lazy(() => import("./pages/Education"));
// const DisasterManagement = lazy(() => import("./pages/DisasterManagement"));
// const Rehabilitation = lazy(() => import("./pages/Rehabilitation"));
// const SSMCN = lazy(() => import("./pages/SSMCN"));
// const BoardOfTrustees = lazy(() => import("./pages/BoardOfTrustees"));
// const DonateQurbani = lazy(() => import("./pages/DonateQurbani"));
// const Zakat = lazy(() => import("./pages/Zakat"));
// const CardiacUnit = lazy(() => import("./pages/CardiacUnit"));
// const LocalBankDetails = lazy(() => import("./pages/LocalBankDetails"));
// const InternationalBank = lazy(() => import("./pages/InternationalBank"));
// const Certification = lazy(() => import("./pages/Certification"));
// const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
// const TermsConditions = lazy(() => import("./pages/TermsConditions"));
// const NotFound = lazy(() => import("./pages/NotFound"));

// // Lazy-Loaded Admin Dashboard Pages (Paths Fixed to Match Folder Exactly)
// const AdminLogin = lazy(() => import("./components/admin/AdminLogin"));
// const AdminDashboard = lazy(() => import("./components/admin/AdminDashboard"));
// const AdminAppeals = lazy(() => import("./components/admin/AdminAppeals"));
// const AdminDonations = lazy(() => import("./components/admin/Donations"));
// const AdminVolunteers = lazy(() => import("./components/admin/Volunteers"));
// const AdminGallery = lazy(() => import("./components/admin/Gallery"));
// const AdminDocuments = lazy(() => import("./components/admin/Documents"));
// const AdminPatientStats = lazy(() => import("./components/admin/PatientStats"));
// const AdminContacts = lazy(() => import("./components/admin/Contacts"));
// const AdminLogs = lazy(() => import("./components/admin/AuditLogs")); // 🟢 Added intact right here

// // Optimized UI Global Spinner Loader
// const PageLoader = () => (
//   <div className="min-h-screen flex items-center justify-center bg-white">
//     <div className="text-center">
//       <div className="w-16 h-16 border-4 border-blue-950/20 border-t-red-600 rounded-full animate-spin mx-auto mb-4" />
//       <p className="text-blue-950 font-semibold text-sm">
//         Loading System Layout...
//       </p>
//     </div>
//   </div>
// );

// // 1. PUBLIC LAYOUT: Appends website Nav & Footer automatically to everything inside it
// const PublicLayout = () => (
//   <>
//     <Navbar />
//     <Outlet />
//     <Footer />
//   </>
// );

// function App() {
//   return (
//     <BrowserRouter>
//       <RouteScrollToTop />
//       <Suspense fallback={<PageLoader />}>
//         <Routes>
//           {/* =========================================================
//                         PUBLIC WEBSITE ROUTING GROUP (Includes Navbar & Footer)
//                        ========================================================= */}
//           <Route element={<PublicLayout />}>
//             <Route path="/" element={<Home />} />
//             <Route path="/appeals" element={<Appeals />} />
//             <Route path="/contact" element={<Contact />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/donate-pkr" element={<DonatePKR />} />
//             <Route path="/financials" element={<Financials />} />
//             <Route path="/progress-reports" element={<ProgressReports />} />
//             <Route path="/chairman-message" element={<ChairmanMessage />} />
//             <Route path="/health-care" element={<HealthCare />} />
//             <Route path="/healthcare" element={<HealthCare />} />
//             <Route path="/healthcare/:slug" element={<DepartmentDetail />} />
//             <Route path="/education" element={<Education />} />
//             <Route
//               path="/disaster-management"
//               element={<DisasterManagement />}
//             />
//             <Route path="/rehabilitation" element={<Rehabilitation />} />
//             <Route path="/ssmcn" element={<SSMCN />} />
//             <Route path="/board-of-trustees" element={<BoardOfTrustees />} />
//             <Route path="/donate-qurbani" element={<DonateQurbani />} />
//             <Route path="/zakat" element={<Zakat />} />
//             <Route path="/cardiac-unit" element={<CardiacUnit />} />
//             <Route path="/local-bank-details" element={<LocalBankDetails />} />
//             <Route path="/international-bank" element={<InternationalBank />} />
//             <Route path="/certification" element={<Certification />} />
//             <Route path="/privacy-policy" element={<PrivacyPolicy />} />
//             <Route path="/terms-conditions" element={<TermsConditions />} />
//           </Route>

//           {/* =========================================================
//                         ADMIN PORTAL ROUTING GROUP (No Website Navbar or Footer)
//                        ========================================================= */}
//           {/* Public Login Screen (Isolated cleanly) */}
//           <Route path="/admin/login" element={<AdminLogin />} />

//           {/* Protected Backoffice Framework */}
//           <Route element={<ProtectedRoute />}>
//             <Route element={<AdminLayout />}>
//               <Route path="/admin/dashboard" element={<AdminDashboard />} />
//               <Route path="/admin/appeals" element={<AdminAppeals />} />
//               <Route path="/admin/donations" element={<AdminDonations />} />
//               <Route path="/admin/volunteers" element={<AdminVolunteers />} />
//               <Route path="/admin/gallery" element={<AdminGallery />} />
//               <Route path="/admin/documents" element={<AdminDocuments />} />
//               <Route
//                 path="/admin/patient-stats"
//                 element={<AdminPatientStats />}
//               />
//               <Route path="/admin/contacts" element={<AdminContacts />} />
//               {/*
//                     LOGS & USER MANAGEMENT
//                <Route path="/admin/logs" element={<AdminLogs />} />

//                         MANAGE USERS (Create Admins)

//               <Route path="/admin/manage-users" element={<CreateAdmin />} />
//             </Route>*/}

//           </Route>
//           {/* Global Fallback Wildcard Route */}
//           <Route path="/* " element={<NotFound />} />
//         </Routes>
//       </Suspense>
//       <ScrollToTop />
//     </BrowserRouter>
//   );
// }

// export default App;
import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import axios from "axios";

// 🟢 GLOBAL SECURITY CONFIGURATION
// This ensures every request from the React app includes the necessary
// cookies and CSRF tokens automatically.
axios.defaults.withCredentials = true;
axios.defaults.withXSRFToken = true;

// Core Layout & Utility Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import RouteScrollToTop from "./components/RouteScrollToTop";
import DepartmentDetail from "./pages/DepartmentDetail";
import CreateAdmin from "./components/admin/CreateAdmin";

// Admin Core Protection Guards
import AdminLayout from "./components/admin/AdminLayout";
import ProtectedRoute from "./components/admin/ProtectedRoute";

// ... (Rest of your imports remain exactly as they were)
const Home = lazy(() => import("./pages/Home"));
const Appeals = lazy(() => import("./pages/Appeals"));
const Contact = lazy(() => import("./pages/Contact"));
const About = lazy(() => import("./components/About"));
const DonatePKR = lazy(() => import("./pages/DonatePKR"));
const Financials = lazy(() => import("./pages/Financials"));
const ProgressReports = lazy(() => import("./pages/ProgressReports"));
const ChairmanMessage = lazy(() => import("./pages/ChairmanMessage"));
const HealthCare = lazy(() => import("./pages/HealthCare"));
const Education = lazy(() => import("./pages/Education"));
const DisasterManagement = lazy(() => import("./pages/DisasterManagement"));
const Rehabilitation = lazy(() => import("./pages/Rehabilitation"));
const SSMCN = lazy(() => import("./pages/SSMCN"));
const BoardOfTrustees = lazy(() => import("./pages/BoardOfTrustees"));
const DonateQurbani = lazy(() => import("./pages/DonateQurbani"));
const Zakat = lazy(() => import("./pages/Zakat"));
const CardiacUnit = lazy(() => import("./pages/CardiacUnit"));
const LocalBankDetails = lazy(() => import("./pages/LocalBankDetails"));
const InternationalBank = lazy(() => import("./pages/InternationalBank"));
const Certification = lazy(() => import("./pages/Certification"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsConditions = lazy(() => import("./pages/TermsConditions"));
const NotFound = lazy(() => import("./pages/NotFound"));

const AdminLogin = lazy(() => import("./components/admin/AdminLogin"));
const AdminDashboard = lazy(() => import("./components/admin/AdminDashboard"));
const AdminAppeals = lazy(() => import("./components/admin/AdminAppeals"));
const AdminDonations = lazy(() => import("./components/admin/Donations"));
const AdminVolunteers = lazy(() => import("./components/admin/Volunteers"));
const AdminGallery = lazy(() => import("./components/admin/Gallery"));
const AdminDocuments = lazy(() => import("./components/admin/Documents"));
const AdminPatientStats = lazy(() => import("./components/admin/PatientStats"));
const AdminContacts = lazy(() => import("./components/admin/Contacts"));
const AdminLogs = lazy(() => import("./components/admin/AuditLogs"));

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-white">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-blue-950/20 border-t-red-600 rounded-full animate-spin mx-auto mb-4" />
      <p className="text-blue-950 font-semibold text-sm">
        Loading System Layout...
      </p>
    </div>
  </div>
);

const PublicLayout = () => (
  <>
    <Navbar />
    <Outlet />
    <Footer />
  </>
);

function App() {
  return (
    <BrowserRouter>
      <RouteScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/appeals" element={<Appeals />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/donate-pkr" element={<DonatePKR />} />
            <Route path="/financials" element={<Financials />} />
            <Route path="/progress-reports" element={<ProgressReports />} />
            <Route path="/chairman-message" element={<ChairmanMessage />} />
            <Route path="/health-care" element={<HealthCare />} />
            <Route path="/healthcare" element={<HealthCare />} />
            <Route path="/healthcare/:slug" element={<DepartmentDetail />} />
            <Route path="/education" element={<Education />} />
            <Route
              path="/disaster-management"
              element={<DisasterManagement />}
            />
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
          </Route>

          <Route path="/admin/login" element={<AdminLogin />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/appeals" element={<AdminAppeals />} />
              <Route path="/admin/donations" element={<AdminDonations />} />
              <Route path="/admin/volunteers" element={<AdminVolunteers />} />
              <Route path="/admin/gallery" element={<AdminGallery />} />
              <Route path="/admin/documents" element={<AdminDocuments />} />
              <Route
                path="/admin/patient-stats"
                element={<AdminPatientStats />}
              />
              <Route path="/admin/contacts" element={<AdminContacts />} />
            </Route>
          </Route>

          <Route path="/*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <ScrollToTop />
    </BrowserRouter>
  );
}

export default App;
