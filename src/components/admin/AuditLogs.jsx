// import React, { useState, useEffect } from 'react';
// import adminApi from '../../services/adminApi';

// const AuditLogs = () => {
//     const [logs, setLogs] = useState([]);
//     const [filteredLogs, setFilteredLogs] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [searchTerm, setSearchTerm] = useState('');
//     const [filterAction, setFilterAction] = useState('all');

//     const fetchLogs = () => {
//         setLoading(true);
//         adminApi.get('/admin/logs')
//             .then(res => {
//                 setLogs(res.data);
//                 setFilteredLogs(res.data);
//                 setLoading(false);
//             })
//             .catch(err => {
//                 console.error("Error fetching logs:", err);
//                 setLoading(false);
//             });
//     };

//     useEffect(() => {
//         fetchLogs();
//     }, []);

//     useEffect(() => {
//         let result = logs;

//         if (filterAction !== 'all') {
//             result = result.filter(log => log.action === filterAction);
//         }

//         if (searchTerm.trim() !== '') {
//             const term = searchTerm.toLowerCase();
//             result = result.filter(log =>
//                 (log.user?.name || '').toLowerCase().includes(term) ||
//                 (log.description || '').toLowerCase().includes(term) ||
//                 (log.module || '').toLowerCase().includes(term)
//             );
//         }

//         setFilteredLogs(result);
//     }, [searchTerm, filterAction, logs]);

//     const getActionBadge = (action) => {
//         switch (action) {
//             case 'create':
//                 return 'bg-emerald-50 text-emerald-700 border-emerald-200/60';
//             case 'update':
//                 return 'bg-amber-50 text-amber-700 border-amber-200/60';
//             case 'delete':
//                 return 'bg-rose-50 text-rose-700 border-rose-200/60';
//             default:
//                 return 'bg-slate-50 text-slate-700 border-slate-200/60';
//         }
//     };

//     return (
//         <div className="p-6 max-w-7xl mx-auto space-y-6">
//             {/* Header section */}
//             <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-5">
//                 <div className="flex items-center gap-3">
//                     <div className="p-3 bg-slate-900 text-white rounded-xl shadow-sm">
//                         {/* Inline Shield SVG */}
//                         <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                             <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
//                         </svg>
//                     </div>
//                     <div>
//                         <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Security & Audit Logs</h1>
//                         <p className="text-sm text-slate-500 mt-0.5">An un-alterable, permanent timeline of actions performed across the CMS.</p>
//                     </div>
//                 </div>
//                 <button
//                     onClick={fetchLogs}
//                     className="flex items-center justify-center gap-2 self-start md:self-auto px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg shadow-sm hover:bg-slate-50 transition"
//                 >
//                     {/* Inline Refresh SVG with conditional spin */}
//                     <svg className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                         <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.253 8H18" />
//                     </svg>
//                     Refresh Feed
//                 </button>
//             </div>

//             {/* Filter toolbar */}
//             <div className="flex flex-col sm:flex-row gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200/60">
//                 <div className="relative flex-1">
//                     {/* Inline Search SVG */}
//                     <svg className="absolute left-3 top-3 h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                         <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                     </svg>
//                     <input
//                         type="text"
//                         placeholder="Search logs by admin name, description, module..."
//                         value={searchTerm}
//                         onChange={(e) => setSearchTerm(e.target.value)}
//                         className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 transition"
//                     />
//                 </div>
//                 <div className="w-full sm:w-48">
//                     <select
//                         value={filterAction}
//                         onChange={(e) => setFilterAction(e.target.value)}
//                         className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 transition capitalize"
//                     >
//                         <option value="all">All Operations</option>
//                         <option value="create">Create Records</option>
//                         <option value="update">Update Changes</option>
//                         <option value="delete">Delete Records</option>
//                     </select>
//                 </div>
//             </div>

