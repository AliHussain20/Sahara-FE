// import React, { useState, useEffect } from 'react';
// import adminApi from '../../services/adminApi';

// const Donations = () => {
//     const [donations, setDonations] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [filter, setFilter] = useState('all');

//     useEffect(() => {
//         adminApi.get('/admin/donations')
//             .then(res => { setDonations(res.data); setLoading(false); })
//             .catch(() => setLoading(false));
//     }, []);

//     const updateStatus = async (id, status) => {
//         try {
//             await adminApi.put(`/admin/donations/${id}`, { status });
//             setDonations(donations.map(d => d.id === id ? { ...d, status } : d));
//         } catch (e) {
//             alert('Failed to update status');
//         }
//     };

//     const handleDelete = async (id) => {
//         if (!window.confirm('Delete this donation record?')) return;
//         try {
//             await adminApi.delete(`/admin/donations/${id}`);
//             setDonations(donations.filter(d => d.id !== id));
//         } catch (e) {
//             alert('Failed to delete');
//         }
//     };

//     const filtered = filter === 'all' ? donations : donations.filter(d => d.status === filter);
//     const total = donations.reduce((sum, d) => sum + Number(d.amount), 0);

//     return (
//         <div className="space-y-6">
//             <div className="flex justify-between items-center">
//                 <div>
//                     <h1 className="text-2xl font-bold text-gray-900">Donations</h1>
//                     <p className="text-gray-500 text-sm">Total Raised: <span className="font-bold text-green-600">PKR {total.toLocaleString()}</span></p>
//                 </div>
//                 <div className="flex gap-2">
//                     {['all', 'pending', 'completed', 'failed'].map(s => (
//                         <button
//                             key={s}
//                             onClick={() => setFilter(s)}
//                             className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-colors ${
//                                 filter === s ? 'bg-blue-950 text-white' : 'bg-white text-gray-600 border border-gray-200'
//                             }`}
//                         >
//                             {s}
//                         </button>
//                     ))}
//                 </div>
//             </div>

//             <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
//                 {loading ? (
//                     <div className="p-12 text-center text-gray-400">Loading...</div>
//                 ) : (
//                     <div className="overflow-x-auto">
//                         <table className="w-full text-left">
//                             <thead className="bg-gray-50 border-b border-gray-100">
//                                 <tr>
//                                     <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500">Donor</th>
//                                     <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500">Amount</th>
//                                     <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500">Appeal</th>
//                                     <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500">Status</th>
//                                     <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500">Date</th>
//                                     <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500">Actions</th>
//                                 </tr>
//                             </thead>
//                             <tbody className="divide-y divide-gray-50 text-sm">
//                                 {filtered.map(d => (
//                                     <tr key={d.id} className="hover:bg-gray-50">
//                                         <td className="px-6 py-4">
//                                             <p className="font-semibold text-gray-900">{d.donor_name}</p>
//                                             <p className="text-gray-400 text-xs">{d.donor_email}</p>
//                                             <p className="text-gray-400 text-xs">{d.donor_phone}</p>
//                                         </td>
//                                         <td className="px-6 py-4 font-bold text-green-600">
//                                             PKR {Number(d.amount).toLocaleString()}
//                                         </td>
//                                         <td className="px-6 py-4 text-gray-600">
//                                             {d.appeal?.title || 'General'}
//                                         </td>
//                                         <td className="px-6 py-4">
//                                             <select
//                                                 value={d.status}
//                                                 onChange={e => updateStatus(d.id, e.target.value)}
//                                                 className={`text-xs px-3 py-1 rounded-full font-semibold border-0 cursor-pointer ${
//                                                     d.status === 'completed' ? 'bg-green-100 text-green-700' :
//                                                     d.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
//                                                     'bg-red-100 text-red-700'
//                                                 }`}
//                                             >
//                                                 <option value="pending">Pending</option>
//                                                 <option value="completed">Completed</option>
//                                                 <option value="failed">Failed</option>
//                                             </select>
//                                         </td>
//                                         <td className="px-6 py-4 text-gray-400 text-xs">
//                                             {new Date(d.created_at).toLocaleDateString()}
//                                         </td>
//                                         <td className="px-6 py-4">
//                                             <button
//                                                 onClick={() => handleDelete(d.id)}
//                                                 className="text-red-500 hover:text-red-700 text-xs font-medium"
//                                             >
//                                                 Delete
//                                             </button>
//                                         </td>
//                                     </tr>
//                                 ))}
//                             </tbody>
//                         </table>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default Donations;

