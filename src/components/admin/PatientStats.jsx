// // import React, { useState, useEffect } from 'react';
// // import adminApi from '../../services/adminApi';

// // const PatientStats = () => {
// //     const [stats, setStats] = useState([]);
// //     const [loading, setLoading] = useState(true);
// //     const [form, setForm] = useState({ department: '', icon: '', total_patients: '', order: '' });
// //     const [editingId, setEditingId] = useState(null);
// //     const [submitting, setSubmitting] = useState(false);

// //     useEffect(() => {
// //         adminApi.get('/admin/patient-stats')
// //             .then(res => { setStats(res.data); setLoading(false); })
// //             .catch(() => setLoading(false));
// //     }, []);

// //     const handleSubmit = async (e) => {
// //         e.preventDefault();
// //         setSubmitting(true);
// //         try {
// //             if (editingId) {
// //                 const res = await adminApi.put(`/admin/patient-stats/${editingId}`, form);
// //                 setStats(stats.map(s => s.id === editingId ? res.data : s));
// //             } else {
// //                 const res = await adminApi.post('/admin/patient-stats', form);
// //                 setStats([...stats, res.data]);
// //             }
// //             setForm({ department: '', icon: '', total_patients: '', order: '' });
// //             setEditingId(null);
// //         } catch (e) {
// //             alert('Failed to save stat');
// //         }
// //         setSubmitting(false);
// //     };

// //     const handleEdit = (stat) => {
// //         setEditingId(stat.id);
// //         setForm({
// //             department: stat.department,
// //             icon: stat.icon,
// //             total_patients: stat.total_patients,
// //             order: stat.order,
// //         });
// //     };

// //     const handleDelete = async (id) => {
// //         if (!window.confirm('Delete this stat?')) return;
// //         try {
// //             await adminApi.delete(`/admin/patient-stats/${id}`);
// //             setStats(stats.filter(s => s.id !== id));
// //         } catch (e) {}
// //     };

// //     return (
// //         <div className="space-y-6">
// //             <h1 className="text-2xl font-bold text-gray-900">Patient Statistics</h1>

// //             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
// //                 {/* Form */}
// //                 <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
// //                     <h3 className="font-bold text-gray-900 mb-4">{editingId ? 'Edit Stat' : 'Add New Stat'}</h3>
// //                     <form onSubmit={handleSubmit} className="space-y-4">
// //                         {[
// //                             { label: 'Department Name', key: 'department' },
// //                             { label: 'Icon (emoji)', key: 'icon' },
// //                             { label: 'Total Patients', key: 'total_patients', type: 'number' },
// //                             { label: 'Display Order', key: 'order', type: 'number' },
// //                         ].map(f => (
// //                             <div key={f.key}>
// //                                 <label className="block text-sm font-semibold text-gray-700 mb-1">{f.label}</label>
// //                                 <input
// //                                     type={f.type || 'text'}
// //                                     value={form[f.key]}
// //                                     onChange={e => setForm({ ...form, [f.key]: e.target.value })}
// //                                     required
// //                                     className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-blue-950"
// //                                 />
// //                             </div>
// //                         ))}
// //                         <div className="flex gap-3">
// //                             {editingId && (
// //                                 <button
// //                                     type="button"
// //                                     onClick={() => { setEditingId(null); setForm({ department: '', icon: '', total_patients: '', order: '' }); }}
// //                                     className="flex-1 py-2 border border-gray-200 text-gray-600 rounded-xl text-sm"
// //                                 >
// //                                     Cancel
// //                                 </button>
// //                             )}
// //                             <button
// //                                 type="submit"
// //                                 disabled={submitting}
// //                                 className="flex-1 py-2 bg-blue-950 text-white rounded-xl text-sm font-semibold disabled:opacity-50"
// //                             >
// //                                 {submitting ? 'Saving...' : editingId ? 'Update' : 'Add Stat'}
// //                             </button>
// //                         </div>
// //                     </form>
// //                 </div>

// //                 {/* Stats List */}
// //                 <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
// //                     <div className="px-6 py-4 border-b border-gray-100">
// //                         <h3 className="font-bold text-gray-900">Current Stats</h3>
// //                     </div>
// //                     <div className="divide-y divide-gray-50">
// //                         {loading ? (
// //                             <p className="p-6 text-gray-400 text-sm">Loading...</p>
// //                         ) : stats.map(s => (
// //                             <div key={s.id} className="px-6 py-4 flex items-center justify-between">
// //                                 <div className="flex items-center gap-3">
// //                                     <span className="text-2xl">{s.icon}</span>
// //                                     <div>
// //                                         <p className="font-semibold text-gray-900 text-sm">{s.department}</p>
// //                                         <p className="text-gray-400 text-xs">{Number(s.total_patients).toLocaleString()} patients</p>
// //                                     </div>
// //                                 </div>
// //                                 <div className="flex gap-2">
// //                                     <button onClick={() => handleEdit(s)} className="text-blue-600 text-xs font-medium hover:text-blue-800">Edit</button>
// //                                     <button onClick={() => handleDelete(s.id)} className="text-red-500 text-xs font-medium hover:text-red-700">Delete</button>
// //                                 </div>
// //                             </div>
// //                         ))}
// //                     </div>
// //                 </div>
// //             </div>
// //         </div>
// //     );
// // };

