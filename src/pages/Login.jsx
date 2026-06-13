// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import adminApi from '../services/adminApi';

// const Login = () => {
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [error, setError] = useState('');
//     const [loading, setLoading] = useState(false);
//     const navigate = useNavigate();

//     const handleLogin = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setError('');

//         try {
//             const res = await adminApi.post('/admin/login', { email, password });
//             localStorage.setItem('admin_token', res.data.token);
//             localStorage.setItem('admin_user', JSON.stringify(res.data.user));
//             navigate('/admin/dashboard');
//         } catch (err) {
//             setError('Invalid email or password. Please try again.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-blue-950 to-blue-900 flex items-center justify-center px-4">
//             <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
//                 {/* Logo */}
//                 <div className="text-center mb-8">
//                     <img
//                         src="http://localhost:8000/storage/images/logo.png"
//                         alt="Sahara For Life Trust"
//                         className="h-16 mx-auto mb-4"
//                     />
//                     <h1 className="text-2xl font-bold text-blue-950">Admin Panel</h1>
//                     <p className="text-gray-500 text-sm mt-1">Sahara For Life Trust CMS</p>
//                 </div>

//                 {error && (
//                     <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 text-sm">
//                         ⚠️ {error}
//                     </div>
//                 )}

//                 <form onSubmit={handleLogin} className="space-y-5">
//                     <div>
//                         <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
//                         <input
//                             type="email"
//                             value={email}
//                             onChange={e => setEmail(e.target.value)}
//                             placeholder="admin@saharaforlife.org"
//                             required
//                             className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-950 focus:ring-2 focus:ring-blue-950/10"
//                         />
//                     </div>
//                     <div>
//                         <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
//                         <input
//                             type="password"
//                             value={password}
//                             onChange={e => setPassword(e.target.value)}
//                             placeholder="••••••••"
//                             required
//                             className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-950 focus:ring-2 focus:ring-blue-950/10"
//                         />
//                     </div>
//                     <button
//                         type="submit"
//                         disabled={loading}
//                         className="w-full bg-blue-950 text-white py-3 rounded-xl font-semibold hover:bg-blue-900 transition-colors disabled:opacity-50"
//                     >
//                         {loading ? 'Logging in...' : 'Login to Dashboard'}
//                     </button>
//                 </form>

//                 <p className="text-center text-xs text-gray-400 mt-6">
//                     Sahara For Life Trust © 2025 — Admin Access Only
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default Login;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import adminApi from "../../services/adminApi";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // 1. Mandatory Handshake
      await axios.get("http://192.168.0.120:8000/sanctum/csrf-cookie", {
        withCredentials: true,
      });

      // 2. Login Request
      const response = await adminApi.post("/admin/login", {
        email,
        password,
      });

      console.log("Login successful", response.data);
      navigate("/admin/dashboard");
    } catch (err) {
      console.error("Login failed", err);
      setError(
        err.response?.data?.message || "Invalid credentials or server error",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 to-blue-900 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <img
            src="http://192.168.0.120:8000/storage/images/logo.png" // Fixed IP here
            alt="Sahara For Life Trust"
            className="h-16 mx-auto mb-4"
          />
          <h1 className="text-2xl font-bold text-blue-950">Admin Panel</h1>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@saharaforlife.org"
            required
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-950 text-white py-3 rounded-xl font-semibold hover:bg-blue-900 transition-colors disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login to Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
