// // import React, { useState, useEffect } from "react";
// // import adminApi from "../../services/adminApi";

// // const AdminAppeals = () => {
// //   const [appeals, setAppeals] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   // Modal & Form Management States
// //   const [isModalOpen, setIsModalOpen] = useState(false);
// //   const [editingId, setEditingId] = useState(null);

// //   // Aligned Database Fields
// //   const [title, setTitle] = useState("");
// //   const [description, setDescription] = useState("");
// //   const [goalAmount, setGoalAmount] = useState("");
// //   const [status, setStatus] = useState("active"); // 'active' or 'hidden'
// //   const [isFeatured, setIsFeatured] = useState(false);
// //   const [imageFile, setImageFile] = useState(null);
// //   const [isSubmitting, setIsSubmitting] = useState(false);

// //   // CMS Search & Filter States
// //   const [searchTerm, setSearchTerm] = useState("");
// //   const [statusFilter, setStatusFilter] = useState("all"); // 'all', 'active', 'hidden'

// //   // 🔒 Granular UI Permissions Controller Engine
// //   const loggedInUser = JSON.parse(localStorage.getItem("admin_user") || "{}");
// //   const isSuperAdmin = loggedInUser.role === "super_admin";
// //   const canCreate =
// //     isSuperAdmin || loggedInUser.permissions?.includes("create");
// //   const canUpdate =
// //     isSuperAdmin || loggedInUser.permissions?.includes("update");
// //   const canHide = isSuperAdmin || loggedInUser.permissions?.includes("hide");

// //   useEffect(() => {
// //     fetchAppeals();
// //   }, []);

// //   const fetchAppeals = async () => {
// //     try {
// //       setLoading(true);
// //       const response = await adminApi.get("/admin/appeals");
// //       const normalizedData = (response.data || []).map((item) => ({
// //         ...item,
// //         status: item.status || "active",
// //         is_featured: item.is_featured || false,
// //       }));
// //       setAppeals(normalizedData);
// //       setError("");
// //     } catch (err) {
// //       setError(
// //         "Could not sync with the database. Check your API token or local server connection.",
// //       );
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // CMS Feature: Fast Visibility Status Toggle
// //   const handleToggleStatus = async (appeal) => {
// //     if (!canHide) return; // UI Safety Lock
// //     const updatedStatus = appeal.status === "active" ? "hidden" : "active";
// //     try {
// //       setAppeals(
// //         appeals.map((item) =>
// //           item.id === appeal.id ? { ...item, status: updatedStatus } : item,
// //         ),
// //       );
// //       await adminApi.post(`/admin/appeals/${appeal.id}/toggle-status`, {
// //         status: updatedStatus,
// //       });
// //     } catch (err) {
// //       setAppeals(appeals.map((item) => (item.id === appeal.id ? item : item)));
// //       alert("Failed to update layout visibility setting.");
// //     }
// //   };

// //   // CMS Feature: Fast Feature Promotion Toggle
// //   const handleToggleFeatured = async (appeal) => {
// //     if (!canUpdate) return; // UI Safety Lock
// //     const updatedFeatured = !appeal.is_featured;
// //     try {
// //       setAppeals(
// //         appeals.map((item) =>
// //           item.id === appeal.id
// //             ? { ...item, is_featured: updatedFeatured }
// //             : item,
// //         ),
// //       );
// //       await adminApi.post(`/admin/appeals/${appeal.id}/toggle-featured`, {
// //         is_featured: updatedFeatured,
// //       });
// //     } catch (err) {
// //       setAppeals(appeals.map((item) => (item.id === appeal.id ? item : item)));
// //       alert("Failed to update spotlight status.");
// //     }
// //   };

// //   const openEditModal = (appeal) => {
// //     if (!canUpdate) return;
// //     setEditingId(appeal.id);
// //     setTitle(appeal.title);
// //     setDescription(appeal.description);
// //     setGoalAmount(appeal.goal_amount);
// //     setStatus(appeal.status || "active");
// //     setIsFeatured(appeal.is_featured || false);
// //     setImageFile(null);
// //     setIsModalOpen(true);
// //   };

// //   const closeModal = () => {
// //     setIsModalOpen(false);
// //     setEditingId(null);
// //     setTitle("");
// //     setDescription("");
// //     setGoalAmount("");
// //     setStatus("active");
// //     setIsFeatured(false);
// //     setImageFile(null);
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setIsSubmitting(true);

// //     const formData = new FormData();
// //     formData.append("title", title);
// //     formData.append("description", description);
// //     formData.append("goal_amount", goalAmount);
// //     formData.append("status", status);
// //     formData.append("is_featured", isFeatured ? "1" : "0");
// //     if (imageFile) {
// //       formData.append("image", imageFile);
// //     }

// //     try {
// //       if (editingId) {
// //         const response = await adminApi.post(
// //           `/admin/appeals/${editingId}`,
// //           formData,
// //           {
// //             headers: { "Content-Type": "multipart/form-data" },
// //           },
// //         );
// //         setAppeals(
// //           appeals.map((item) =>
// //             item.id === editingId
// //               ? { ...response.data, status, is_featured: isFeatured }
// //               : item,
// //           ),
// //         );
// //       } else {
// //         const response = await adminApi.post("/admin/appeals", formData, {
// //           headers: { "Content-Type": "multipart/form-data" },
// //         });
// //         setAppeals([
// //           { ...response.data, status, is_featured: isFeatured },
// //           ...appeals,
// //         ]);
// //       }
// //       closeModal();
// //     } catch (err) {
// //       alert(
// //         err.response?.data?.message ||
// //           "Something went wrong saving this campaign.",
// //       );
// //     } finally {
// //       setIsSubmitting(false);
// //     }
// //   };

