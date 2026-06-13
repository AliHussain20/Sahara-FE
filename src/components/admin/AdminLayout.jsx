// import React, { useState } from "react";
// import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
// import adminApi from "../../services/adminApi";

// const currentUser = JSON.parse(localStorage.getItem("admin_user") || "{}");

// const menuItems = [
//   { path: "/admin/dashboard", icon: "📊", label: "Dashboard" },
//   { path: "/admin/appeals", icon: "🤲", label: "Appeals" },
//   { path: "/admin/donations", icon: "💰", label: "Donations" },
//   { path: "/admin/volunteers", icon: "👥", label: "Volunteers" },
//   { path: "/admin/gallery", icon: "🖼️", label: "Gallery" },
//   { path: "/admin/documents", icon: "📄", label: "Documents" },
//   { path: "/admin/patient-stats", icon: "🏥", label: "Patient Stats" },
//   { path: "/admin/contacts", icon: "✉️", label: "Contacts" },
//   { path: "/admin/logs", icon: "🛡️", label: "System Logs" }, // 🟢 Added cleanly right here!
// ];

// const AdminLayout = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const user = JSON.parse(localStorage.getItem("admin_user") || "{}");

//   const handleLogout = async () => {
//     try {
//       await adminApi.post("/admin/logout");
//     } catch (e) {
//       // Quietly catch network abort drops during logout cycles
//     }
//     localStorage.removeItem("admin_token");
//     localStorage.removeItem("admin_user");
//     navigate("/admin/login");
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex">
//       {/* Sidebar Framework Layout */}
//       <aside
//         className={`${sidebarOpen ? "w-64" : "w-16"} bg-blue-950 text-white flex flex-col transition-all duration-300 fixed h-full z-40`}
//       >
//         {/* Brand Logo Header */}
//         <div className="p-4 border-b border-white/10 flex items-center gap-3">
//           <img
//             src="http://localhost:8000/storage/images/logo.png"
//             alt="Logo"
//             className="w-8 h-8 object-contain brightness-0 invert flex-shrink-0"
//           />
//           {sidebarOpen && (
//             <div>
//               <p className="font-bold text-sm leading-tight text-white">
//                 Sahara For Life
//               </p>
//               <p className="text-blue-300 text-xs">Admin Panel</p>
//             </div>
//           )}
//         </div>

//         {/* Main Operations Navigation Links */}
//         <nav className="flex-1 py-4 overflow-y-auto">
//           {menuItems.map((item) => (
//             <Link
//               key={item.path}
//               to={item.path}
//               className={`flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
//                 location.pathname === item.path
//                   ? "bg-red-600 text-white"
//                   : "text-blue-200 hover:bg-white/10 hover:text-white"
//               }`}
//             >
//               <span className="text-lg flex-shrink-0">{item.icon}</span>
//               {sidebarOpen && <span className="font-medium">{item.label}</span>}
//             </Link>
//           ))}
//           <nav className="space-y-1">
//             <Link to="/admin/dashboard">Dashboard</Link>
//             <Link to="/admin/appeals">Appeals</Link>

//             {/* 🔒 Strict UI Guard: Only display this route connection if they are Super Admin */}
//             {currentUser.role === "super_admin" && (
//               <Link
//                 to="/admin/manage-users"
//                 className="flex items-center gap-2 p-2 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white"
//               >
//                 <span>🔑</span> Manage Admins
//               </Link>
//             )}
//           </nav>
//         </nav>

//         {/* Active Admin Profile Display Frame */}
//         <div className="p-4 border-t border-white/10 bg-blue-950/50">
//           {sidebarOpen && (
//             <div className="mb-3">
//               <p className="text-white text-sm font-semibold truncate">
//                 {user.name || "Administrator"}
//               </p>
//               <p className="text-blue-300 text-xs truncate">
//                 {user.email || "admin@sahara.org"}
//               </p>
//             </div>
//           )}
//           <button
//             onClick={handleLogout}
//             className="flex items-center gap-2 text-red-400 hover:text-red-300 text-sm transition-colors w-full pt-1"
//           >
//             <span>🚪</span>
//             {sidebarOpen && <span>Logout</span>}
//           </button>
//         </div>
//       </aside>

//       {/* Dynamic Content Viewport Layer */}
//       <div className="flex-1 flex flex-col min-h-screen">
//         {/* Persistent Dynamic Page Header */}
//         <header
//           className={`bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-30 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-16"}`}
//         >
//           <button
//             onClick={() => setSidebarOpen(!sidebarOpen)}
//             className="text-gray-500 hover:text-gray-700 text-xl focus:outline-none"
//           >
//             ☰
//           </button>

