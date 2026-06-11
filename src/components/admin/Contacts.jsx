import React, { useState, useEffect } from 'react';
import adminApi from '../../services/adminApi';

const Contacts = () => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        adminApi.get('/admin/contacts')
            .then(res => { 
                setContacts(res.data); 
                setLoading(false); 
            })
            .catch(() => setLoading(false));
    }, []);

    const updateStatus = async (id, status) => {
        try {
            await adminApi.put(`/admin/contacts/${id}`, { status });
            
            // 1. Sync the master array list (Left Side) using safe functional updates
            setContacts(prevContacts => 
                prevContacts.map(c => c.id === id ? { ...c, status } : c)
            );
            
            // 2. Sync the active detail view context panel (Right Side)
            setSelected(prevSelected => 
                prevSelected && prevSelected.id === id ? { ...prevSelected, status } : prevSelected
            );
        } catch (e) {
            console.error("Failed to alter message status context:", e);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you absolutely sure you want to permanently delete this message?')) return;
        try {
            await adminApi.delete(`/admin/contacts/${id}`);
            setContacts(prevContacts => prevContacts.filter(c => c.id !== id));
            setSelected(null);
        } catch (e) {
            console.error("Failed to delete the selected contact resource:", e);
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Contact Messages</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Messages List Frame Container */}
                <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-4 py-3 border-b border-gray-100">
                        <h3 className="font-bold text-gray-900 text-sm">All Messages ({contacts.length})</h3>
                    </div>
                    <div className="divide-y divide-gray-50 max-h-[600px] overflow-y-auto">
                        {loading ? (
                            <p className="p-4 text-center text-gray-400 text-sm">Loading mail queue...</p>
                        ) : contacts.length === 0 ? (
                            <p className="p-4 text-center text-gray-400 text-sm">No messages found.</p>
                        ) : contacts.map(c => (
                            <div
                                key={c.id}
                                onClick={() => { 
                                    setSelected(c); 
                                    // OPTIMIZATION: Only hit the backend API if the message is actually unread ('new')
                                    if (c.status === 'new') {
                                        updateStatus(c.id, 'read'); 
                                    }
                                }}
                                className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                                    selected?.id === c.id ? 'bg-blue-50 border-l-4 border-blue-950' : ''
                                } ${c.status === 'new' ? 'bg-yellow-50/50' : ''}`}
                            >
                                <div className="flex justify-between items-start">
                                    <p className="font-semibold text-gray-900 text-sm">{c.name}</p>
                                    {c.status === 'new' && (
                                        <span className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0 mt-1" />
                                    )}
                                </div>
                                <p className="text-gray-400 text-xs">{c.email}</p>
                                <p className="text-gray-600 text-xs mt-1 line-clamp-1">{c.subject || 'No subject'}</p>
                                <p className="text-gray-400 text-xs mt-1">{new Date(c.created_at).toLocaleDateString()}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Message Detail Workspace Canvas */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100">
                    {selected ? (
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900">{selected.name}</h2>
                                    <p className="text-gray-500 text-sm">{selected.email} • {selected.phone || 'No phone provided'}</p>
                                    <p className="text-gray-400 text-xs mt-1">{new Date(selected.created_at).toLocaleString()}</p>
                                </div>
                                <div className="flex gap-2">
                                    <select
                                        value={selected.status}
                                        onChange={e => updateStatus(selected.id, e.target.value)}
                                        className="text-xs px-3 py-1 rounded-xl border border-gray-200 text-gray-600 bg-white focus:outline-none focus:ring-1 focus:ring-blue-950"
                                    >
                                        <option value="new">New</option>
                                        <option value="read">Read</option>
                                        <option value="replied">Replied</option>
                                    </select>
                                    <button
                                        onClick={() => handleDelete(selected.id)}
                                        className="text-xs px-3 py-1 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 font-medium transition-colors"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>

                            {selected.subject && (
                                <div className="mb-4">
                                    <p className="text-xs font-bold text-gray-500 uppercase mb-1">Subject</p>
                                    <p className="text-gray-800 font-medium">{selected.subject}</p>
                                </div>
                            )}

                            <div className="bg-gray-50 rounded-xl p-4">
                                <p className="text-xs font-bold text-gray-500 uppercase mb-2">Message Body</p>
                                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{selected.message}</p>
                            </div>

                            <div className="mt-4 flex gap-3">
                                {/* Repaired missing anchor element tags here perfectly */}
                                <a
                                    href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.subject || 'Your Inquiry to Sahara For Life')}`}
                                    className="bg-blue-950 text-white px-6 py-2 rounded-xl text-sm font-semibold hover:bg-blue-900 transition-colors inline-flex items-center"
                                >
                                    ✉️ Reply via Email
                                </a>
                                {selected.phone && (
                                    <a
                                        href={`tel:${selected.phone}`}
                                        className="bg-green-600 text-white px-6 py-2 rounded-xl text-sm font-semibold hover:bg-green-700 transition-colors inline-flex items-center"
                                    >
                                        📞 Call numbers
                                    </a>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center h-64 text-gray-400">
                            <div className="text-center">
                                <p className="text-4xl mb-2">✉️</p>
                                <p className="text-sm font-medium">Select a message entry to review details</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Contacts;