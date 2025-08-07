import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const { loading, firebaseUser } = useAuth();
    const location = useLocation();

    if (loading) {
        return <p style={{ textAlign: 'center', padding: '5rem', fontSize: '1.5rem' }}>Loading user session...</p>;
    }

    if (firebaseUser) {
        return children;
    }

    return <Navigate to="/login" state={{ from: location }} replace />;
};

export default ProtectedRoute;