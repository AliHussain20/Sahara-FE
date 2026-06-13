// import React, { useState, useEffect, useRef } from 'react';
// import adminApi from '../../services/adminApi';

// const Documents = () => {
//     const [documents, setDocuments] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [form, setForm] = useState({ title: '', type: 'audit_report', year: new Date().getFullYear() });
//     const [file, setFile] = useState(null);
//     const [uploading, setUploading] = useState(false);

//     // Create a reference tag to directly wipe the file input component
//     const fileInputRef = useRef(null);

//     useEffect(() => {
//         adminApi.get('/admin/documents')
//             .then(res => {
//                 setDocuments(res.data);
//                 setLoading(false);
//             })
//             .catch(() => setLoading(false));
//     }, []);

//     const handleUpload = async (e) => {
//         e.preventDefault();
//         if (!file) return;
//         setUploading(true);

//         const formData = new FormData();
//         formData.append('title', form.title);
//         formData.append('type', form.type);
//         formData.append('year', form.year);
//         formData.append('file', file);

//         try {
//             const res = await adminApi.post('/admin/documents', formData, {
//                 headers: { 'Content-Type': 'multipart/form-data' }
//             });

//             // Append fresh database response directly to state layout
//             setDocuments([res.data, ...documents]);

//             // Clean up inputs and state safely
//             setForm({ title: '', type: 'audit_report', year: new Date().getFullYear() });
//             setFile(null);

//             // Hard reset the DOM element text label using the ref
//             if (fileInputRef.current) {
//                 fileInputRef.current.value = '';
//             }
//         } catch (e) {
//             alert('Failed to upload document. Please ensure file size matches Laravel rules.');
//         }
//         setUploading(false);
//     };

//     const handleDelete = async (id) => {
//         if (!window.confirm('Are you sure you want to permanently delete this document?')) return;
//         try {
//             await adminApi.delete(`/admin/documents/${id}`);
//             setDocuments(documents.filter(d => d.id !== id));
//         } catch (e) {
//             console.error("Error dropping target asset item:", e);
//         }
//     };

//     const auditReports = documents.filter(d => d.type === 'audit_report');
//     const progressReports = documents.filter(d => d.type === 'progress_report');

//     return (
//         <div className="space-y-6">
//             <h1 className="text-2xl font-bold text-gray-900">Documents</h1>

//             {/* Upload Dashboard Control */}
//             <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
//                 <h3 className="font-bold text-gray-900 mb-4">Upload New Document</h3>
//                 <form onSubmit={handleUpload} className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div>
//                         <label className="block text-xs font-semibold text-gray-600 mb-1">Title</label>
//                         <input
//                             type="text"
//                             value={form.title}
//                             onChange={e => setForm({ ...form, title: e.target.value })}
//                             required
//                             placeholder="e.g., Annual Financial Audit"
//                             className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-950"
//                         />
//                     </div>
//                     <div>
//                         <label className="block text-xs font-semibold text-gray-600 mb-1">Type</label>
//                         <select
//                             value={form.type}
//                             onChange={e => setForm({ ...form, type: e.target.value })}
//                             className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white outline-none focus:border-blue-950"
//                         >
//                             <option value="audit_report">Audit Report</option>
//                             <option value="progress_report">Progress Report</option>
//                         </select>
//                     </div>
//                     <div>
//                         <label className="block text-xs font-semibold text-gray-600 mb-1">Year</label>
//                         <input
//                             type="number"
//                             value={form.year}
//                             onChange={e => setForm({ ...form, year: e.target.value })}
//                             required
//                             className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-950"
//                         />
//                     </div>
//                     <div>
//                         <label className="block text-xs font-semibold text-gray-600 mb-1">PDF File</label>
//                         <input
//                             type="file"
//                             accept=".pdf"
//                             ref={fileInputRef} // Tied directly to hook reference
//                             onChange={e => setFile(e.target.files[0])}
//                             required
//                             className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-950 hover:file:bg-blue-100 cursor-pointer"
//                         />
//                     </div>
//                     <div className="md:col-span-2 pt-2">
//                         <button
//                             type="submit"
//                             disabled={uploading}
//                             className="px-8 py-2 bg-blue-950 text-white rounded-xl text-sm font-semibold hover:bg-blue-900 disabled:opacity-50 transition-colors"
//                         >
//                             {uploading ? 'Uploading Document...' : 'Upload Document'}
//                         </button>
//                     </div>
//                 </form>
//             </div>

