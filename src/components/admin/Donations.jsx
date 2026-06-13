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

import React, { useState, useEffect } from "react";
import adminApi from "../../services/adminApi";
// import { useAuth } from "/src/context/AuthContext.js";
const Donations = () => {
  // const { user } = useAuth(); // Extract user to verify permissions
  // Replace useAuth with this:
  const token = localStorage.getItem("admin_token");
  // If you need the user object, and you saved it during login:
  const user = JSON.parse(localStorage.getItem("admin_user")); // Adjust key if needed
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  // Define permission structures
  const canUpdateStatus =
    user?.permissions?.includes("update_donations") ||
    user?.role === "superadmin";
  const canDeleteDonation =
    user?.permissions?.includes("delete_donations") ||
    user?.role === "superadmin";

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
    try {
      await adminApi.put(`/admin/donations/${id}`, { status });
      setDonations(donations.map((d) => (d.id === id ? { ...d, status } : d)));
    } catch (e) {
      alert("Failed to update status");
    }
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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Donations</h1>
          <p className="text-gray-500 text-sm">
            Total Raised:{" "}
            <span className="font-bold text-green-600">
              PKR {total.toLocaleString()}
            </span>
          </p>
        </div>
        <div className="flex gap-2">
          {["all", "pending", "completed", "failed"].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-colors ${
                filter === s
                  ? "bg-blue-950 text-white"
                  : "bg-white text-gray-600 border border-gray-200"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-400">Loading...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500">
                    Donor
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500">
                    Amount
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500">
                    Appeal
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500">
                    Status
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500">
                    Date
                  </th>
                  {canDeleteDonation && (
                    <th className="px-6 py-4 text-xs font-bold uppercase text-gray-500">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-sm">
                {filtered.map((d) => (
                  <tr key={d.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-gray-900">
                        {d.donor_name}
                      </p>
                      <p className="text-gray-400 text-xs">{d.donor_email}</p>
                      <p className="text-gray-400 text-xs">{d.donor_phone}</p>
                    </td>
                    <td className="px-6 py-4 font-bold text-green-600">
                      PKR {Number(d.amount).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {d.appeal?.title || "General"}
                    </td>
                    <td className="px-6 py-4">
                      {canUpdateStatus ? (
                        <select
                          value={d.status}
                          onChange={(e) => updateStatus(d.id, e.target.value)}
                          className={`text-xs px-3 py-1 rounded-full font-semibold border-0 cursor-pointer ${
                            d.status === "completed"
                              ? "bg-green-100 text-green-700"
                              : d.status === "pending"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-red-100 text-red-700"
                          }`}
                        >
                          <option value="pending">Pending</option>
                          <option value="completed">Completed</option>
                          <option value="failed">Failed</option>
                        </select>
                      ) : (
                        <span
                          className={`text-xs px-3 py-1 rounded-full font-semibold inline-block capitalize ${
                            d.status === "completed"
                              ? "bg-green-100 text-green-700"
                              : d.status === "pending"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-red-100 text-red-700"
                          }`}
                        >
                          {d.status}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-gray-400 text-xs">
                      {new Date(d.created_at).toLocaleDateString()}
                    </td>
                    {canDeleteDonation && (
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleDelete(d.id)}
                          className="text-red-500 hover:text-red-700 text-xs font-medium"
                        >
                          Delete
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Donations;