//             {/* Data Table */}
//             <div className="bg-white rounded-xl shadow-sm border border-slate-200/80 overflow-hidden">
//                 <div className="overflow-x-auto">
//                     <table className="w-full text-left border-collapse">
//                         <thead>
//                             <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
//                                 <th className="py-3.5 px-4 w-48">Timestamp</th>
//                                 <th className="py-3.5 px-4 w-44">Administrator</th>
//                                 <th className="py-3.5 px-4 w-28">Action</th>
//                                 <th className="py-3.5 px-4 w-32">Module</th>
//                                 <th className="py-3.5 px-4">Event Description</th>
//                                 <th className="py-3.5 px-4 w-36 text-right">IP Address</th>
//                             </tr>
//                         </thead>
//                         <tbody className="divide-y divide-slate-100 text-sm">
//                             {loading ? (
//                                 <tr>
//                                     <td colSpan="6" className="py-12 text-center text-slate-400 font-medium">
//                                         <svg className="w-5 h-5 animate-spin mx-auto mb-2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                                             <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.253 8H18" />
//                                         </svg>
//                                         Streaming audit log records...
//                                     </td>
//                                 </tr>
//                             ) : filteredLogs.length === 0 ? (
//                                 <tr>
//                                     <td colSpan="6" className="py-12 text-center text-slate-400">
//                                         {/* Inline Terminal SVG */}
//                                         <svg className="w-6 h-6 mx-auto mb-2 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                                             <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 002-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                                         </svg>
//                                         No matching system log entries found.
//                                     </td>
//                                 </tr>
//                             ) : (
//                                 filteredLogs.map((log) => (
//                                     <tr key={log.id} className="hover:bg-slate-50/60 transition-colors">
//                                         <td className="py-3.5 px-4 text-xs font-mono text-slate-500 whitespace-nowrap">
//                                             {new Date(log.created_at).toLocaleString(undefined, {
//                                                 dateStyle: 'medium',
//                                                 timeStyle: 'short'
//                                             })}
//                                         </td>
//                                         <td className="py-3.5 px-4 font-medium text-slate-900 whitespace-nowrap">
//                                             {log.user?.name || (
//                                                 <span className="text-slate-400 italic font-normal">System Context</span>
//                                             )}
//                                         </td>
//                                         <td className="py-3.5 px-4 whitespace-nowrap">
//                                             <span className={`px-2 py-0.5 rounded-md text-xs font-semibold tracking-wide border capitalize ${getActionBadge(log.action)}`}>
//                                                 {log.action}
//                                             </span>
//                                         </td>
//                                         <td className="py-3.5 px-4 font-medium text-xs tracking-wider text-slate-400 uppercase whitespace-nowrap">
//                                             {log.module}
//                                         </td>
//                                         <td className="py-3.5 px-4 text-slate-600 font-normal leading-relaxed break-words max-w-sm">
//                                             {log.description}
//                                         </td>
//                                         <td className="py-3.5 px-4 text-xs font-mono text-slate-400 text-right whitespace-nowrap">
//                                             {log.ip_address || '127.0.0.1'}
//                                         </td>
//                                     </tr>
//                                 ))
//                             )}
//                         </tbody>
//                     </table>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default AuditLogs;

import React, { useState, useEffect } from "react";
import adminApi from "../../services/adminApi";

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterAction, setFilterAction] = useState("all");

  // 🔒 Security: Check for view_logs permission
  const loggedInUser = JSON.parse(localStorage.getItem("admin_user") || "{}");
  const canViewLogs =
    loggedInUser.role === "super_admin" ||
    loggedInUser.permissions?.includes("view_logs");

  useEffect(() => {
    if (canViewLogs) {
      fetchLogs();
    } else {
      setLoading(false);
    }
  }, [canViewLogs]);

  const fetchLogs = () => {
    setLoading(true);
    adminApi
      .get("/admin/logs")
      .then((res) => {
        setLogs(res.data);
        setFilteredLogs(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    let result = logs;
    if (filterAction !== "all") {
      result = result.filter((log) => log.action === filterAction);
    }
    if (searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (log) =>
          (log.user?.name || "").toLowerCase().includes(term) ||
          (log.description || "").toLowerCase().includes(term) ||
          (log.module || "").toLowerCase().includes(term),
      );
    }
    setFilteredLogs(result);
  }, [searchTerm, filterAction, logs]);

  const getActionBadge = (action) => {
    const styles = {
      create: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
      update: "bg-amber-50 text-amber-700 border-amber-200/60",
      delete: "bg-rose-50 text-rose-700 border-rose-200/60",
    };
    return styles[action] || "bg-slate-50 text-slate-700 border-slate-200/60";
  };

  if (!canViewLogs) {
    return (
      <div className="p-12 text-center text-slate-500">
        Access Denied: You do not have permission to view audit logs.
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-slate-900 text-white rounded-xl shadow-sm">
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Security & Audit Logs
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Permanent immutable timeline of administrative actions.
            </p>
          </div>
        </div>
        <button
          onClick={fetchLogs}
          disabled={loading}
          className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg shadow-sm hover:bg-slate-50 transition"
        >
          <svg
            className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.253 8H18"
            />
          </svg>
          Refresh
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200/60">
        <input
          type="text"
          placeholder="Search logs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
        />
        <select
          value={filterAction}
          onChange={(e) => setFilterAction(e.target.value)}
          className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
        >
          <option value="all">All Operations</option>
          <option value="create">Create</option>
          <option value="update">Update</option>
          <option value="delete">Delete</option>
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
                <th className="py-3.5 px-4">Timestamp</th>
                <th className="py-3.5 px-4">Admin</th>
                <th className="py-3.5 px-4">Action</th>
                <th className="py-3.5 px-4">Module</th>
                <th className="py-3.5 px-4">Description</th>
                <th className="py-3.5 px-4 text-right">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400">
                    Loading records...
                  </td>
                </tr>
              ) : filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400">
                    No entries found.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/60">
                    <td className="py-3.5 px-4 font-mono text-xs text-slate-500">
                      {new Date(log.created_at).toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-900">
                      {log.user?.name || "System"}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-md text-xs font-semibold border capitalize ${getActionBadge(log.action)}`}
                      >
                        {log.action}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs font-bold text-slate-400 uppercase">
                      {log.module}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 max-w-xs">
                      {log.description}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-slate-400 text-right">
                      {log.ip_address}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AuditLogs;
