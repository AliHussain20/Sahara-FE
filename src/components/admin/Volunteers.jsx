// import React, { useState, useEffect } from "react";
// import adminApi from "../../services/adminApi";
// import { STORAGE_URL } from "../../services/config";

// const Volunteers = () => {
//   const [volunteers, setVolunteers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingId, setEditingId] = useState(null);
//   const [form, setForm] = useState({
//     name: "",
//     profession: "",
//     location: "",
//     testimonial: "",
//     status: "active",
//   });
//   const [imageFile, setImageFile] = useState(null);
//   const [submitting, setSubmitting] = useState(false);

//   useEffect(() => {
//     fetchVolunteers();
//   }, []);

//   const fetchVolunteers = async () => {
//     try {
//       const res = await adminApi.get("/admin/volunteers");
//       setVolunteers(res.data);
//     } catch (e) {}
//     setLoading(false);
//   };

//   const openCreate = () => {
//     setEditingId(null);
//     setForm({
//       name: "",
//       profession: "",
//       location: "",
//       testimonial: "",
//       status: "active",
//     });
//     setImageFile(null);
//     setIsModalOpen(true);
//   };

//   const openEdit = (v) => {
//     setEditingId(v.id);
//     setForm({
//       name: v.name,
//       profession: v.profession,
//       location: v.location,
//       testimonial: v.testimonial,
//       status: v.status || "active", // 🔄 CMS CHANGED: Keep tracked status
//     });
//     setImageFile(null);
//     setIsModalOpen(true);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitting(true);
//     const formData = new FormData();
//     Object.entries(form).forEach(([k, v]) => formData.append(k, v));
//     if (imageFile) formData.append("image", imageFile);

//     try {
//       if (editingId) {
//         const res = await adminApi.post(
//           `/admin/volunteers/${editingId}`,
//           formData,
//           {
//             headers: { "Content-Type": "multipart/form-data" },
//           },
//         );
//         setVolunteers(
//           volunteers.map((v) => (v.id === editingId ? res.data : v)),
//         );
//       } else {
//         const res = await adminApi.post("/admin/volunteers", formData, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//         setVolunteers([res.data, ...volunteers]);
//       }
//       setIsModalOpen(false);
//     } catch (e) {
//       alert("Failed to save volunteer");
//     }
//     setSubmitting(false);
//   };

//   // 🔄 CMS CHANGED: Fast visibility toggle handler
//   const handleToggleStatus = async (id, currentStatus) => {
//     const nextStatus = currentStatus === "active" ? "hidden" : "active";
//     try {
//       const res = await adminApi.post(`/admin/volunteers/${id}/toggle-status`, {
//         status: nextStatus,
//       });
//       setVolunteers(
//         volunteers.map((v) =>
//           v.id === id ? { ...v, status: res.data.status } : v,
//         ),
//       );
//     } catch (e) {
//       alert("Failed to modify visibility settings.");
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this volunteer?")) return;
//     try {
//       await adminApi.delete(`/admin/volunteers/${id}`);
//       setVolunteers(volunteers.filter((v) => v.id !== id));
//     } catch (e) {}
//   };

//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <h1 className="text-2xl font-bold text-gray-900">Volunteers</h1>
//         <button
//           onClick={openCreate}
//           className="px-4 py-2 bg-blue-950 text-white rounded-xl text-sm font-semibold hover:bg-blue-900"
//         >
//           + Add Volunteer
//         </button>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {loading ? (
//           <p className="text-gray-400">Loading...</p>
//         ) : (
//           volunteers.map((v) => (
//             <div
//               key={v.id}
//               className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden relative"
//             >
//               {/* 🔄 CMS CHANGED: Dynamic Live Status Badges inside the card top corner */}
//               <div className="absolute top-3 left-3 z-10">
//                 <span
//                   className={`px-2.5 py-1 rounded-full text-xs font-black shadow-sm ${
//                     v.status === "hidden"
//                       ? "bg-red-100 text-red-700 border border-red-200"
//                       : "bg-green-100 text-green-700 border border-green-200"
//                   }`}
//                 >
//                   {v.status === "hidden" ? "🛑 Hidden" : "🟢 Public Live"}
//                 </span>
//               </div>

