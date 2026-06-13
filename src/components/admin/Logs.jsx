import React, { useState, useEffect } from 'react';
import adminApi from '../../services/adminApi';

const Logs = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        adminApi.get('/admin/logs')
            .then(res => {
                setLogs(res.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    // Helper to style action badges dynamically
    const getActionBadge = (action) => {
        const styles = {
            create: 'bg-emerald-50 text-emerald-700 border-emerald-100',
            update: 'bg-blue-50 text-blue-700 border-blue-100',
            delete: 'bg-rose-50 text-rose-700 border-rose-100',
        };
        return styles[action] || 'bg-gray-50 text-gray-700 border-gray-100';
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">System Audit Logs</h1>
                    <p className="text-xs text-gray-500 mt-1">Permanent, immutable record of all administrative operations.</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                <th className="p-4">Timestamp</th>
                                <th className="p-4">Admin</th>
                                <th className="p-4">Action</th>
                                <th className="p-4">Module</th>
                                <th className="p-4">Description</th>
                                <th className="p-4">IP Address</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 text-sm">
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="p-8 text-center text-gray-400">Loading audit history...</td>
                                </tr>
                            ) : logs.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="p-8 text-center text-gray-400">No logs found.</td>
                                </tr>
                            ) : (
                                logs.map(log => (
                                    <tr key={log.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="p-4 text-xs text-gray-500 whitespace-nowrap">
                                            {new Date(log.created_at).toLocaleString()}
                                        </td>
                                        <td className="p-4 font-medium text-gray-900">
                                            {log.user?.name || 'System / Unknown'}
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-2.5 py-1 rounded-md text-xs font-bold border capitalize ${getActionBadge(log.action)}`}>
                                                {log.action}
                                            </span>
                                        </td>
                                        <td className="p-4 font-semibold text-xs tracking-wider text-gray-500 uppercase">
                                            {log.module}
                                        </td>
                                        <td className="p-4 text-gray-600 max-w-xs md:max-w-md truncate" title={log.description}>
                                            {log.description}
                                        </td>
                                        <td className="p-4 text-xs font-mono text-gray-400">
                                            {log.ip_address || 'N/A'}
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

export default Logs;