//           <div className="flex items-center gap-3">
//             <a
//               href="/"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-sm text-blue-950 hover:text-red-600 font-medium transition-colors flex items-center gap-1"
//             >
//               🌐 View Website
//             </a>
//           </div>
//         </header>

//         {/* Main Dynamic Viewport Box */}
//         <main
//           className={`flex-1 p-6 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-16"}`}
//         >
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// };

// export default AdminLayout;

// import React, { useState } from "react";
// import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
// import adminApi from "../../services/adminApi";

// const AdminLayout = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [sidebarOpen, setSidebarOpen] = useState(true);

//   // Safely parse user, handling cases where it might be null
//   const user = JSON.parse(localStorage.getItem("admin_user") || "{}");

//   const menuItems = [
//     { path: "/admin/dashboard", icon: "📊", label: "Dashboard" },
//     { path: "/admin/appeals", icon: "🤲", label: "Appeals" },
//     { path: "/admin/donations", icon: "💰", label: "Donations" },
//     { path: "/admin/volunteers", icon: "👥", label: "Volunteers" },
//     { path: "/admin/gallery", icon: "🖼️", label: "Gallery" },
//     { path: "/admin/documents", icon: "📄", label: "Documents" },
//     { path: "/admin/patient-stats", icon: "🏥", label: "Patient Stats" },
//     { path: "/admin/contacts", icon: "✉️", label: "Contacts" },
//     { path: "/admin/logs", icon: "🛡️", label: "System Logs" },
//   ];

//   const handleLogout = async () => {
//     try {
//       await adminApi.post("/admin/logout");
//     } catch (e) {
//       // Quietly handle logout errors
//     }
//     localStorage.removeItem("admin_token");
//     localStorage.removeItem("admin_user");
//     navigate("/admin/login");
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex">
//       {/* Sidebar */}
//       <aside
//         className={`${sidebarOpen ? "w-64" : "w-16"} bg-blue-950 text-white flex flex-col transition-all duration-300 fixed h-full z-40`}
//       >
//         <div className="p-4 border-b border-white/10 flex items-center gap-3">
//           <img
//             src="http://localhost:8000/storage/images/logo.png"
//             alt="Logo"
//             className="w-8 h-8 object-contain brightness-0 invert flex-shrink-0"
//           />
//           {sidebarOpen && (
//             <div>
//               <p className="font-bold text-sm leading-tight text-white">
//                 Sahara For Life
//               </p>
//               <p className="text-blue-300 text-xs">Admin Panel</p>
//             </div>
//           )}
//         </div>

//         <nav className="flex-1 py-4 overflow-y-auto">
//           {menuItems.map((item) => (
//             <Link
//               key={item.path}
//               to={item.path}
//               className={`flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
//                 location.pathname === item.path
//                   ? "bg-red-600 text-white"
//                   : "text-blue-200 hover:bg-white/10 hover:text-white"
//               }`}
//             >
//               <span className="text-lg flex-shrink-0">{item.icon}</span>
//               {sidebarOpen && <span className="font-medium">{item.label}</span>}
//             </Link>
//           ))}

//           {/* Super Admin Only Section */}
//           {user.role === "super_admin" && (
//             <div className="mt-4 px-4">
//               <Link
//                 to="/admin/manage-users"
//                 className="flex items-center gap-3 p-2 rounded-lg text-blue-200 hover:bg-white/10 hover:text-white text-sm"
//               >
//                 <span>🔑</span> {sidebarOpen && "Manage Admins"}
//               </Link>
//             </div>
//           )}
//         </nav>

//         {/* Profile Section */}
//         <div className="p-4 border-t border-white/10 bg-blue-950/50">
//           {sidebarOpen && (
//             <div className="mb-3">
//               <p className="text-white text-sm font-semibold truncate">
//                 {user.name || "Administrator"}
//               </p>
//               <p className="text-blue-300 text-xs truncate">
//                 {user.email || "admin@sahara.org"}
//               </p>
//             </div>
//           )}
//           <button
//             onClick={handleLogout}
//             className="flex items-center gap-2 text-red-400 hover:text-red-300 text-sm transition-colors w-full"
//           >
//             <span>🚪</span> {sidebarOpen && <span>Logout</span>}
//           </button>
//         </div>
//       </aside>

