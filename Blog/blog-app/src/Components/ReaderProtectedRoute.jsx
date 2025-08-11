import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

const ReaderProtectedRoute = ({ children }) => {
    // Redux selectors to get user authentication details and reader information
    const { authentication } = useSelector((state) => state.user)

    // If userAuthenticationDetails is not defined, redirect to the login page
    if (!authentication || !authentication.userType === "reader") {
        return <Navigate to="/authentication/login" replace />;
    }

    // If the user is authenticated, render the children (protected component)
    return children;
};

export default ReaderProtectedRoute;