//             {/* Split Section Group Lists */}
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//                 {[
//                     { title: 'Audit Reports', docs: auditReports },
//                     { title: 'Progress Reports', docs: progressReports },
//                 ].map(section => (
//                     <div key={section.title} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
//                         <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
//                             <h3 className="font-bold text-gray-900 text-sm">{section.title} ({section.docs.length})</h3>
//                         </div>
//                         <div className="divide-y divide-gray-50">
//                             {loading ? (
//                                 <p className="p-6 text-center text-gray-400 text-sm">Loading structural records...</p>
//                             ) : section.docs.length === 0 ? (
//                                 <p className="p-6 text-center text-gray-400 text-sm">No digital files uploaded under this category yet.</p>
//                             ) : section.docs.map(doc => (
//                                 <div key={doc.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
//                                     <div className="flex items-center gap-3 min-w-0">
//                                         <span className="text-2xl flex-shrink-0">📄</span>
//                                         <div className="min-w-0">
//                                             <p className="font-semibold text-gray-900 text-sm truncate">{doc.title}</p>
//                                             <p className="text-gray-400 text-xs">Calendar Year {doc.year}</p>
//                                         </div>
//                                     </div>
//                                     <div className="flex gap-4 flex-shrink-0 ml-4">
//                                         {/* Repaired missing anchor element tags cleanly here */}
//                                         <a
//                                             href={doc.file_path.startsWith('http') ? doc.file_path : `http://localhost:8000/storage/${doc.file_path}`}
//                                             target="_blank"
//                                             rel="noopener noreferrer"
//                                             className="text-blue-600 text-xs font-semibold hover:text-blue-800 transition-colors"
//                                         >
//                                             View
//                                         </a>
//                                         <button
//                                             onClick={() => handleDelete(doc.id)}
//                                             className="text-red-500 text-xs font-semibold hover:text-red-700 transition-colors"
//                                         >
//                                             Delete
//                                         </button>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default Documents;

import React, { useState, useEffect, useRef } from "react";
import adminApi from "../../services/adminApi";
import { STORAGE_URL } from "../../services/config";

const Documents = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    title: "",
    type: "audit_report",
    year: new Date().getFullYear(),
  });
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const fileInputRef = useRef(null);

  useEffect(() => {
    adminApi
      .get("/admin/documents")
      .then((res) => {
        setDocuments(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    setUploading(true);

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("type", form.type);
    formData.append("year", form.year);
    formData.append("file", file);

    try {
      const res = await adminApi.post("/admin/documents", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setDocuments([res.data, ...documents]);

      setForm({
        title: "",
        type: "audit_report",
        year: new Date().getFullYear(),
      });
      setFile(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (e) {
      alert(
        "Failed to upload document. Please ensure file size matches Laravel rules.",
      );
    }
    setUploading(false);
  };

  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to permanently delete this document?",
      )
    )
      return;
    try {
      await adminApi.delete(`/admin/documents/${id}`);
      setDocuments(documents.filter((d) => d.id !== id));
    } catch (e) {
      console.error("Error dropping target asset item:", e);
    }
  };

  const getFileUrl = (filePath) => {
    if (!filePath) return "#";
    // If it's an external URL, use as-is
    if (filePath.startsWith("http")) return filePath;
    // If it's a local file, prefix with storage URL
    const rootUrl = STORAGE_URL.replace("/storage/images", "");
    return `${rootUrl}/storage/${filePath}`;
  };

  const auditReports = documents.filter((d) => d.type === "audit_report");
  const progressReports = documents.filter((d) => d.type === "progress_report");

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Documents</h1>

      {/* Upload Dashboard Control */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-bold text-gray-900 mb-4">Upload New Document</h3>
        <form
          onSubmit={handleUpload}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Title
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
              placeholder="e.g., Annual Financial Audit"
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-950"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Type
            </label>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white outline-none focus:border-blue-950"
            >
              <option value="audit_report">Audit Report</option>
              <option value="progress_report">Progress Report</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Year
            </label>
            <input
              type="number"
              value={form.year}
              onChange={(e) => setForm({ ...form, year: e.target.value })}
              required
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-950"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              PDF File
            </label>
            <input
              type="file"
              accept=".pdf"
              ref={fileInputRef}
              onChange={(e) => setFile(e.target.files[0])}
              required
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-950 hover:file:bg-blue-100 cursor-pointer"
            />
          </div>
          <div className="md:col-span-2 pt-2">
            <button
              type="submit"
              disabled={uploading}
              className="px-8 py-2 bg-blue-950 text-white rounded-xl text-sm font-semibold hover:bg-blue-900 disabled:opacity-50 transition-colors"
            >
              {uploading ? "Uploading Document..." : "Upload Document"}
            </button>
          </div>
        </form>
      </div>

      {/* Split Section Group Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[
          { title: "Audit Reports", docs: auditReports },
          { title: "Progress Reports", docs: progressReports },
        ].map((section) => (
          <div
            key={section.title}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
              <h3 className="font-bold text-gray-900 text-sm">
                {section.title} ({section.docs.length})
              </h3>
            </div>
            <div className="divide-y divide-gray-50">
              {loading ? (
                <p className="p-6 text-center text-gray-400 text-sm">
                  Loading structural records...
                </p>
              ) : section.docs.length === 0 ? (
                <p className="p-6 text-center text-gray-400 text-sm">
                  No digital files uploaded under this category yet.
                </p>
              ) : (
                section.docs.map((doc) => (
                  <div
                    key={doc.id}
                    className="px-6 py-4 flex items-center justify-between hover:bg-gray-50/50 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-2xl flex-shrink-0">📄</span>
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-900 text-sm truncate">
                          {doc.title}
                        </p>
                        <p className="text-gray-400 text-xs">
                          Calendar Year {doc.year}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4 flex-shrink-0 ml-4">
                      <a
                        href={getFileUrl(doc.file_path)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 text-xs font-semibold hover:text-blue-800 transition-colors"
                      >
                        View
                      </a>
                      <button
                        onClick={() => handleDelete(doc.id)}
                        className="text-red-500 text-xs font-semibold hover:text-red-700 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Documents;
