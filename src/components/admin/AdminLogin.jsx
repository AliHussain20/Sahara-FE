// // import React, { useState } from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import api from '../../services/api'; // Adjust this path to point to your api.js file

// // const AdminLogin = () => {
// //     const [email, setEmail] = useState('');
// //     const [password, setPassword] = useState('');
// //     const [error, setError] = useState('');
// //     const [isLoading, setIsLoading] = useState(false);

// //     const navigate = useNavigate();

// //     const handleLogin = async (e) => {
// //         e.preventDefault();
// //         setError('');
// //         setIsLoading(true);

// //         try {
// //             const response = await api.post('/admin/login', {
// //                 email: email,
// //                 password: password
// //             });

// //             // Matches your exact API response structure: response.data.token
// //             const token = response.data.token;
// //             const user = response.data.user;

// //             if (token) {
// //                 localStorage.setItem('admin_token', token);
// //                 localStorage.setItem('admin_user', JSON.stringify(user));

// //                 // Redirecting to the admin dashboard panel
// //                 navigate('/admin/dashboard');
// //             } else {
// //                 setError('Authentication failed. No token received.');
// //             }

// //         } catch (err) {
// //             // Catches validation errors or 401s from Laravel
// //             setError(err.response?.data?.message || 'Invalid login details. Try again.');
// //         } finally {
// //             setIsLoading(false);
// //         }
// //     };

// //     return (
// //         <div className="flex items-center justify-center min-h-screen bg-gray-100">
// //             <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg">
// //                 <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
// //                     Sahara Admin Panel
// //                 </h2>

// //                 {error && (
// //                     <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded border border-red-200">
// //                         {error}
// //                     </div>
// //                 )}

// //                 <form onSubmit={handleLogin}>
// //                     <div className="mb-4">
// //                         <label className="block mb-1 text-sm font-semibold text-gray-700">Email Address</label>
// //                         <input
// //                             type="email"
// //                             value={email}
// //                             onChange={(e) => setEmail(e.target.value)}
// //                             className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
// //                             placeholder="admin@saharaforlife.org"
// //                             required
// //                         />
// //                     </div>

// //                     <div className="mb-6">
// //                         <label className="block mb-1 text-sm font-semibold text-gray-700">Password</label>
// //                         <input
// //                             type="password"
// //                             value={password}
// //                             onChange={(e) => setPassword(e.target.value)}
// //                             className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
// //                             placeholder="••••••••"
// //                             required
// //                         />
// //                     </div>

// //                     <button
// //                         type="submit"
// //                         disabled={isLoading}
// //                         className="w-full px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-blue-400 font-medium transition-colors"
// //                     >
// //                         {isLoading ? 'Verifying...' : 'Login to Dashboard'}
// //                     </button>
// //                 </form>
// //             </div>
// //         </div>
// //     );
// // };

// // export default AdminLogin;

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import adminApi from "../../services/adminApi";
// import axios from "axios";
// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");

//     try {
//       // 1. DELETE the csrf-cookie request.
//       // 2. Simply perform the POST request directly to your login endpoint.
//       const response = await adminApi.post("/admin/login", {
//         email,
//         password,
//       });

//       // 3. Assuming your API returns { token: '...' }
//       const { token } = response.data;

//       // 4. Save the token to local storage
//       localStorage.setItem("admin_token", token);

//       console.log("Login successful");
//       navigate("/admin/dashboard");
//     } catch (err) {
//       console.error("Login failed", err);
//       // Displaying the error message from the server (e.g., 401 Unauthorized)
//       setError(
//         err.response?.data?.message ||
//           "Login failed. Please check your credentials.",
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-950 to-blue-900 flex items-center justify-center px-4">
//       <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
//         {/* Logo */}
//         <div className="text-center mb-8">
//           <img
//             src="http://192.168.0.146:8000/storage/images/logo.png"
//             alt="Sahara For Life Trust"
//             className="h-16 mx-auto mb-4"
//           />
//           <h1 className="text-2xl font-bold text-blue-950">Admin Panel</h1>
//           <p className="text-gray-500 text-sm mt-1">
//             Sahara For Life Trust CMS
//           </p>
//         </div>

//         {error && (
//           <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 text-sm">
//             ⚠️ {error}
//           </div>
//         )}

//         <form onSubmit={handleLogin} className="space-y-5">
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-1">
//               Email
//             </label>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="admin@saharaforlife.org"
//               required
//               className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-950 focus:ring-2 focus:ring-blue-950/10"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-1">
//               Password
//             </label>
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="••••••••"
//               required
//               className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-950 focus:ring-2 focus:ring-blue-950/10"
//             />
//           </div>
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-blue-950 text-white py-3 rounded-xl font-semibold hover:bg-blue-900 transition-colors disabled:opacity-50"
//           >
//             {loading ? "Logging in..." : "Login to Dashboard"}
//           </button>
//         </form>

//         <p className="text-center text-xs text-gray-400 mt-6">
//           Sahara For Life Trust © 2025 — Admin Access Only
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import adminApi from "../../services/adminApi";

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
      const response = await adminApi.post("/admin/login", {
        email,
        password,
      });

      const { token, user } = response.data;

      // Save token AND user to local storage
      localStorage.setItem("admin_token", token);
      localStorage.setItem("admin_user", JSON.stringify(user));

      console.log("Login successful", user);
      navigate("/admin/dashboard");
    } catch (err) {
      console.error("Login failed", err);
      setError(
        err.response?.data?.message ||
          "Login failed. Please check your credentials.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 to-blue-900 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        {/* Logo */}
        <div className="text-center mb-8">
          <img
            src="http://192.168.0.146:8000/storage/images/logo.png"
            alt="Sahara For Life Trust"
            className="h-16 mx-auto mb-4"
          />
          <h1 className="text-2xl font-bold text-blue-950">Admin Panel</h1>
          <p className="text-gray-500 text-sm mt-1">
            Sahara For Life Trust CMS
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 text-sm">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@saharaforlife.org"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-950 focus:ring-2 focus:ring-blue-950/10"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-950 focus:ring-2 focus:ring-blue-950/10"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-950 text-white py-3 rounded-xl font-semibold hover:bg-blue-900 transition-colors disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login to Dashboard"}
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-6">
          Sahara For Life Trust © 2025 — Admin Access Only
        </p>
      </div>
    </div>
  );
};

export default Login;
