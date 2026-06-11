import React, { useState, useEffect } from 'react';
import adminApi from '../../services/adminApi';

const StatCard = ({ icon, label, value, color }) => (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
            <span className="text-3xl">{icon}</span>
            <span className={`text-xs font-bold px-3 py-1 rounded-full ${color}`}>Live</span>
        </div>
        <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
        <div className="text-gray-500 text-sm">{label}</div>
    </div>
);

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        adminApi.get('/admin/dashboard')
            .then(res => { setStats(res.data); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    if (loading) return (
        <div className="flex items-center justify-center h-64">
            <div className="w-10 h-10 border-4 border-blue-950/20 border-t-red-600 rounded-full animate-spin" />
        </div>
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-500 text-sm mt-1">Welcome back! Here's what's happening.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon="🤲" label="Total Appeals" value={stats?.stats?.total_appeals || 0} color="bg-blue-50 text-blue-700" />
                <StatCard icon="💰" label="Total Donations" value={stats?.stats?.total_donations || 0} color="bg-green-50 text-green-700" />
                <StatCard icon="👥" label="Volunteers" value={stats?.stats?.total_volunteers || 0} color="bg-purple-50 text-purple-700" />
                <StatCard icon="✉️" label="Messages" value={stats?.stats?.total_contacts || 0} color="bg-red-50 text-red-700" />
            </div>

            {/* Recent Donations */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100">
                        <h3 className="font-bold text-gray-900">Recent Donations</h3>
                    </div>
                    <div className="divide-y divide-gray-50">
                        {stats?.recent_donations?.length === 0 ? (
                            <p className="p-6 text-gray-400 text-sm">No donations yet</p>
                        ) : (
                            stats?.recent_donations?.map(d => (
                                <div key={d.id} className="px-6 py-4 flex justify-between items-center">
                                    <div>
                                        <p className="font-semibold text-gray-900 text-sm">{d.donor_name}</p>
                                        <p className="text-gray-400 text-xs">{d.donor_email}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-green-600 text-sm">PKR {Number(d.amount).toLocaleString()}</p>
                                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                                            d.status === 'completed' ? 'bg-green-100 text-green-700' :
                                            d.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                            'bg-red-100 text-red-700'
                                        }`}>{d.status}</span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Recent Messages */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100">
                        <h3 className="font-bold text-gray-900">Recent Messages</h3>
                    </div>
                    <div className="divide-y divide-gray-50">
                        {stats?.recent_contacts?.length === 0 ? (
                            <p className="p-6 text-gray-400 text-sm">No messages yet</p>
                        ) : (
                            stats?.recent_contacts?.map(c => (
                                <div key={c.id} className="px-6 py-4">
                                    <div className="flex justify-between items-start">
                                        <p className="font-semibold text-gray-900 text-sm">{c.name}</p>
                                        <span className="text-xs text-gray-400">{new Date(c.created_at).toLocaleDateString()}</span>
                                    </div>
                                    <p className="text-gray-400 text-xs mt-0.5">{c.email}</p>
                                    <p className="text-gray-600 text-xs mt-1 line-clamp-1">{c.message}</p>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;