// //   const handleDelete = async (id) => {
// //     if (!isSuperAdmin) return; // UI Safety Lock
// //     if (
// //       window.confirm(
// //         '⚠️ Permanent Deletion Warning!\nAre you sure you want to drop this record from historical records? We recommend using "Hide" instead.',
// //       )
// //     ) {
// //       try {
// //         await adminApi.delete(`/admin/appeals/${id}`);
// //         setAppeals(appeals.filter((appeal) => appeal.id !== id));
// //       } catch (err) {
// //         alert("Failed to drop record.");
// //       }
// //     }
// //   };

// //   // Derived Client-Side Computations for Metrics
// //   const totalCampaigns = appeals.length;
// //   const activeCount = appeals.filter((a) => a.status === "active").length;
// //   const totalGoalBudget = appeals.reduce(
// //     (sum, item) => sum + Number(item.goal_amount || 0),
// //     0,
// //   );

// //   // Live Filtering Engine
// //   const filteredAppeals = appeals.filter((appeal) => {
// //     const matchesSearch =
// //       appeal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
// //       appeal.description.toLowerCase().includes(searchTerm.toLowerCase());
// //     const matchesStatus =
// //       statusFilter === "all" || appeal.status === statusFilter;
// //     return matchesSearch && matchesStatus;
// //   });

// //   return (
// //     <div className="space-y-6">
// //       {/* Dynamic Summary Cards Layout */}
// //       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// //         <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
// //           <div>
// //             <p className="text-xs font-semibold text-gray-400 uppercase">
// //               Total Campaigns
// //             </p>
// //             <h4 className="text-2xl font-bold text-gray-800 mt-1">
// //               {totalCampaigns}
// //             </h4>
// //           </div>
// //           <span className="p-3 rounded-lg bg-blue-50 text-blue-600 text-lg">
// //             📊
// //           </span>
// //         </div>
// //         <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
// //           <div>
// //             <p className="text-xs font-semibold text-gray-400 uppercase">
// //               Live Public Apps
// //             </p>
// //             <h4 className="text-2xl font-bold text-emerald-600 mt-1">
// //               {activeCount}{" "}
// //               <span className="text-xs text-gray-400 font-normal">visible</span>
// //             </h4>
// //           </div>
// //           <span className="p-3 rounded-lg bg-emerald-50 text-emerald-600 text-lg">
// //             👁️
// //           </span>
// //         </div>
// //         <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
// //           <div>
// //             <p className="text-xs font-semibold text-gray-400 uppercase">
// //               Total Target Funding
// //             </p>
// //             <h4 className="text-2xl font-bold text-gray-800 mt-1">
// //               Rs. {totalGoalBudget.toLocaleString()}
// //             </h4>
// //           </div>
// //           <span className="p-3 rounded-lg bg-amber-50 text-amber-600 text-lg">
// //             💰
// //           </span>
// //         </div>
// //       </div>

// //       {/* Context Header */}
// //       <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
// //         <div className="flex-1 max-w-md relative">
// //           <input
// //             type="text"
// //             placeholder="Search campaigns..."
// //             value={searchTerm}
// //             onChange={(e) => setSearchTerm(e.target.value)}
// //             className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
// //           />
// //           <span className="absolute left-3 top-2.5 text-gray-400 text-sm">
// //             🔍
// //           </span>
// //         </div>

// //         <div className="flex items-center space-x-3">
// //           <select
// //             value={statusFilter}
// //             onChange={(e) => setStatusFilter(e.target.value)}
// //             className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-700"
// //           >
// //             <option value="all">📁 Filter: All Records</option>
// //             <option value="active">🟢 Filter: Active Only</option>
// //             <option value="hidden">🔴 Filter: Hidden Only</option>
// //           </select>

// //           {/* 🔒 UI Guard: Hide addition platform gateway if missing credentials */}
// //           {canCreate && (
// //             <button
// //               onClick={() => setIsModalOpen(true)}
// //               className="px-4 py-2 bg-blue-600 text-white rounded-md font-medium text-sm hover:bg-blue-700 shadow transition-colors whitespace-nowrap"
// //             >
// //               + Create New Appeal
// //             </button>
// //           )}
// //         </div>
// //       </div>

// //       {error && (
// //         <div className="p-4 text-sm text-red-800 bg-red-50 rounded-md border border-red-200">
// //           ⚠️ {error}
// //         </div>
// //       )}

