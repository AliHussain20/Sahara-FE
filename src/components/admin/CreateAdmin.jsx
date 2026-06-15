// import React, { useState } from 'react';
// import adminApi from '../../services/adminApi'; // Adjust this path to match your axios instance

// const CreateAdmin = () => {
//     const [formData, setFormData] = useState({
//         name: '',
//         email: '',
//         password: '',
//         permissions: [] // Holds checked permissions like ['create', 'update']
//     });
//     const [loading, setLoading] = useState(false);
//     const [alert, setAlert] = useState({ type: '', message: '' });

//     // Checklist options matching your backend operations
//     const permissionOptions = [
//         { id: 'create', label: 'Create New Campaigns & Content' },
//         { id: 'update', label: 'Edit & Update Existing Data' },
//         { id: 'hide', label: 'Hide / Toggle Visibility of Items' }
//     ];

//     // Handle adding/removing string items from the permissions array
//     const handleCheckboxChange = (id) => {
//         setFormData(prev => {
//             const current = [...prev.permissions];
//             const index = current.indexOf(id);
//             if (index > -1) {
//                 current.splice(index, 1); // Unchecked: remove
//             } else {
//                 current.push(id); // Checked: add
//             }
//             return { ...prev, permissions: current };
//         });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setAlert({ type: '', message: '' });

//         try {
//             // Hits your newly created Laravel endpoint: /api/admin/manage-users
//             await adminApi.post('/admin/manage-users', formData);

//             setAlert({ type: 'success', message: 'Sub-Admin account generated successfully!' });
//             setFormData({ name: '', email: '', password: '', permissions: [] }); // Reset form
//         } catch (err) {
//             const errorMsg = err.response?.data?.message || 'Failed to generate account.';
//             setAlert({ type: 'error', message: errorMsg });
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="p-6 max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 mt-6">
//             <div className="mb-6 border-b border-slate-100 pb-4">
//                 <h1 className="text-xl font-bold text-slate-900">Account Provisioning</h1>
//                 <p className="text-sm text-slate-500">Create system nodes and assign granular privileges to junior administrators.</p>
//             </div>

//             {alert.message && (
//                 <div className={`p-4 mb-4 rounded-lg text-sm font-medium border ${
//                     alert.type === 'success' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-rose-50 text-rose-800 border-rose-200'
//                 }`}>
//                     {alert.message}
//                 </div>
//             )}

//             <form onSubmit={handleSubmit} className="space-y-4">
//                 <div>
//                     <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">Full Name</label>
//                     <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
//                         className="w-full mt-1.5 p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-slate-900 focus:outline-none" placeholder="e.g., Sarah Jenkins" />
//                 </div>

//                 <div>
//                     <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">Email Address</label>
//                     <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
//                         className="w-full mt-1.5 p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-slate-900 focus:outline-none" placeholder="sarah@sahara.org" />
//                 </div>

//                 <div>
//                     <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">System Access Password</label>
//                     <input type="password" required value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})}
//                         className="w-full mt-1.5 p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-slate-900 focus:outline-none" placeholder="••••••••" />
//                 </div>

//                 {/* Privileges Matrix Checkboxes */}
//                 <div className="pt-4 border-t border-slate-100">
//                     <label className="block text-xs font-bold uppercase tracking-widest text-slate-800 mb-3">Allowed Privileges</label>
//                     <div className="space-y-2">
//                         {permissionOptions.map((option) => (
//                             <label key={option.id} className="flex items-center gap-3 p-3 border border-slate-100 rounded-lg bg-slate-50/50 hover:bg-slate-50 transition cursor-pointer text-sm font-medium text-slate-700">
//                                 <input
//                                     type="checkbox"
//                                     className="rounded border-slate-300 text-red-600 focus:ring-red-500 w-4 h-4"
//                                     checked={formData.permissions.includes(option.id)}
//                                     onChange={() => handleCheckboxChange(option.id)}
//                                 />
//                                 {option.label}
//                             </label>
//                         ))}
//                     </div>
//                 </div>

//                 <button type="submit" disabled={loading} className="w-full mt-2 py-2.5 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition text-sm disabled:opacity-50">
//                     {loading ? 'Registering Account...' : 'Generate Node Account'}
//                 </button>
//             </form>
//         </div>
//     );
// };

// export default CreateAdmin;

import React, { useState, useEffect } from "react";
import adminApi from "../../services/adminApi";