//               <div className="h-48 overflow-hidden">
//                 <img
//                   src={`${STORAGE_URL}/${v.image}`}
//                   alt={v.name}
//                   className="w-full h-full object-cover"
//                   onError={(e) =>
//                     (e.target.src = `${STORAGE_URL}/hospital-main.webp`)
//                   }
//                 />
//               </div>
//               <div className="p-4">
//                 <h3 className="font-bold text-gray-900">{v.name}</h3>
//                 <p className="text-red-600 text-sm">{v.profession}</p>
//                 <p className="text-gray-400 text-xs">{v.location}</p>
//                 <p className="text-gray-600 text-xs mt-2 line-clamp-2 italic">
//                   "{v.testimonial}"
//                 </p>

//                 <div className="grid grid-cols-3 gap-1.5 mt-4">
//                   {/* 🔄 CMS CHANGED: Inline instant Fast Visibility switch */}
//                   <button
//                     onClick={() =>
//                       handleToggleStatus(v.id, v.status || "active")
//                     }
//                     className={`py-2 rounded-xl text-xs font-semibold border ${
//                       v.status === "hidden"
//                         ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
//                         : "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"
//                     }`}
//                   >
//                     {v.status === "hidden" ? "Show" : "Hide"}
//                   </button>
//                   <button
//                     onClick={() => openEdit(v)}
//                     className="py-2 bg-blue-50 text-blue-950 rounded-xl text-xs font-semibold hover:bg-blue-100 border border-blue-100"
//                   >
//                     Edit
//                   </button>
//                   <button
//                     onClick={() => handleDelete(v.id)}
//                     className="py-2 bg-red-50 text-red-600 rounded-xl text-xs font-semibold hover:bg-red-100 border border-red-100"
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))
//         )}
//       </div>

//       {/* Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 mx-4 max-h-[90vh] overflow-y-auto">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="text-lg font-bold text-gray-900">
//                 {editingId ? "Edit Volunteer" : "Add Volunteer"}
//               </h3>
//               <button
//                 onClick={() => setIsModalOpen(false)}
//                 className="text-gray-400 hover:text-gray-600 text-xl"
//               >
//                 ×
//               </button>
//             </div>
//             <form onSubmit={handleSubmit} className="space-y-4">
//               {[
//                 { label: "Name", key: "name" },
//                 { label: "Profession", key: "profession" },
//                 { label: "Location", key: "location" },
//               ].map((f) => (
//                 <div key={f.key}>
//                   <label className="block text-sm font-semibold text-gray-700 mb-1">
//                     {f.label}
//                   </label>
//                   <input
//                     type="text"
//                     value={form[f.key]}
//                     onChange={(e) =>
//                       setForm({ ...form, [f.key]: e.target.value })
//                     }
//                     required
//                     className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-blue-950"
//                   />
//                 </div>
//               ))}

//               {/* 🔄 CMS CHANGED: Custom Control Status selector dropdown */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-1">
//                   Visibility Status
//                 </label>
//                 <select
//                   value={form.status}
//                   onChange={(e) => setForm({ ...form, status: e.target.value })}
//                   className="w-full border border-gray-200 bg-white rounded-xl px-4 py-2 text-sm outline-none focus:border-blue-950"
//                 >
//                   <option value="active">Active (Visible Publicly)</option>
//                   <option value="hidden">Hidden (Archived)</option>
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-1">
//                   Testimonial
//                 </label>
//                 <textarea
//                   value={form.testimonial}
//                   onChange={(e) =>
//                     setForm({ ...form, testimonial: e.target.value })
//                   }
//                   required
//                   rows={3}
//                   className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-blue-950 resize-none"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-1">
//                   Photo
//                 </label>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={(e) => setImageFile(e.target.files[0])}
//                   className="w-full text-sm text-gray-500"
//                 />
//               </div>
//               <div className="flex gap-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setIsModalOpen(false)}
//                   className="flex-1 py-2 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submitting}
//                   className="flex-1 py-2 bg-blue-950 text-white rounded-xl text-sm font-semibold disabled:opacity-50"
//                 >
//                   {submitting ? "Saving..." : "Save"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Volunteers;