// //       {/* Main Operational Table */}
// //       <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
// //         {loading ? (
// //           <div className="p-12 text-center text-gray-500 font-medium">
// //             Syncing live dataset panels...
// //           </div>
// //         ) : filteredAppeals.length === 0 ? (
// //           <div className="p-12 text-center text-gray-500">
// //             No appeals query matched your dashboard filter setup.
// //           </div>
// //         ) : (
// //           <div className="overflow-x-auto">
// //             <table className="w-full text-left border-collapse">
// //               <thead>
// //                 <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold uppercase tracking-wider text-gray-600">
// //                   <th className="px-6 py-4">Image Reference</th>
// //                   <th className="px-6 py-4">Campaign Title</th>
// //                   <th className="px-6 py-4">Goal Target</th>
// //                   <th className="px-6 py-4">Public Status</th>
// //                   <th className="px-6 py-4">Spotlight</th>
// //                   <th className="px-6 py-4 text-right">Actions</th>
// //                 </tr>
// //               </thead>
// //               <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
// //                 {filteredAppeals.map((appeal) => (
// //                   <tr
// //                     key={appeal.id}
// //                     className={`hover:bg-gray-50/70 transition-colors ${appeal.status === "hidden" ? "bg-gray-50/40 text-gray-400" : ""}`}
// //                   >
// //                     <td className="px-6 py-4">
// //                       {appeal.image ? (
// //                         <img
// //                           src={`http://localhost:8000/storage/images/${appeal.image}`}
// //                           alt="campaign thumbnail"
// //                           className={`w-12 h-12 object-cover rounded-md border border-gray-100 shadow-sm ${appeal.status === "hidden" ? "opacity-50 grayscale" : ""}`}
// //                         />
// //                       ) : (
// //                         <div className="w-12 h-12 bg-gray-100 flex items-center justify-center text-xs text-gray-400 rounded-md">
// //                           No Pic
// //                         </div>
// //                       )}
// //                     </td>
// //                     <td className="px-6 py-4 font-medium text-gray-900">
// //                       <div>
// //                         <p
// //                           className={
// //                             appeal.status === "hidden"
// //                               ? "text-gray-400 line-through"
// //                               : "text-gray-800"
// //                           }
// //                         >
// //                           {appeal.title}
// //                         </p>
// //                         <p className="text-xs text-gray-400 max-w-xs truncate mt-0.5">
// //                           {appeal.description}
// //                         </p>
// //                       </div>
// //                     </td>
// //                     <td className="px-6 py-4 font-mono text-emerald-600 font-semibold">
// //                       Rs. {Number(appeal.goal_amount).toLocaleString()}
// //                     </td>
// //                     <td className="px-6 py-4">
// //                       {/* 🟢 Render button if authorized, fallback to a clean plain badge if not */}
// //                       {canHide ? (
// //                         <button
// //                           onClick={() => handleToggleStatus(appeal)}
// //                           className={`px-2.5 py-1 text-xs font-semibold rounded-full border transition-all ${
// //                             appeal.status === "active"
// //                               ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
// //                               : "bg-gray-100 text-gray-600 border-gray-300 hover:bg-gray-200"
// //                           }`}
// //                           title="Click to toggle visibility switch"
// //                         >
// //                           {appeal.status === "active"
// //                             ? "🟢 Active / Visible"
// //                             : "🙈 Hidden / Archived"}
// //                         </button>
// //                       ) : (
// //                         <span
// //                           className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${
// //                             appeal.status === "active"
// //                               ? "bg-emerald-50 text-emerald-700 border-emerald-200"
// //                               : "bg-gray-100 text-gray-600 border-gray-300"
// //                           }`}
// //                         >
// //                           {appeal.status === "active"
// //                             ? "🟢 Active"
// //                             : "🙈 Hidden"}
// //                         </span>
// //                       )}
// //                     </td>
// //                     <td className="px-6 py-4">
// //                       {/* 🟢 Render button if authorized, fallback to a raw status marker if not */}
// //                       {canUpdate ? (
// //                         <button
// //                           onClick={() => handleToggleFeatured(appeal)}
// //                           className="text-xl focus:outline-none transition-transform active:scale-95"
// //                           title={
// //                             appeal.is_featured
// //                               ? "Featured on Home Page Hero"
// //                               : "Standard Listing"
// //                           }
// //                         >
// //                           {appeal.is_featured ? "⭐" : "⚫"}
// //                         </button>
// //                       ) : (
// //                         <span
// //                           className="text-xl select-none"
// //                           title={
// //                             appeal.is_featured
// //                               ? "Featured Campaign"
// //                               : "Standard Campaign"
// //                           }
// //                         >
// //                           {appeal.is_featured ? "⭐" : "⚫"}
// //                         </span>
// //                       )}
// //                     </td>
// //                     <td className="px-6 py-4 text-right space-x-3 whitespace-nowrap">
// //                       {/* 🔒 UI Guards checking context rights */}
// //                       {canUpdate && (
// //                         <button
// //                           onClick={() => openEditModal(appeal)}
// //                           className="text-blue-600 hover:text-blue-900 font-medium transition-colors"
// //                         >
// //                           Edit
// //                         </button>
// //                       )}
// //                       {isSuperAdmin && (
// //                         <button
// //                           onClick={() => handleDelete(appeal.id)}
// //                           className="text-red-400 hover:text-red-700 font-medium transition-colors"
// //                         >
// //                           Delete
// //                         </button>
// //                       )}
// //                       {!canUpdate && !isSuperAdmin && (
// //                         <span className="text-xs text-gray-400 italic font-normal">
// //                           View Only
// //                         </span>
// //                       )}
// //                     </td>
// //                   </tr>
// //                 ))}
// //               </tbody>
// //             </table>
// //           </div>
// //         )}
// //       </div>

// //       {/* DYNAMIC FORM MODAL */}
// //       {isModalOpen && (
// //         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
// //           <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 mx-4 max-h-[90vh] overflow-y-auto">
// //             <div className="flex justify-between items-center mb-4">
// //               <h3 className="text-xl font-bold text-gray-900">
// //                 {editingId ? "Modify Appeal Record" : "Create New Campaign"}
// //               </h3>
// //               <button
// //                 onClick={closeModal}
// //                 className="text-gray-400 hover:text-gray-600 text-xl font-bold"
// //               >
// //                 &times;
// //               </button>
// //             </div>

// //             <form onSubmit={handleSubmit} className="space-y-4">
// //               <div>
// //                 <label className="block text-sm font-semibold text-gray-700 mb-1">
// //                   Campaign Title
// //                 </label>
// //                 <input
// //                   type="text"
// //                   value={title}
// //                   onChange={(e) => setTitle(e.target.value)}
// //                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
// //                   required
// //                 />
// //               </div>

// //               <div className="grid grid-cols-2 gap-3">
// //                 <div>
// //                   <label className="block text-sm font-semibold text-gray-700 mb-1">
// //                     Target (PKR)
// //                   </label>
// //                   <input
// //                     type="number"
// //                     value={goalAmount}
// //                     onChange={(e) => setGoalAmount(e.target.value)}
// //                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
// //                     min="1"
// //                     required
// //                   />
// //                 </div>
// //                 <div>
// //                   <label className="block text-sm font-semibold text-gray-700 mb-1">
// //                     Default Visibility
// //                   </label>
// //                   <select
// //                     value={status}
// //                     onChange={(e) => setStatus(e.target.value)}
// //                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
// //                   >
// //                     <option value="active">Active</option>
// //                     <option value="hidden">Hidden</option>
// //                   </select>
// //                 </div>
// //               </div>