// // export default PatientStats;

// import React, { useState, useEffect } from "react";
// import adminApi from "../../services/adminApi";

// const PatientStats = () => {
//   const [stats, setStats] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [form, setForm] = useState({
//     department: "",
//     icon: "",
//     total_patients: "",
//     order: "",
//   });
//   const [editingId, setEditingId] = useState(null);
//   const [submitting, setSubmitting] = useState(false);

//   // 🔒 Granular Permissions Engine
//   const loggedInUser = JSON.parse(localStorage.getItem("admin_user") || "{}");
//   const isSuperAdmin = loggedInUser.role === "super_admin";
//   const canManage =
//     isSuperAdmin || loggedInUser.permissions?.includes("manage_stats");

//   useEffect(() => {
//     fetchStats();
//   }, []);

//   const fetchStats = async () => {
//     try {
//       const res = await adminApi.get("/admin/patient-stats");
//       // Sort by order client-side for consistent UI
//       setStats(res.data.sort((a, b) => a.order - b.order));
//     } catch (e) {}
//     setLoading(false);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!canManage) return alert("Unauthorized modification attempt.");

//     setSubmitting(true);
//     try {
//       if (editingId) {
//         const res = await adminApi.put(
//           `/admin/patient-stats/${editingId}`,
//           form,
//         );
//         setStats(
//           stats
//             .map((s) => (s.id === editingId ? res.data : s))
//             .sort((a, b) => a.order - b.order),
//         );
//       } else {
//         const res = await adminApi.post("/admin/patient-stats", form);
//         setStats([...stats, res.data].sort((a, b) => a.order - b.order));
//       }
//       setForm({ department: "", icon: "", total_patients: "", order: "" });
//       setEditingId(null);
//     } catch (e) {
//       alert("Failed to save stat");
//     }
//     setSubmitting(false);
//   };

//   const handleEdit = (stat) => {
//     if (!canManage) return;
//     setEditingId(stat.id);
//     setForm({
//       department: stat.department,
//       icon: stat.icon,
//       total_patients: stat.total_patients,
//       order: stat.order,
//     });
//   };

//   const handleDelete = async (id) => {
//     if (!isSuperAdmin) return alert("Unauthorized.");
//     if (!window.confirm("Delete this stat permanently?")) return;
//     try {
//       await adminApi.delete(`/admin/patient-stats/${id}`);
//       setStats(stats.filter((s) => s.id !== id));
//     } catch (e) {}
//   };

//   return (
//     <div className="space-y-6">
//       <h1 className="text-2xl font-bold text-gray-900">Patient Statistics</h1>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Form - Conditionally Rendered by Permissions */}
//         {canManage && (
//           <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-fit">
//             <h3 className="font-bold text-gray-900 mb-4">
//               {editingId ? "Edit Stat" : "Add New Stat"}
//             </h3>
//             <form onSubmit={handleSubmit} className="space-y-4">
//               {[
//                 { label: "Department Name", key: "department" },
//                 { label: "Icon (emoji)", key: "icon" },
//                 {
//                   label: "Total Patients",
//                   key: "total_patients",
//                   type: "number",
//                 },
//                 { label: "Display Order", key: "order", type: "number" },
//               ].map((f) => (
//                 <div key={f.key}>
//                   <label className="block text-sm font-semibold text-gray-700 mb-1">
//                     {f.label}
//                   </label>
//                   <input
//                     type={f.type || "text"}
//                     value={form[f.key]}
//                     onChange={(e) =>
//                       setForm({ ...form, [f.key]: e.target.value })
//                     }
//                     required
//                     className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-blue-950"
//                   />
//                 </div>
//               ))}
//               <div className="flex gap-3">
//                 {editingId && (
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setEditingId(null);
//                       setForm({
//                         department: "",
//                         icon: "",
//                         total_patients: "",
//                         order: "",
//                       });
//                     }}
//                     className="flex-1 py-2 border border-gray-200 text-gray-600 rounded-xl text-sm"
//                   >
//                     Cancel
//                   </button>
//                 )}
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="flex-1 py-2 bg-blue-950 text-white rounded-xl text-sm font-semibold disabled:opacity-50"
//                 >
//                   {submitting ? "Saving..." : editingId ? "Update" : "Add Stat"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         )}