const CreateAdmin = () => {
  const [admins, setAdmins] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    permissions: [],
  });
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });
  const [deletingId, setDeletingId] = useState(null);

  const permissionOptions = [
    { id: "create", label: "Create New Campaigns & Content" },
    { id: "update", label: "Edit & Update Existing Data" },
    { id: "hide", label: "Hide / Toggle Visibility of Items" },
  ];

  const fetchAdmins = async () => {
    try {
      const res = await adminApi.get("/admin/manage-users");
      setAdmins(res.data);
    } catch (err) {
      console.error("Failed to fetch admins", err);
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  const handleCheckboxChange = (id) => {
    setFormData((prev) => {
      const current = [...prev.permissions];
      const index = current.indexOf(id);
      if (index > -1) {
        current.splice(index, 1);
      } else {
        current.push(id);
      }
      return { ...prev, permissions: current };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert({ type: "", message: "" });

    try {
      await adminApi.post("/admin/manage-users", formData);
      setAlert({
        type: "success",
        message: "Sub-Admin account generated successfully!",
      });
      setFormData({ name: "", email: "", password: "", permissions: [] });
      fetchAdmins(); // refresh list
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || "Failed to generate account.";
      setAlert({ type: "error", message: errorMsg });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (
      !window.confirm(
        `Permanently delete admin "${name}"? This cannot be undone.`,
      )
    )
      return;
    setDeletingId(id);
    try {
      await adminApi.delete(`/admin/manage-users/${id}`);
      setAlert({ type: "success", message: `Admin "${name}" deleted.` });
      fetchAdmins(); // refresh list
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Delete failed.",
      });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      {/* Create Form */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200">
        <div className="p-6 border-b border-slate-100">
          <h1 className="text-xl font-bold text-slate-900">
            Account Provisioning
          </h1>
          <p className="text-sm text-slate-500">
            Create system nodes and assign granular privileges to junior
            administrators.
          </p>
        </div>

        {alert.message && (
          <div
            className={`mx-6 mt-4 p-4 rounded-lg text-sm font-medium border ${
              alert.type === "success"
                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                : "bg-rose-50 text-rose-800 border-rose-200"
            }`}
          >
            {alert.message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
              Full Name
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full mt-1.5 p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-slate-900 focus:outline-none"
              placeholder="e.g., Sarah Jenkins"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
              Email Address
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full mt-1.5 p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-slate-900 focus:outline-none"
              placeholder="sarah@sahara.org"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
              System Access Password
            </label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              className="w-full mt-1.5 p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-slate-900 focus:outline-none"
              placeholder="••••••••"
            />
          </div>
          <div className="pt-4 border-t border-slate-100">
            <label className="block text-xs font-bold uppercase tracking-widest text-slate-800 mb-3">
              Allowed Privileges
            </label>
            <div className="space-y-2">
              {permissionOptions.map((option) => (
                <label
                  key={option.id}
                  className="flex items-center gap-3 p-3 border border-slate-100 rounded-lg bg-slate-50/50 hover:bg-slate-50 transition cursor-pointer text-sm font-medium text-slate-700"
                >
                  <input
                    type="checkbox"
                    className="rounded border-slate-300 text-red-600 focus:ring-red-500 w-4 h-4"
                    checked={formData.permissions.includes(option.id)}
                    onChange={() => handleCheckboxChange(option.id)}
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-2.5 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition text-sm disabled:opacity-50"
          >
            {loading ? "Registering Account..." : "Generate Node Account"}
          </button>
        </form>
      </div>

      {/* Existing Admins List */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">
            System Administrators
          </h2>
          <p className="text-sm text-slate-500">
            Manage existing admin accounts.
          </p>
        </div>
        <div className="divide-y divide-slate-100">
          {admins.length === 0 ? (
            <div className="p-6 text-center text-slate-400 text-sm">
              No administrators found.
            </div>
          ) : (
            admins.map((admin) => (
              <div
                key={admin.id}
                className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <div>
                  <p className="font-semibold text-slate-900 text-sm">
                    {admin.name}{" "}
                    {admin.role === "super_admin" && (
                      <span className="ml-2 px-2 py-0.5 text-xs font-bold bg-amber-100 text-amber-800 rounded-full">
                        Super Admin
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-slate-400">{admin.email}</p>
                  <div className="flex gap-1 mt-1">
                    {admin.permissions?.length > 0 ? (
                      admin.permissions.map((p) => (
                        <span
                          key={p}
                          className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded-full"
                        >
                          {p}
                        </span>
                      ))
                    ) : (
                      <span className="text-[10px] text-slate-400 italic">
                        No special permissions
                      </span>
                    )}
                  </div>
                </div>
                {admin.role !== "super_admin" && (
                  <button
                    onClick={() => handleDelete(admin.id, admin.name)}
                    disabled={deletingId === admin.id}
                    className="px-3 py-1.5 text-xs font-semibold bg-red-50 text-red-600 rounded-lg hover:bg-red-100 disabled:opacity-50 transition-colors"
                  >
                    {deletingId === admin.id ? "Deleting..." : "Delete"}
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateAdmin;
