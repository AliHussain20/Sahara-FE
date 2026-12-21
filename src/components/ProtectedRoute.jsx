import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  const isDemoAdmin = import.meta.env.VITE_DEMO_ADMIN === 'true';
  const token = localStorage.getItem('admin_token');

  if (!isDemoAdmin && !token) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
