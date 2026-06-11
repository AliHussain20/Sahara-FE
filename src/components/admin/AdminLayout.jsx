// import React from 'react';
// import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';

// const AdminLayout = () => {
//     const location = useLocation();
//     const navigate = useNavigate();
//     const user = JSON.parse(localStorage.getItem('admin_user') || '{}');

//     const handleLogout = () => {
//         localStorage.removeItem('admin_token');
//         localStorage.removeItem('admin_user');
//         navigate('/admin/login');
//     };

//     // Navigation configuration array
//     const menuItems = [
//         { name: 'Dashboard', path: '/admin/dashboard', icon: '📊' },
//         { name: 'Appeals', path: '/admin/appeals', icon: '❤️' },
//         { name: 'Donations', path: '/admin/donations', icon: '💰' },
//         { name: 'Volunteers', path: '/admin/volunteers', icon: '🤝' },
//         { name: 'Gallery', path: '/admin/gallery', icon: '🖼️' },
//         { name: 'Documents', path: '/admin/documents', icon: '📁' },
//     ];

//     return (
//         <div className="flex h-screen bg-gray-100 overflow-hidden">
//             {/* SIDEBAR */}
//             <aside className="w-64 bg-slate-900 text-white flex flex-col justify-between hidden md:flex z-10 shadow-xl">
//                 <div>
//                     {/* Header/Logo Branding */}
//                     <div className="h-16 flex items-center justify-center bg-slate-950 px-4 border-b border-slate-800">
//                         <span className="text-xl font-bold tracking-wider text-red-500">SAHARA <span className="text-white text-sm font-normal">CMS</span></span>
//                     </div>

//                     {/* Nav Links */}
//                     <nav className="mt-6 px-3 space-y-1">
//                         {menuItems.map((item) => {
//                             const isActive = location.pathname === item.path;
//                             return (
//                                 <Link
//                                     key={item.path}
//                                     to={item.path}
//                                     className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
//                                         isActive
//                                             ? 'bg-red-600 text-white shadow-md'
//                                             : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
//                                     }`}
//                                 >
//                                     <span className="text-lg">{item.icon}</span>
//                                     <span>{item.name}</span>
//                                 </Link>
//                             );
//                         })}
//                     </nav>
//                 </div>

//                 {/* Sidebar Footer User Info */}
//                 <div className="p-4 border-t border-slate-800 bg-slate-950 flex flex-col space-y-2">
//                     <div className="text-xs text-slate-400">Logged in as:</div>
//                     <div className="text-sm font-semibold truncate text-slate-200">{user.name || 'Admin'}</div>
//                 </div>
//             </aside>

//             {/* MAIN CONTENT AREA */}
//             <div className="flex-1 flex flex-col overflow-hidden">
//                 {/* TOP NAVBAR */}
//                 <header className="h-16 bg-white shadow-sm flex items-center justify-between px-6 z-10">
//                     <div className="text-lg font-semibold text-gray-700">
//                         {menuItems.find(item => item.path === location.pathname)?.name || 'Admin Panel'}
//                     </div>
                    
//                     <button
//                         onClick={handleLogout}
//                         className="px-4 py-1.5 border border-red-600 text-red-600 rounded-md hover:bg-red-50 text-sm font-medium transition"
//                     >
//                         Sign Out
//                     </button>
//                 </header>

//                 {/* DYNAMIC CONTENT CONTENT ROUTER */}
//                 <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 bg-gray-50">
//                     {/* Inner admin sub-pages bundle renders here efficiently */}
//                     <Outlet />
//                 </main>
//             </div>
//         </div>
//     );
// };

// export default AdminLayout;



import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom'; // Added Outlet
import adminApi from "../../services/adminApi";
const menuItems = [
    { path: '/admin/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/admin/appeals', icon: '🤲', label: 'Appeals' },
    { path: '/admin/donations', icon: '💰', label: 'Donations' },
    { path: '/admin/volunteers', icon: '👥', label: 'Volunteers' },
    { path: '/admin/gallery', icon: '🖼️', label: 'Gallery' },
    { path: '/admin/documents', icon: '📄', label: 'Documents' },
    { path: '/admin/patient-stats', icon: '🏥', label: 'Patient Stats' },
    { path: '/admin/contacts', icon: '✉️', label: 'Contacts' },
];

const AdminLayout = () => { // Removed { children } parameter
    const location = useLocation();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const user = JSON.parse(localStorage.getItem('admin_user') || '{}');

    const handleLogout = async () => {
        try {
            await adminApi.post('/admin/logout');
        } catch (e) {
            // Quietly catch network abort drops during logout cycles
        }
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_user');
        navigate('/admin/login');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar Framework Layout */}
            <aside className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-blue-950 text-white flex flex-col transition-all duration-300 fixed h-full z-40`}>
                
                {/* Brand Logo Header */}
                <div className="p-4 border-b border-white/10 flex items-center gap-3">
                    <img
                        src="http://localhost:8000/storage/images/logo.png"
                        alt="Logo"
                        className="w-8 h-8 object-contain brightness-0 invert flex-shrink-0"
                    />
                    {sidebarOpen && (
                        <div>
                            <p className="font-bold text-sm leading-tight text-white">Sahara For Life</p>
                            <p className="text-blue-300 text-xs">Admin Panel</p>
                        </div>
                    )}
                </div>

                {/* Main Operations Navigation Links */}
                <nav className="flex-1 py-4 overflow-y-auto">
                    {menuItems.map(item => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                                location.pathname === item.path
                                    ? 'bg-red-600 text-white'
                                    : 'text-blue-200 hover:bg-white/10 hover:text-white'
                            }`}
                        >
                            <span className="text-lg flex-shrink-0">{item.icon}</span>
                            {sidebarOpen && <span className="font-medium">{item.label}</span>}
                        </Link>
                    ))}
                </nav>

                {/* Active Admin Profile Display Frame */}
                <div className="p-4 border-t border-white/10 bg-blue-950/50">
                    {sidebarOpen && (
                        <div className="mb-3">
                            <p className="text-white text-sm font-semibold truncate">{user.name || 'Administrator'}</p>
                            <p className="text-blue-300 text-xs truncate">{user.email || 'admin@sahara.org'}</p>
                        </div>
                    )}
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 text-red-400 hover:text-red-300 text-sm transition-colors w-full pt-1"
                    >
                        <span>🚪</span>
                        {sidebarOpen && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Dynamic Content Viewport Layer */}
            <div className="flex-1 flex flex-col min-h-screen">
                {/* Persistent Dynamic Page Header */}
                <header className={`bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-30 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-16'}`}>
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="text-gray-500 hover:text-gray-700 text-xl focus:outline-none"
                    >
                        ☰
                    </button>
                    
                    <div className="flex items-center gap-3">
                        {/* Fixed broken tag assignment syntax layout here */}
                        <a
                            href="/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-blue-950 hover:text-red-600 font-medium transition-colors flex items-center gap-1"
                        >
                            🌐 View Website
                        </a>
                    </div>
                </header>

                {/* Main Dynamic Viewport Box */}
                <main className={`flex-1 p-6 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-16'}`}>
                    {/* CRITICAL: Changed from {children} to <Outlet />.
                      This acts as a placeholder to mount the actual active sub-route component!
                    */}
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;