import React, { useState, useEffect } from "react";
import adminApi from "../../services/adminApi";
import { STORAGE_URL } from "../../services/config";

const Volunteers = () => {
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    profession: "",
    location: "",
    testimonial: "",
    status: "active",
  });
  const [imageFile, setImageFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // 🔒 Granular UI Permissions Controller Engine
  const loggedInUser = JSON.parse(localStorage.getItem("admin_user") || "{}");
  const isSuperAdmin = loggedInUser.role === "super_admin";
  const canCreate =
    isSuperAdmin || loggedInUser.permissions?.includes("create");
  const canUpdate =
    isSuperAdmin || loggedInUser.permissions?.includes("update");
  const canHide = isSuperAdmin || loggedInUser.permissions?.includes("hide");

  useEffect(() => {
    fetchVolunteers();
  }, []);

  const fetchVolunteers = async () => {
    try {
      const res = await adminApi.get("/admin/volunteers");
      setVolunteers(res.data);
    } catch (e) {}
    setLoading(false);
  };

  const openCreate = () => {
    if (!canCreate) return;
    setEditingId(null);
    setForm({
      name: "",
      profession: "",
      location: "",
      testimonial: "",
      status: "active",
    });
    setImageFile(null);
    setIsModalOpen(true);
  };

  const openEdit = (v) => {
    if (!canUpdate) return;
    setEditingId(v.id);
    setForm({
      name: v.name,
      profession: v.profession,
      location: v.location,
      testimonial: v.testimonial,
      status: v.status || "active",
    });
    setImageFile(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Enforcement Guard Check
    if ((editingId && !canUpdate) || (!editingId && !canCreate)) {
      alert("Unauthorized database state modification requested.");
      return;
    }

    setSubmitting(true);
    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.append(k, v));
    if (imageFile) formData.append("image", imageFile);

    try {
      if (editingId) {
        const res = await adminApi.post(
          `/admin/volunteers/${editingId}`,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          },
        );
        setVolunteers(
          volunteers.map((v) => (v.id === editingId ? res.data : v)),
        );
      } else {
        const res = await adminApi.post("/admin/volunteers", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setVolunteers([res.data, ...volunteers]);
      }
      setIsModalOpen(false);
    } catch (e) {
      alert("Failed to save volunteer");
    }
    setSubmitting(false);
  };

  // 🔄 CMS CHANGED: Fast visibility toggle handler with strict permission gate
  const handleToggleStatus = async (id, currentStatus) => {
    if (!canHide) {
      alert("Unauthorized: You do not have permissions to toggle visibility.");
      return;
    }
    const nextStatus = currentStatus === "active" ? "hidden" : "active";
    try {
      const res = await adminApi.post(`/admin/volunteers/${id}/toggle-status`, {
        status: nextStatus,
      });
      setVolunteers(
        volunteers.map((v) =>
          v.id === id ? { ...v, status: res.data.status } : v,
        ),
      );
    } catch (e) {
      alert("Failed to modify visibility settings.");
    }
  };

  const handleDelete = async (id) => {
    if (!isSuperAdmin) {
      alert("Unauthorized operational bypass blocked.");
      return;
    }
    if (
      !window.confirm(
        "Delete this volunteer permanently from historic records?",
      )
    )
      return;
    try {
      await adminApi.delete(`/admin/volunteers/${id}`);
      setVolunteers(volunteers.filter((v) => v.id !== id));
    } catch (e) {
      alert("Failed to drop record.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Volunteers</h1>
        {canCreate && (
          <button
            onClick={openCreate}
            className="px-4 py-2 bg-blue-950 text-white rounded-xl text-sm font-semibold hover:bg-blue-900"
          >
            + Add Volunteer
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : volunteers.length === 0 ? (
          <p className="text-gray-500 col-span-full">
            No volunteer records synchronized.
          </p>
        ) : (
          volunteers.map((v) => (
            <div
              key={v.id}
              className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden relative ${v.status === "hidden" ? "opacity-75" : ""}`}
            >
              {/* 🔄 CMS CHANGED: Dynamic Live Status Badges inside the card top corner */}
              <div className="absolute top-3 left-3 z-10">
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-black shadow-sm border ${
                    v.status === "hidden"
                      ? "bg-red-100 text-red-700 border-red-200"
                      : "bg-green-100 text-green-700 border-green-200"
                  }`}
                >
                  {v.status === "hidden" ? "🛑 Hidden" : "🟢 Public Live"}
                </span>
              </div>

              <div className="h-48 overflow-hidden">
                <img
                  src={`${STORAGE_URL}/${v.image}`}
                  alt={v.name}
                  className={`w-full h-full object-cover ${v.status === "hidden" ? "grayscale opacity-60" : ""}`}
                  onError={(e) =>
                    (e.target.src = `${STORAGE_URL}/hospital-main.webp`)
                  }
                />
              </div>
              <div className="p-4">
                <h3
                  className={`font-bold ${v.status === "hidden" ? "text-gray-400 line-through" : "text-gray-900"}`}
                >
                  {v.name}
                </h3>
                <p className="text-red-600 text-sm">{v.profession}</p>
                <p className="text-gray-400 text-xs">{v.location}</p>
                <p className="text-gray-600 text-xs mt-2 line-clamp-2 italic">
                  "{v.testimonial}"
                </p>

                <div className="flex items-center justify-end gap-2 mt-4 pt-3 border-t border-gray-50">
                  {/* 🔄 CMS CHANGED: Fast Visibility Switch logic checks rights */}
                  {canHide ? (
                    <button
                      onClick={() =>
                        handleToggleStatus(v.id, v.status || "active")
                      }
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                        v.status === "hidden"
                          ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                          : "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"
                      }`}
                    >
                      {v.status === "hidden" ? "Show" : "Hide"}
                    </button>
                  ) : (
                    <span className="text-xs text-gray-400 italic">
                      {v.status === "hidden" ? "Hidden" : "Visible"}
                    </span>
                  )}

                  {canUpdate && (
                    <button
                      onClick={() => openEdit(v)}
                      className="px-3 py-1.5 bg-blue-50 text-blue-950 rounded-xl text-xs font-semibold hover:bg-blue-100 border border-blue-100"
                    >
                      Edit
                    </button>
                  )}

                  {isSuperAdmin && (
                    <button
                      onClick={() => handleDelete(v.id)}
                      className="px-3 py-1.5 bg-red-50 text-red-600 rounded-xl text-xs font-semibold hover:bg-red-100 border border-red-100"
                    >
                      Delete
                    </button>
                  )}

                  {!canUpdate && !isSuperAdmin && (
                    <span className="text-xs text-gray-400 italic">
                      View Only
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (canCreate || (editingId && canUpdate)) && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900">
                {editingId ? "Edit Volunteer" : "Add Volunteer"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 text-xl"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { label: "Name", key: "name" },
                { label: "Profession", key: "profession" },
                { label: "Location", key: "location" },
              ].map((f) => (
                <div key={f.key}>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    {f.label}
                  </label>
                  <input
                    type="text"
                    value={form[f.key]}
                    onChange={(e) =>
                      setForm({ ...form, [f.key]: e.target.value })
                    }
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-blue-950"
                  />
                </div>
              ))}

              {/* Custom Control Status selector dropdown */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Visibility Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full border border-gray-200 bg-white rounded-xl px-4 py-2 text-sm outline-none focus:border-blue-950"
                >
                  <option value="active">Active (Visible Publicly)</option>
                  <option value="hidden">Hidden (Archived)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Testimonial
                </label>
                <textarea
                  value={form.testimonial}
                  onChange={(e) =>
                    setForm({ ...form, testimonial: e.target.value })
                  }
                  required
                  rows={3}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-blue-950 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Photo
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files[0])}
                  className="w-full text-sm text-gray-500"
                />
              </div>
              <div className="flex gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-2 bg-blue-950 text-white rounded-xl text-sm font-semibold disabled:opacity-50"
                >
                  {submitting ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Volunteers;