// import React, { useState, useEffect } from "react";
// import adminApi from "../../services/adminApi";
// // import { useAuth } from "/src/context/AuthContext.js";
// const Donations = () => {
//   // const { user } = useAuth(); // Extract user to verify permissions
//   // Replace useAuth with this:
//   const token = localStorage.getItem("admin_token");
//   // If you need the user object, and you saved it during login:
//   const user = JSON.parse(localStorage.getItem("admin_user")); // Adjust key if needed
//   const [donations, setDonations] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [filter, setFilter] = useState("all");

//   // Define permission structures
//   const canUpdateStatus =
//     user?.permissions?.includes("update_donations") ||
//     user?.role === "superadmin";
//   const canDeleteDonation =
//     user?.permissions?.includes("delete_donations") ||
//     user?.role === "superadmin";

//   useEffect(() => {
//     adminApi
//       .get("/admin/donations")
//       .then((res) => {
//         setDonations(res.data);
//         setLoading(false);
//       })
//       .catch(() => setLoading(false));
//   }, []);

//   const updateStatus = async (id, status) => {
//     if (!canUpdateStatus) {
//       alert("You do not have permission to update transaction status.");
//       return;
//     }
//     try {
//       await adminApi.put(`/admin/donations/${id}`, { status });
//       setDonations(donations.map((d) => (d.id === id ? { ...d, status } : d)));
//     } catch (e) {
//       alert("Failed to update status");
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!canDeleteDonation) {
//       alert("You do not have permission to delete donation records.");
//       return;
//     }
//     if (!window.confirm("Delete this donation record?")) return;
//     try {
//       await adminApi.delete(`/admin/donations/${id}`);
//       setDonations(donations.filter((d) => d.id !== id));
//     } catch (e) {
//       alert("Failed to delete");
//     }
//   };

//   const filtered =
//     filter === "all" ? donations : donations.filter((d) => d.status === filter);
//   const total = donations.reduce((sum, d) => sum + Number(d.amount), 0);

//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Donations</h1>
//           <p className="text-gray-500 text-sm">
//             Total Raised:{" "}
//             <span className="font-bold text-green-600">
//               PKR {total.toLocaleString()}
//             </span>
//           </p>
//         </div>
//         <div className="flex gap-2">
//           {["all", "pending", "completed", "failed"].map((s) => (
//             <button
//               key={s}
//               onClick={() => setFilter(s)}
//               className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-colors ${
//                 filter === s
//                   ? "bg-blue-950 text-white"
//                   : "bg-white text-gray-600 border border-gray-200"
//               }`}
//             >
//               {s}
//             </button>
//           ))}
//         </div>
//       </div>

//       <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
//         {loading ? (
//           <div className="p-12 text-center text-gray-400">Loading...</div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full text-left">
//               <thead className="bg-gray-50 border-b border-gray-100">
//                 <tr>
//                   <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500">
//                     Donor
//                   </th>
//                   <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500">
//                     Amount
//                   </th>
//                   <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500">
//                     Appeal
//                   </th>
//                   <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500">
//                     Status
//                   </th>
//                   <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500">
//                     Date
//                   </th>
//                   {canDeleteDonation && (
//                     <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500">
//                       Actions
//                     </th>
//                   )}
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-50 text-sm">
//                 {filtered.map((d) => (
//                   <tr key={d.id} className="hover:bg-gray-50">
//                     <td className="px-6 py-4">
//                       <p className="font-semibold text-gray-900">
//                         {d.donor_name}
//                       </p>
//                       <p className="text-gray-400 text-xs">{d.donor_email}</p>
//                       <p className="text-gray-400 text-xs">{d.donor_phone}</p>
//                     </td>
//                     <td className="px-6 py-4 font-bold text-green-600">
//                       PKR {Number(d.amount).toLocaleString()}
//                     </td>
//                     <td className="px-6 py-4 text-gray-600">
//                       {d.appeal?.title || "General"}
//                     </td>
//                     <td className="px-6 py-4">
//                       {canUpdateStatus ? (
//                         <select
//                           value={d.status}
//                           onChange={(e) => updateStatus(d.id, e.target.value)}
//                           className={`text-xs px-3 py-1 rounded-full font-semibold border-0 cursor-pointer ${
//                             d.status === "completed"
//                               ? "bg-green-100 text-green-700"
//                               : d.status === "pending"
//                                 ? "bg-yellow-100 text-yellow-700"
//                                 : "bg-red-100 text-red-700"
//                           }`}
//                         >
//                           <option value="pending">Pending</option>
//                           <option value="completed">Completed</option>
//                           <option value="failed">Failed</option>
//                         </select>
//                       ) : (
//                         <span
//                           className={`text-xs px-3 py-1 rounded-full font-semibold inline-block capitalize ${
//                             d.status === "completed"
//                               ? "bg-green-100 text-green-700"
//                               : d.status === "pending"
//                                 ? "bg-yellow-100 text-yellow-700"
//                                 : "bg-red-100 text-red-700"
//                           }`}
//                         >
//                           {d.status}
//                         </span>
//                       )}
//                     </td>
//                     <td className="px-6 py-4 text-gray-400 text-xs">
//                       {new Date(d.created_at).toLocaleDateString()}
//                     </td>
//                     {canDeleteDonation && (
//                       <td className="px-6 py-4">
//                         <button
//                           onClick={() => handleDelete(d.id)}
//                           className="text-red-500 hover:text-red-700 text-xs font-medium"
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     )}
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Donations;