// //               <div className="flex items-center py-1">
// //                 <input
// //                   type="checkbox"
// //                   id="isFeaturedCheck"
// //                   checked={isFeatured}
// //                   onChange={(e) => setIsFeatured(e.target.checked)}
// //                   className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
// //                 />
// //                 <label
// //                   htmlFor="isFeaturedCheck"
// //                   className="ml-2 text-sm font-medium text-gray-700 select-none"
// //                 >
// //                   Promote as Featured Homepage Campaign ⭐
// //                 </label>
// //               </div>

// //               <div>
// //                 <label className="block text-sm font-semibold text-gray-700 mb-1">
// //                   Detailed Description
// //                 </label>
// //                 <textarea
// //                   value={description}
// //                   onChange={(e) => setDescription(e.target.value)}
// //                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
// //                   required
// //                 />
// //               </div>

// //               <div>
// //                 <label className="block text-sm font-semibold text-gray-700 mb-1">
// //                   Banner Image Attachment
// //                 </label>
// //                 <input
// //                   type="file"
// //                   onChange={(e) => setImageFile(e.target.files[0])}
// //                   className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
// //                   accept="image/*"
// //                 />
// //                 {editingId && (
// //                   <p className="text-xs text-amber-600 mt-1">
// //                     Leave file blank to preserve active image entry.
// //                   </p>
// //                 )}
// //               </div>

// //               <div className="flex justify-end space-x-3 pt-4 border-t">
// //                 <button
// //                   type="button"
// //                   onClick={closeModal}
// //                   className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50"
// //                 >
// //                   Cancel
// //                 </button>
// //                 <button
// //                   type="submit"
// //                   disabled={isSubmitting}
// //                   className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:bg-blue-400 shadow-sm"
// //                 >
// //                   {isSubmitting ? "Processing Storage..." : "Commit Data"}
// //                 </button>
// //               </div>
// //             </form>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default AdminAppeals;

// import React, { useState, useEffect } from "react";
// import adminApi from "../../services/adminApi";

// const AdminAppeals = () => {
//   const [appeals, setAppeals] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // Modal & Form Management States
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingId, setEditingId] = useState(null);

//   // Aligned Database Fields
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [goalAmount, setGoalAmount] = useState("");
//   const [status, setStatus] = useState("active"); // 'active' or 'hidden'
//   const [isFeatured, setIsFeatured] = useState(false);
//   const [imageFile, setImageFile] = useState(null);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   // CMS Search & Filter States
//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all"); // 'all', 'active', 'hidden'

//   // 🔒 Granular UI Permissions Controller Engine
//   const loggedInUser = JSON.parse(localStorage.getItem("admin_user") || "{}");
//   const isSuperAdmin = loggedInUser.role === "super_admin";
//   const canCreate =
//     isSuperAdmin || loggedInUser.permissions?.includes("create");
//   const canUpdate =
//     isSuperAdmin || loggedInUser.permissions?.includes("update");
//   const canHide = isSuperAdmin || loggedInUser.permissions?.includes("hide");

//   useEffect(() => {
//     fetchAppeals();
//   }, []);

//   const fetchAppeals = async () => {
//     try {
//       setLoading(true);
//       const response = await adminApi.get("/admin/appeals");
//       const normalizedData = (response.data || []).map((item) => ({
//         ...item,
//         status: item.status || "active",
//         is_featured: item.is_featured || false,
//       }));
//       setAppeals(normalizedData);
//       setError("");
//     } catch (err) {
//       setError(
//         "Could not sync with the database. Check your API token or local server connection.",
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   // CMS Feature: Fast Visibility Status Toggle
//   const handleToggleStatus = async (appeal) => {
//     if (!canHide) {
//       alert("Unauthorized: You do not have permissions to toggle visibility.");
//       return;
//     }
//     const updatedStatus = appeal.status === "active" ? "hidden" : "active";
//     try {
//       setAppeals(
//         appeals.map((item) =>
//           item.id === appeal.id ? { ...item, status: updatedStatus } : item,
//         ),
//       );
//       await adminApi.post(`/admin/appeals/${appeal.id}/toggle-status`, {
//         status: updatedStatus,
//       });
//     } catch (err) {
//       setAppeals(appeals.map((item) => (item.id === appeal.id ? item : item)));
//       alert("Failed to update layout visibility setting.");
//     }
//   };

//   // CMS Feature: Fast Feature Promotion Toggle
//   const handleToggleFeatured = async (appeal) => {
//     if (!canUpdate) {
//       alert(
//         "Unauthorized: You do not have permissions to spotlight campaigns.",
//       );
//       return;
//     }
//     const updatedFeatured = !appeal.is_featured;
//     try {
//       setAppeals(
//         appeals.map((item) =>
//           item.id === appeal.id
//             ? { ...item, is_featured: updatedFeatured }
//             : item,
//         ),
//       );
//       await adminApi.post(`/admin/appeals/${appeal.id}/toggle-featured`, {
//         is_featured: updatedFeatured,
//       });
//     } catch (err) {
//       setAppeals(appeals.map((item) => (item.id === appeal.id ? item : item)));
//       alert("Failed to update spotlight status.");
//     }
//   };