//         <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
//           <div className="px-6 py-4 border-b border-gray-100">
//             <h3 className="font-bold text-gray-900">Current Statistics</h3>
//           </div>
//           <div className="divide-y divide-gray-50">
//             {loading ? (
//               <p className="p-6 text-gray-400 text-sm">Loading...</p>
//             ) : (
//               stats.map((s) => (
//                 <div
//                   key={s.id}
//                   className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
//                 >
//                   <div className="flex items-center gap-4">
//                     <span className="text-xl bg-gray-100 p-2 rounded-lg">
//                       {s.icon}
//                     </span>
//                     <div>
//                       <p className="font-semibold text-gray-900 text-sm">
//                         {s.department}
//                       </p>
//                       <p className="text-blue-600 text-xs font-medium">
//                         {Number(s.total_patients).toLocaleString()} Patients
//                       </p>
//                     </div>
//                   </div>
//                   <div className="flex items-center gap-4">
//                     <span className="text-[10px] font-bold text-gray-400 uppercase">
//                       Order: {s.order}
//                     </span>
//                     {canManage && (
//                       <button
//                         onClick={() => handleEdit(s)}
//                         className="text-gray-400 hover:text-blue-600 text-xs"
//                       >
//                         Edit
//                       </button>
//                     )}
//                     {isSuperAdmin && (
//                       <button
//                         onClick={() => handleDelete(s.id)}
//                         className="text-gray-400 hover:text-red-600 text-xs"
//                       >
//                         Delete
//                       </button>
//                     )}
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PatientStats;

import React, { useState, useEffect } from "react";
import adminApi from "../../services/adminApi";

const PatientStats = () => {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    department: "",
    icon: "",
    total_patients: "",
    order: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loggedInUser = JSON.parse(localStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = loggedInUser.role === "super_admin";

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await adminApi.get("/admin/patient-stats");
      setStats(res.data.sort((a, b) => a.order - b.order));
    } catch (e) {}
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingId) {
        const res = await adminApi.put(
          `/admin/patient-stats/${editingId}`,
          form,
        );
        setStats(
          stats
            .map((s) => (s.id === editingId ? res.data : s))
            .sort((a, b) => a.order - b.order),
        );
      } else {
        const res = await adminApi.post("/admin/patient-stats", form);
        setStats([...stats, res.data].sort((a, b) => a.order - b.order));
      }
      setForm({ department: "", icon: "", total_patients: "", order: "" });
      setEditingId(null);
    } catch (e) {
      alert("Failed to save stat");
    }
    setSubmitting(false);
  };

  const handleEdit = (stat) => {
    setEditingId(stat.id);
    setForm({
      department: stat.department,
      icon: stat.icon,
      total_patients: stat.total_patients,
      order: stat.order,
    });
  };

  const handleDelete = async (id) => {
    if (!isSuperAdmin)
      return alert("Unauthorized: Only Super Admin can delete.");
    if (!window.confirm("Delete this stat permanently?")) return;
    try {
      await adminApi.delete(`/admin/patient-stats/${id}`);
      setStats(stats.filter((s) => s.id !== id));
    } catch (e) {}
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Patient Statistics</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form - Always visible for all admins */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-fit">
          <h3 className="font-bold text-gray-900 mb-4">
            {editingId ? "Edit Stat" : "Add New Stat"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { label: "Department Name", key: "department" },
              { label: "Icon (emoji)", key: "icon" },
              {
                label: "Total Patients",
                key: "total_patients",
                type: "number",
              },
              { label: "Display Order", key: "order", type: "number" },
            ].map((f) => (
              <div key={f.key}>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  {f.label}
                </label>
                <input
                  type={f.type || "text"}
                  value={form[f.key]}
                  onChange={(e) =>
                    setForm({ ...form, [f.key]: e.target.value })
                  }
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-blue-950"
                />
              </div>
            ))}
            <div className="flex gap-3">
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm({
                      department: "",
                      icon: "",
                      total_patients: "",
                      order: "",
                    });
                  }}
                  className="flex-1 py-2 border border-gray-200 text-gray-600 rounded-xl text-sm"
                >
                  Cancel
                </button>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 py-2 bg-blue-950 text-white rounded-xl text-sm font-semibold disabled:opacity-50"
              >
                {submitting ? "Saving..." : editingId ? "Update" : "Add Stat"}
              </button>
            </div>
          </form>
        </div>

        {/* Stats List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="font-bold text-gray-900">Current Statistics</h3>
          </div>
          <div className="divide-y divide-gray-50">
            {loading ? (
              <p className="p-6 text-gray-400 text-sm">Loading...</p>
            ) : stats.length === 0 ? (
              <p className="p-6 text-gray-400 text-sm">No stats available.</p>
            ) : (
              stats.map((s) => (
                <div
                  key={s.id}
                  className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xl bg-gray-100 p-2 rounded-lg">
                      {s.icon}
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">
                        {s.department}
                      </p>
                      <p className="text-blue-600 text-xs font-medium">
                        {Number(s.total_patients).toLocaleString()} Patients
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">
                      Order: {s.order}
                    </span>
                    <button
                      onClick={() => handleEdit(s)}
                      className="text-gray-400 hover:text-blue-600 text-xs font-medium"
                    >
                      Edit
                    </button>
                    {isSuperAdmin && (
                      <button
                        onClick={() => handleDelete(s.id)}
                        className="text-gray-400 hover:text-red-600 text-xs font-medium"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientStats;