import React, { useState, useEffect } from "react";
import adminApi from "../../services/adminApi";

const Donations = () => {
  const user = JSON.parse(localStorage.getItem("admin_user") || "{}");
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [updatingId, setUpdatingId] = useState(null);

  const canUpdateStatus =
    user?.role === "super_admin" ||
    user?.permissions?.includes("update_donations");
  const canDeleteDonation =
    user?.role === "super_admin" ||
    user?.permissions?.includes("delete_donations");

  useEffect(() => {
    adminApi
      .get("/admin/donations")
      .then((res) => {
        setDonations(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    if (!canUpdateStatus) {
      alert("You do not have permission to update transaction status.");
      return;
    }
    setUpdatingId(id);
    try {
      await adminApi.put(`/admin/donations/${id}`, { status });
      setDonations(donations.map((d) => (d.id === id ? { ...d, status } : d)));
    } catch (e) {
      alert("Failed to update status");
    }
    setUpdatingId(null);
  };

  const handleDelete = async (id) => {
    if (!canDeleteDonation) {
      alert("You do not have permission to delete donation records.");
      return;
    }
    if (!window.confirm("Delete this donation record?")) return;
    try {
      await adminApi.delete(`/admin/donations/${id}`);
      setDonations(donations.filter((d) => d.id !== id));
    } catch (e) {
      alert("Failed to delete");
    }
  };

  const filtered =
    filter === "all" ? donations : donations.filter((d) => d.status === filter);
  const total = donations.reduce((sum, d) => sum + Number(d.amount), 0);
  const completedTotal = donations
    .filter((d) => d.status === "completed")
    .reduce((sum, d) => sum + Number(d.amount), 0);
  const pendingTotal = donations
    .filter((d) => d.status === "pending")
    .reduce((sum, d) => sum + Number(d.amount), 0);

  const statusConfig = {
    completed: {
      icon: "✅",
      bg: "bg-emerald-50",
      text: "text-emerald-700",
      border: "border-emerald-200",
      hover: "hover:bg-emerald-100",
      dot: "bg-emerald-500",
      label: "Completed",
    },
    pending: {
      icon: "⏳",
      bg: "bg-amber-50",
      text: "text-amber-700",
      border: "border-amber-200",
      hover: "hover:bg-amber-100",
      dot: "bg-amber-500 animate-pulse",
      label: "Pending",
    },
    failed: {
      icon: "❌",
      bg: "bg-red-50",
      text: "text-red-700",
      border: "border-red-200",
      hover: "hover:bg-red-100",
      dot: "bg-red-500",
      label: "Failed",
    },
  };

  const cycleStatus = (currentStatus) => {
    const cycle = {
      pending: "completed",
      completed: "failed",
      failed: "pending",
    };
    return cycle[currentStatus] || "pending";
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Total Raised
            </p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">
              PKR {total.toLocaleString()}
            </h3>
          </div>
          <span className="p-3 rounded-xl bg-blue-50 text-blue-600 text-2xl">
            💰
          </span>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Completed
            </p>
            <h3 className="text-2xl font-bold text-emerald-600 mt-1">
              PKR {completedTotal.toLocaleString()}
            </h3>
          </div>
          <span className="p-3 rounded-xl bg-emerald-50 text-emerald-600 text-2xl">
            ✅
          </span>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Pending
            </p>
            <h3 className="text-2xl font-bold text-amber-600 mt-1">
              PKR {pendingTotal.toLocaleString()}
            </h3>
          </div>
          <span className="p-3 rounded-xl bg-amber-50 text-amber-600 text-2xl">
            ⏳
          </span>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Total Donors
            </p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">
              {donations.length}
            </h3>
          </div>
          <span className="p-3 rounded-xl bg-purple-50 text-purple-600 text-2xl">
            👥
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap justify-between items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-xl font-bold text-gray-900">
          Donations Management
        </h1>
        <div className="flex gap-2 flex-wrap">
          {[
            { key: "all", label: "📋 All", count: donations.length },
            {
              key: "pending",
              label: "⏳ Pending",
              count: donations.filter((d) => d.status === "pending").length,
            },
            {
              key: "completed",
              label: "✅ Completed",
              count: donations.filter((d) => d.status === "completed").length,
            },
            {
              key: "failed",
              label: "❌ Failed",
              count: donations.filter((d) => d.status === "failed").length,
            },
          ].map((s) => (
            <button
              key={s.key}
              onClick={() => setFilter(s.key)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                filter === s.key
                  ? "bg-blue-950 text-white shadow-md shadow-blue-950/20 scale-105"
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {s.label}
              <span
                className={`px-2 py-0.5 rounded-full text-xs ${
                  filter === s.key
                    ? "bg-white/20 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {s.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-16 text-center">
            <div className="animate-spin w-8 h-8 border-4 border-blue-950 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-gray-400 font-medium">Loading donations...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-16 text-center">
            <span className="text-5xl mb-4 block">📭</span>
            <p className="text-gray-400 font-medium">
              No donations found for this filter
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/80 border-b border-gray-100">
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">
                    Donor
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">
                    Amount
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">
                    Appeal
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">
                    Status
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">
                    Date
                  </th>
                  {canDeleteDonation && (
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500 text-center">
                      Action
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((d) => {
                  const config = statusConfig[d.status] || statusConfig.pending;
                  return (
                    <tr
                      key={d.id}
                      className="hover:bg-gray-50/50 transition-colors duration-150"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-blue-600 font-bold text-sm flex-shrink-0">
                            {d.donor_name?.charAt(0)?.toUpperCase() || "?"}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">
                              {d.donor_name}
                            </p>
                            <p className="text-gray-400 text-xs">
                              {d.donor_email}
                            </p>
                            {d.donor_phone && (
                              <p className="text-gray-400 text-xs">
                                {d.donor_phone}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-emerald-600 text-sm">
                          PKR {Number(d.amount).toLocaleString()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-gray-700 text-sm font-medium">
                          {d.appeal?.title || "General Donation"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {canUpdateStatus ? (
                          <button
                            onClick={() =>
                              updateStatus(d.id, cycleStatus(d.status))
                            }
                            disabled={updatingId === d.id}
                            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border transition-all duration-200 ${config.bg} ${config.text} ${config.border} ${config.hover} hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-wait cursor-pointer`}
                            title={`Click to mark as ${cycleStatus(d.status)}`}
                          >
                            {updatingId === d.id ? (
                              <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
                            ) : (
                              <span
                                className={`w-2 h-2 rounded-full ${config.dot}`}
                              ></span>
                            )}
                            {config.icon} {config.label}
                          </button>
                        ) : (
                          <span
                            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border ${config.bg} ${config.text} ${config.border}`}
                          >
                            <span
                              className={`w-2 h-2 rounded-full ${config.dot}`}
                            ></span>
                            {config.icon} {config.label}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-gray-500 text-xs">
                          <p className="font-medium">
                            {new Date(d.created_at).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              },
                            )}
                          </p>
                          <p className="text-gray-400">
                            {new Date(d.created_at).toLocaleTimeString(
                              "en-US",
                              { hour: "2-digit", minute: "2-digit" },
                            )}
                          </p>
                        </div>
                      </td>
                      {canDeleteDonation && (
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => handleDelete(d.id)}
                            className="p-2 rounded-xl text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200 hover:scale-110"
                            title="Delete donation"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-4 w-4"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Donations;
