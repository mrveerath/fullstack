import React from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const AuthorProtectedRoute = ({ children }) => {
    const { authentication } = useSelector((state) => state.user)

    if (!authentication || !authentication.userType === "author") {
        return <Navigate to="/authentication/login" replace />;
    }

    // If the user is authenticated, render the children (protected component)
    return children;
};

export default AuthorProtectedRoute;
