import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
const ProtectedRoute = ({ children }) => {
    const { authentication } = useSelector((state) => state.user);
    if (!authentication) {
        return <Navigate to="/authentication/login" replace />;
    }
    return children;
};

export default ProtectedRoute;
