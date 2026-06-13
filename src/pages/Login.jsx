// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import adminApi from "../../services/adminApi";
// import axios from "axios";

// const handleLogin = async (e) => {
//   e.preventDefault();
//   setLoading(true);
//   setError("");

//   try {
//     // 1. Direct login request (NO csrf-cookie handshake!)
//     const response = await adminApi.post("/admin/login", {
//       email,
//       password,
//     });

//     // 2. Save the token and user to LocalStorage
//     localStorage.setItem("admin_token", response.data.token);
//     localStorage.setItem("admin_user", JSON.stringify(response.data.user));

//     console.log("Login successful");
//     navigate("/admin/dashboard");
//   } catch (err) {
//     console.error("Login failed", err);
//     // Fallback message if server doesn't return a specific error
//     setError(
//       err.response?.data?.message || "Invalid credentials or server error",
//     );
//   } finally {
//     setLoading(false);
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-950 to-blue-900 flex items-center justify-center px-4">
//       <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
//         <div className="text-center mb-8">
//           <img
//             src="http://192.168.0.146:8000/storage/images/logo.png" // Fixed IP here
//             alt="Sahara For Life Trust"
//             className="h-16 mx-auto mb-4"
//           />
//           <h1 className="text-2xl font-bold text-blue-950">Admin Panel</h1>
//         </div>

//         {error && (
//           <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 text-sm">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleLogin} className="space-y-5">
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="admin@saharaforlife.org"
//             required
//             className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm"
//           />
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="••••••••"
//             required
//             className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm"
//           />
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-blue-950 text-white py-3 rounded-xl font-semibold hover:bg-blue-900 transition-colors disabled:opacity-50"
//           >
//             {loading ? "Logging in..." : "Login to Dashboard"}
//           </button>
//         </form>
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
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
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

      localStorage.setItem("admin_token", response.data.token);
      localStorage.setItem("admin_user", JSON.stringify(response.data.user));

      navigate("/admin/dashboard");
    } catch (err) {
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
            src="http://192.168.0.146:8000/storage/images/logo.png"
            alt="Logo"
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