//   const openEditModal = (appeal) => {
//     if (!canUpdate) return;
//     setEditingId(appeal.id);
//     setTitle(appeal.title);
//     setDescription(appeal.description);
//     setGoalAmount(appeal.goal_amount);
//     setStatus(appeal.status || "active");
//     setIsFeatured(appeal.is_featured || false);
//     setImageFile(null);
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setEditingId(null);
//     setTitle("");
//     setDescription("");
//     setGoalAmount("");
//     setStatus("active");
//     setIsFeatured(false);
//     setImageFile(null);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // Enforcement Guard Check
//     if ((editingId && !canUpdate) || (!editingId && !canCreate)) {
//       alert("Unauthorized database state modification requested.");
//       return;
//     }

//     setIsSubmitting(true);

//     const formData = new FormData();
//     formData.append("title", title);
//     formData.append("description", description);
//     formData.append("goal_amount", goalAmount);
//     formData.append("status", status);
//     formData.append("is_featured", isFeatured ? "1" : "0");
//     if (imageFile) {
//       formData.append("image", imageFile);
//     }

//     try {
//       if (editingId) {
//         const response = await adminApi.post(
//           `/admin/appeals/${editingId}`,
//           formData,
//           {
//             headers: { "Content-Type": "multipart/form-data" },
//           },
//         );
//         setAppeals(
//           appeals.map((item) =>
//             item.id === editingId
//               ? { ...response.data, status, is_featured: isFeatured }
//               : item,
//           ),
//         );
//       } else {
//         const response = await adminApi.post("/admin/appeals", formData, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//         setAppeals([
//           { ...response.data, status, is_featured: isFeatured },
//           ...appeals,
//         ]);
//       }
//       closeModal();
//     } catch (err) {
//       alert(
//         err.response?.data?.message ||
//           "Something went wrong saving this campaign.",
//       );
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!isSuperAdmin) {
//       alert("Unauthorized operational bypass blocked.");
//       return;
//     }
//     if (
//       window.confirm(
//         '⚠️ Permanent Deletion Warning!\nAre you sure you want to drop this record from historical records? We recommend using "Hide" instead.',
//       )
//     ) {
//       try {
//         await adminApi.delete(`/admin/appeals/${id}`);
//         setAppeals(appeals.filter((appeal) => appeal.id !== id));
//       } catch (err) {
//         alert("Failed to drop record.");
//       }
//     }
//   };

//   // Derived Client-Side Computations for Metrics
//   const totalCampaigns = appeals.length;
//   const activeCount = appeals.filter((a) => a.status === "active").length;
//   const totalGoalBudget = appeals.reduce(
//     (sum, item) => sum + Number(item.goal_amount || 0),
//     0,
//   );

//   // Live Filtering Engine
//   const filteredAppeals = appeals.filter((appeal) => {
//     const matchesSearch =
//       appeal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       appeal.description.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesStatus =
//       statusFilter === "all" || appeal.status === statusFilter;
//     return matchesSearch && matchesStatus;
//   });

//   return (
//     <div className="space-y-6">
//       {/* Dynamic Summary Cards Layout */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
//           <div>
//             <p className="text-xs font-semibold text-gray-400 uppercase">
//               Total Campaigns
//             </p>
//             <h4 className="text-2xl font-bold text-gray-800 mt-1">
//               {totalCampaigns}
//             </h4>
//           </div>
//           <span className="p-3 rounded-lg bg-blue-50 text-blue-600 text-lg">
//             📊
//           </span>
//         </div>
//         <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
//           <div>
//             <p className="text-xs font-semibold text-gray-400 uppercase">
//               Live Public Apps
//             </p>
//             <h4 className="text-2xl font-bold text-emerald-600 mt-1">
//               {activeCount}{" "}
//               <span className="text-xs text-gray-400 font-normal">visible</span>
//             </h4>
//           </div>
//           <span className="p-3 rounded-lg bg-emerald-50 text-emerald-600 text-lg">
//             👁️
//           </span>
//         </div>
//         <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
//           <div>
//             <p className="text-xs font-semibold text-gray-400 uppercase">
//               Total Target Funding
//             </p>
//             <h4 className="text-2xl font-bold text-gray-800 mt-1">
//               Rs. {totalGoalBudget.toLocaleString()}
//             </h4>
//           </div>
//           <span className="p-3 rounded-lg bg-amber-50 text-amber-600 text-lg">
//             💰
//           </span>
//         </div>
//       </div>

//       {/* Context Header */}
//       <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
//         <div className="flex-1 max-w-md relative">
//           <input
//             type="text"
//             placeholder="Search campaigns..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//           <span className="absolute left-3 top-2.5 text-gray-400 text-sm">
//             🔍
//           </span>
//         </div>

//         <div className="flex items-center space-x-3">
//           <select
//             value={statusFilter}
//             onChange={(e) => setStatusFilter(e.target.value)}
//             className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-700"
//           >
//             <option value="all">📁 Filter: All Records</option>
//             <option value="active">🟢 Filter: Active Only</option>
//             <option value="hidden">🔴 Filter: Hidden Only</option>
//           </select>

//           {canCreate && (
//             <button
//               onClick={() => setIsModalOpen(true)}
//               className="px-4 py-2 bg-blue-600 text-white rounded-md font-medium text-sm hover:bg-blue-700 shadow transition-colors whitespace-nowrap"
//             >
//               + Create New Appeal
//             </button>
//           )}
//         </div>
//       </div>

//       {error && (
//         <div className="p-4 text-sm text-red-800 bg-red-50 rounded-md border border-red-200">
//           ⚠️ {error}
//         </div>
//       )}

//       {/* Main Operational Table */}
//       <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
//         {loading ? (
//           <div className="p-12 text-center text-gray-500 font-medium">
//             Syncing live dataset panels...
//           </div>
//         ) : filteredAppeals.length === 0 ? (
//           <div className="p-12 text-center text-gray-500">
//             No appeals query matched your dashboard filter setup.
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full text-left border-collapse">
//               <thead>
//                 <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold uppercase tracking-wider text-gray-600">
//                   <th className="px-6 py-4">Image Reference</th>
//                   <th className="px-6 py-4">Campaign Title</th>
//                   <th className="px-6 py-4">Goal Target</th>
//                   <th className="px-6 py-4">Public Status</th>
//                   <th className="px-6 py-4">Spotlight</th>
//                   {(canUpdate || isSuperAdmin) && (
//                     <th className="px-6 py-4 text-right">Actions</th>
//                   )}
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
//                 {filteredAppeals.map((appeal) => (
//                   <tr
//                     key={appeal.id}
//                     className={`hover:bg-gray-50/70 transition-colors ${appeal.status === "hidden" ? "bg-gray-50/40 text-gray-400" : ""}`}
//                   >
//                     <td className="px-6 py-4">
//                       {appeal.image ? (
//                         <img
//                           src={`http://localhost:8000/storage/images/${appeal.image}`}
//                           alt="campaign thumbnail"
//                           className={`w-12 h-12 object-cover rounded-md border border-gray-100 shadow-sm ${appeal.status === "hidden" ? "opacity-50 grayscale" : ""}`}
//                         />
//                       ) : (
//                         <div className="w-12 h-12 bg-gray-100 flex items-center justify-center text-xs text-gray-400 rounded-md">
//                           No Pic
//                         </div>
//                       )}
//                     </td>
//                     <td className="px-6 py-4 font-medium text-gray-900">
//                       <div>
//                         <p
//                           className={
//                             appeal.status === "hidden"
//                               ? "text-gray-400 line-through"
//                               : "text-gray-800"
//                           }
//                         >
//                           {appeal.title}
//                         </p>
//                         <p className="text-xs text-gray-400 max-w-xs truncate mt-0.5">
//                           {appeal.description}
//                         </p>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 font-mono text-emerald-600 font-semibold">
//                       Rs. {Number(appeal.goal_amount).toLocaleString()}
//                     </td>
//                     <td className="px-6 py-4">
//                       {canHide ? (
//                         <button
//                           onClick={() => handleToggleStatus(appeal)}
//                           className={`px-2.5 py-1 text-xs font-semibold rounded-full border transition-all ${
//                             appeal.status === "active"
//                               ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
//                               : "bg-gray-100 text-gray-600 border-gray-300 hover:bg-gray-200"
//                           }`}
//                           title="Click to toggle visibility switch"
//                         >
//                           {appeal.status === "active"
//                             ? "🟢 Active / Visible"
//                             : "🙈 Hidden / Archived"}
//                         </button>
//                       ) : (
//                         <span
//                           className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${
//                             appeal.status === "active"
//                               ? "bg-emerald-50 text-emerald-700 border-emerald-200"
//                               : "bg-gray-100 text-gray-600 border-gray-300"
//                           }`}
//                         >
//                           {appeal.status === "active"
//                             ? "🟢 Active"
//                             : "🙈 Hidden"}
//                         </span>
//                       )}
//                     </td>
//                     <td className="px-6 py-4">
//                       {canUpdate ? (
//                         <button
//                           onClick={() => handleToggleFeatured(appeal)}
//                           className="text-xl focus:outline-none transition-transform active:scale-95"
//                           title={
//                             appeal.is_featured
//                               ? "Featured on Home Page Hero"
//                               : "Standard Listing"
//                           }
//                         >
//                           {appeal.is_featured ? "⭐" : "⚫"}
//                         </button>
//                       ) : (
//                         <span
//                           className="text-xl select-none"
//                           title={
//                             appeal.is_featured
//                               ? "Featured Campaign"
//                               : "Standard Campaign"
//                           }
//                         >
//                           {appeal.is_featured ? "⭐" : "⚫"}
//                         </span>
//                       )}
//                     </td>
//                     <td className="px-6 py-4 text-right space-x-3 whitespace-nowrap">
//                       {canUpdate && (
//                         <button
//                           onClick={() => openEditModal(appeal)}
//                           className="text-blue-600 hover:text-blue-900 font-medium transition-colors"
//                         >
//                           Edit
//                         </button>
//                       )}
//                       {isSuperAdmin && (
//                         <button
//                           onClick={() => handleDelete(appeal.id)}
//                           className="text-red-400 hover:text-red-700 font-medium transition-colors"
//                         >
//                           Delete
//                         </button>
//                       )}
//                       {!canUpdate && !isSuperAdmin && (
//                         <span className="text-xs text-gray-400 italic font-normal">
//                           View Only
//                         </span>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       {/* DYNAMIC FORM MODAL */}
//       {isModalOpen && (canCreate || (editingId && canUpdate)) && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 mx-4 max-h-[90vh] overflow-y-auto">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="text-xl font-bold text-gray-900">
//                 {editingId ? "Modify Appeal Record" : "Create New Campaign"}
//               </h3>
//               <button
//                 onClick={closeModal}
//                 className="text-gray-400 hover:text-gray-600 text-xl font-bold"
//               >
//                 &times;
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-1">
//                   Campaign Title
//                 </label>
//                 <input
//                   type="text"
//                   value={title}
//                   onChange={(e) => setTitle(e.target.value)}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   required
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-1">
//                     Target (PKR)
//                   </label>
//                   <input
//                     type="number"
//                     value={goalAmount}
//                     onChange={(e) => setGoalAmount(e.target.value)}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     min="1"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-1">
//                     Default Visibility
//                   </label>
//                   <select
//                     value={status}
//                     onChange={(e) => setStatus(e.target.value)}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
//                   >
//                     <option value="active">Active</option>
//                     <option value="hidden">Hidden</option>
//                   </select>
//                 </div>
//               </div>

//               <div className="flex items-center py-1">
//                 <input
//                   type="checkbox"
//                   id="isFeaturedCheck"
//                   checked={isFeatured}
//                   onChange={(e) => setIsFeatured(e.target.checked)}
//                   className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                 />
//                 <label
//                   htmlFor="isFeaturedCheck"
//                   className="ml-2 text-sm font-medium text-gray-700 select-none"
//                 >
//                   Promote as Featured Homepage Campaign ⭐
//                 </label>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-1">
//                   Detailed Description
//                 </label>
//                 <textarea
//                   value={description}
//                   onChange={(e) => setDescription(e.target.value)}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
//                   required
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-1">
//                   Banner Image Attachment
//                 </label>
//                 <input
//                   type="file"
//                   onChange={(e) => setImageFile(e.target.files[0])}
//                   className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
//                   accept="image/*"
//                 />
//                 {editingId && (
//                   <p className="text-xs text-amber-600 mt-1">
//                     Leave file blank to preserve active image entry.
//                   </p>
//                 )}
//               </div>

//               <div className="flex justify-end space-x-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={closeModal}
//                   className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={isSubmitting}
//                   className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:bg-blue-400 shadow-sm"
//                 >
//                   {isSubmitting ? "Processing Storage..." : "Commit Data"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminAppeals;

import React, { useState, useEffect } from "react";
import adminApi from "../../services/adminApi";
import { STORAGE_URL } from "../../services/config";

const AdminAppeals = () => {
  const [appeals, setAppeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Modal & Form Management States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Aligned Database Fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [goalAmount, setGoalAmount] = useState("");
  const [status, setStatus] = useState("active");
  const [isFeatured, setIsFeatured] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // CMS Search & Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // 🔒 Permissions - Relaxed: All logged-in admins get full access
  const loggedInUser = JSON.parse(localStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = loggedInUser.role === "super_admin";
  // All logged-in users can create/update/hide. Only super_admin can delete.
  const canCreate = true; // Any admin can create
  const canUpdate = true; // Any admin can update
  const canHide = true; // Any admin can toggle visibility

  useEffect(() => {
    fetchAppeals();
  }, []);

  const fetchAppeals = async () => {
    try {
      setLoading(true);
      const response = await adminApi.get("/admin/appeals");
      const normalizedData = (response.data || []).map((item) => ({
        ...item,
        status: item.status || "active",
        is_featured: item.is_featured || false,
      }));
      setAppeals(normalizedData);
      setError("");
    } catch (err) {
      setError(
        "Could not sync with the database. Check your API token or local server connection.",
      );
    } finally {
      setLoading(false);
    }
  };

  // CMS Feature: Fast Visibility Status Toggle
  const handleToggleStatus = async (appeal) => {
    const updatedStatus = appeal.status === "active" ? "hidden" : "active";
    try {
      setAppeals(
        appeals.map((item) =>
          item.id === appeal.id ? { ...item, status: updatedStatus } : item,
        ),
      );
      await adminApi.post(`/admin/appeals/${appeal.id}/toggle-status`, {
        status: updatedStatus,
      });
    } catch (err) {
      setAppeals(appeals.map((item) => (item.id === appeal.id ? item : item)));
      alert("Failed to update layout visibility setting.");
    }
  };

  // CMS Feature: Fast Feature Promotion Toggle
  const handleToggleFeatured = async (appeal) => {
    const updatedFeatured = !appeal.is_featured;
    try {
      setAppeals(
        appeals.map((item) =>
          item.id === appeal.id
            ? { ...item, is_featured: updatedFeatured }
            : item,
        ),
      );
      await adminApi.post(`/admin/appeals/${appeal.id}/toggle-featured`, {
        is_featured: updatedFeatured,
      });
    } catch (err) {
      setAppeals(appeals.map((item) => (item.id === appeal.id ? item : item)));
      alert("Failed to update spotlight status.");
    }
  };

  const openEditModal = (appeal) => {
    setEditingId(appeal.id);
    setTitle(appeal.title);
    setDescription(appeal.description);
    setGoalAmount(appeal.goal_amount);
    setStatus(appeal.status || "active");
    setIsFeatured(appeal.is_featured || false);
    setImageFile(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setTitle("");
    setDescription("");
    setGoalAmount("");
    setStatus("active");
    setIsFeatured(false);
    setImageFile(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("goal_amount", goalAmount);
    formData.append("status", status);
    formData.append("is_featured", isFeatured ? "1" : "0");
    if (imageFile) {
      formData.append("image", imageFile);
    }

    try {
      if (editingId) {
        const response = await adminApi.post(
          `/admin/appeals/${editingId}`,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          },
        );
        setAppeals(
          appeals.map((item) =>
            item.id === editingId
              ? { ...response.data, status, is_featured: isFeatured }
              : item,
          ),
        );
      } else {
        const response = await adminApi.post("/admin/appeals", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setAppeals([
          { ...response.data, status, is_featured: isFeatured },
          ...appeals,
        ]);
      }
      closeModal();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Something went wrong saving this campaign.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!isSuperAdmin) {
      alert("Unauthorized: Only Super Admin can delete records.");
      return;
    }
    if (
      window.confirm(
        '⚠️ Permanent Deletion Warning!\nAre you sure you want to drop this record? We recommend using "Hide" instead.',
      )
    ) {
      try {
        await adminApi.delete(`/admin/appeals/${id}`);
        setAppeals(appeals.filter((appeal) => appeal.id !== id));
      } catch (err) {
        alert("Failed to drop record.");
      }
    }
  };

  // Derived Client-Side Computations for Metrics
  const totalCampaigns = appeals.length;
  const activeCount = appeals.filter((a) => a.status === "active").length;
  const totalGoalBudget = appeals.reduce(
    (sum, item) => sum + Number(item.goal_amount || 0),
    0,
  );

  // Live Filtering Engine
  const filteredAppeals = appeals.filter((appeal) => {
    const matchesSearch =
      appeal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appeal.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || appeal.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Dynamic Summary Cards Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase">
              Total Campaigns
            </p>
            <h4 className="text-2xl font-bold text-gray-800 mt-1">
              {totalCampaigns}
            </h4>
          </div>
          <span className="p-3 rounded-lg bg-blue-50 text-blue-600 text-lg">
            📊
          </span>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase">
              Live Public Apps
            </p>
            <h4 className="text-2xl font-bold text-emerald-600 mt-1">
              {activeCount}{" "}
              <span className="text-xs text-gray-400 font-normal">visible</span>
            </h4>
          </div>
          <span className="p-3 rounded-lg bg-emerald-50 text-emerald-600 text-lg">
            👁️
          </span>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase">
              Total Target Funding
            </p>
            <h4 className="text-2xl font-bold text-gray-800 mt-1">
              Rs. {totalGoalBudget.toLocaleString()}
            </h4>
          </div>
          <span className="p-3 rounded-lg bg-amber-50 text-amber-600 text-lg">
            💰
          </span>
        </div>
      </div>

      {/* Context Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex-1 max-w-md relative">
          <input
            type="text"
            placeholder="Search campaigns..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <span className="absolute left-3 top-2.5 text-gray-400 text-sm">
            🔍
          </span>
        </div>

        <div className="flex items-center space-x-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-700"
          >
            <option value="all">📁 Filter: All Records</option>
            <option value="active">🟢 Filter: Active Only</option>
            <option value="hidden">🔴 Filter: Hidden Only</option>
          </select>

          {canCreate && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-md font-medium text-sm hover:bg-blue-700 shadow transition-colors whitespace-nowrap"
            >
              + Create New Appeal
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="p-4 text-sm text-red-800 bg-red-50 rounded-md border border-red-200">
          ⚠️ {error}
        </div>
      )}

      {/* Main Operational Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-500 font-medium">
            Syncing live dataset panels...
          </div>
        ) : filteredAppeals.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            No appeals query matched your dashboard filter setup.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold uppercase tracking-wider text-gray-600">
                  <th className="px-6 py-4">Image Reference</th>
                  <th className="px-6 py-4">Campaign Title</th>
                  <th className="px-6 py-4">Goal Target</th>
                  <th className="px-6 py-4">Public Status</th>
                  <th className="px-6 py-4">Spotlight</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                {filteredAppeals.map((appeal) => (
                  <tr
                    key={appeal.id}
                    className={`hover:bg-gray-50/70 transition-colors ${appeal.status === "hidden" ? "bg-gray-50/40 text-gray-400" : ""}`}
                  >
                    <td className="px-6 py-4">
                      {appeal.image ? (
                        <img
                          src={`${STORAGE_URL}/${appeal.image}`}
                          alt="campaign thumbnail"
                          className={`w-12 h-12 object-cover rounded-md border border-gray-100 shadow-sm ${appeal.status === "hidden" ? "opacity-50 grayscale" : ""}`}
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gray-100 flex items-center justify-center text-xs text-gray-400 rounded-md">
                          No Pic
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">
                      <div>
                        <p
                          className={
                            appeal.status === "hidden"
                              ? "text-gray-400 line-through"
                              : "text-gray-800"
                          }
                        >
                          {appeal.title}
                        </p>
                        <p className="text-xs text-gray-400 max-w-xs truncate mt-0.5">
                          {appeal.description}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-emerald-600 font-semibold">
                      Rs. {Number(appeal.goal_amount).toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleToggleStatus(appeal)}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-full border transition-all ${
                          appeal.status === "active"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                            : "bg-gray-100 text-gray-600 border-gray-300 hover:bg-gray-200"
                        }`}
                        title="Click to toggle visibility switch"
                      >
                        {appeal.status === "active"
                          ? "🟢 Active / Visible"
                          : "🙈 Hidden / Archived"}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleToggleFeatured(appeal)}
                        className="text-xl focus:outline-none transition-transform active:scale-95"
                        title={
                          appeal.is_featured
                            ? "Featured on Home Page Hero"
                            : "Standard Listing"
                        }
                      >
                        {appeal.is_featured ? "⭐" : "⚫"}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right space-x-3 whitespace-nowrap">
                      <button
                        onClick={() => openEditModal(appeal)}
                        className="text-blue-600 hover:text-blue-900 font-medium transition-colors"
                      >
                        Edit
                      </button>
                      {isSuperAdmin && (
                        <button
                          onClick={() => handleDelete(appeal.id)}
                          className="text-red-400 hover:text-red-700 font-medium transition-colors"
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* DYNAMIC FORM MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-900">
                {editingId ? "Modify Appeal Record" : "Create New Campaign"}
              </h3>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 text-xl font-bold"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Campaign Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Target (PKR)
                  </label>
                  <input
                    type="number"
                    value={goalAmount}
                    onChange={(e) => setGoalAmount(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="1"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Default Visibility
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    <option value="active">Active</option>
                    <option value="hidden">Hidden</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center py-1">
                <input
                  type="checkbox"
                  id="isFeaturedCheck"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label
                  htmlFor="isFeaturedCheck"
                  className="ml-2 text-sm font-medium text-gray-700 select-none"
                >
                  Promote as Featured Homepage Campaign ⭐
                </label>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Detailed Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Banner Image Attachment
                </label>
                <input
                  type="file"
                  onChange={(e) => setImageFile(e.target.files[0])}
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  accept="image/*"
                />
                {editingId && (
                  <p className="text-xs text-amber-600 mt-1">
                    Leave file blank to preserve active image entry.
                  </p>
                )}
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:bg-blue-400 shadow-sm"
                >
                  {isSubmitting ? "Processing Storage..." : "Commit Data"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminAppeals;