//       {/* Viewport */}
//       <div className="flex-1 flex flex-col min-h-screen">
//         <header
//           className={`bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-30 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-16"}`}
//         >
//           <button
//             onClick={() => setSidebarOpen(!sidebarOpen)}
//             className="text-gray-500 hover:text-gray-700 text-xl"
//           >
//             ☰
//           </button>
//           <a
//             href="/"
//             target="_blank"
//             className="text-sm text-blue-950 hover:text-red-600 font-medium"
//           >
//             🌐 View Website
//           </a>
//         </header>

//         <main
//           className={`flex-1 p-6 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-16"}`}
//         >
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// };
import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
import axios from "axios"; // 🟢 Import standard axios
import adminApi from "../../services/adminApi";

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState({});

  useEffect(() => {
    const fetchUser = async () => {
      try {
        // 1. Initialize CSRF protection handshake (Targeting the root, not /api)
        // Ensure the URL matches your backend domain exactly
        await axios.get("http://192.168.0.120:8000/sanctum/csrf-cookie", {
          withCredentials: true,
        });

        // 2. Fetch authenticated user data using your configured adminApi
        const response = await adminApi.get("/admin/me");
        setUser(response.data);
      } catch (error) {
        // Redirect to login if 401 Unauthorized
        if (error.response?.status === 401) {
          navigate("/admin/login");
        }
      }
    };

    fetchUser();
  }, [navigate]);

  // ... (rest of your component remains the same)
  const menuItems = [
    { path: "/admin/dashboard", icon: "📊", label: "Dashboard" },
    { path: "/admin/appeals", icon: "🤲", label: "Appeals" },
    { path: "/admin/donations", icon: "💰", label: "Donations" },
    { path: "/admin/volunteers", icon: "👥", label: "Volunteers" },
    { path: "/admin/gallery", icon: "🖼️", label: "Gallery" },
    { path: "/admin/documents", icon: "📄", label: "Documents" },
    { path: "/admin/patient-stats", icon: "🏥", label: "Patient Stats" },
    { path: "/admin/contacts", icon: "✉️", label: "Contacts" },
    { path: "/admin/logs", icon: "🛡️", label: "System Logs" },
  ];

  const handleLogout = async () => {
    try {
      await adminApi.post("/admin/logout");
    } catch (e) {
      console.error("Logout failed", e);
    }
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside
        className={`${sidebarOpen ? "w-64" : "w-16"} bg-blue-950 text-white flex flex-col transition-all duration-300 fixed h-full z-40`}
      >
        <div className="p-4 border-b border-white/10 flex items-center gap-3">
          <img
            src="http://localhost:8000/storage/images/logo.png"
            alt="Logo"
            className="w-8 h-8 object-contain brightness-0 invert flex-shrink-0"
          />
          {sidebarOpen && (
            <div>
              <p className="font-bold text-sm leading-tight text-white">
                Sahara For Life
              </p>
              <p className="text-blue-300 text-xs">Admin Panel</p>
            </div>
          )}
        </div>

        <nav className="flex-1 py-4 overflow-y-auto">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                location.pathname === item.path
                  ? "bg-red-600 text-white"
                  : "text-blue-200 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span className="text-lg flex-shrink-0">{item.icon}</span>
              {sidebarOpen && <span className="font-medium">{item.label}</span>}
            </Link>
          ))}
          {user.role === "super_admin" && (
            <div className="mt-4 px-4">
              <Link
                to="/admin/manage-users"
                className="flex items-center gap-3 p-2 rounded-lg text-blue-200 hover:bg-white/10 hover:text-white text-sm"
              >
                <span>🔑</span> {sidebarOpen && "Manage Admins"}
              </Link>
            </div>
          )}
        </nav>

        <div className="p-4 border-t border-white/10 bg-blue-950/50">
          {sidebarOpen && (
            <div className="mb-3">
              <p className="text-white text-sm font-semibold truncate">
                {user.name || "Loading..."}
              </p>
              <p className="text-blue-300 text-xs truncate">
                {user.email || ""}
              </p>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-400 hover:text-red-300 text-sm transition-colors w-full"
          >
            <span>🚪</span> {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-h-screen">
        <header
          className={`bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-30 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-16"}`}
        >
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-gray-500 hover:text-gray-700 text-xl"
          >
            ☰
          </button>
          <a
            href="/"
            target="_blank"
            className="text-sm text-blue-950 hover:text-red-600 font-medium"
          >
            🌐 View Website
          </a>
        </header>
        <main
          className={`flex-1 p-6 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-16"}`}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
