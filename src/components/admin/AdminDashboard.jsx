import React from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('admin_user') || '{}');

    const handleLogout = () => {
        // Clear tokens out of local storage
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_user');
        // Send them back to login
        navigate('/admin/login');
    };

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
                        <p className="text-gray-600">Welcome back, {user.name || 'Admin'}!</p>
                    </div>
                    <button 
                        onClick={handleLogout}
                        className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
                    >
                        Log Out
                    </button>
                </div>
                
                <div className="p-4 bg-green-100 text-green-800 rounded border border-green-200">
                    🎉 Success! You've successfully authenticated with your Laravel backend!
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;