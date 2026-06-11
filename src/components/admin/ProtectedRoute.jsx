import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
    const token = localStorage.getItem('admin_token');

    // If there is no token, redirect to the admin login page
    if (!token) {
        return <Navigate to="/admin/login" replace />;
    }

    // If token exists, render the child components (the admin pages)
    return <Outlet />;
};

export default ProtectedRoute;