import React from 'react';
import UserNotVerified from './NotVerified';
import UserDetailNotfound from './UserNotfound';
import AuthorProfileModale from '../pages/Author/Author/AuthorProfileModale';
import { useSelector } from 'react-redux';
import ReaderModaleCard from '../pages/UserDashboard/User/ReaderComp/ReaderModaleCard';

function UserProfile({ setShowModale }) {
    const { authentication } = useSelector((state) => state.user);
    // Display loading state until userAuthenticationDetails is available
    if (!authentication) {
        return (
            <div className="flex justify-center items-center">
                <div className="text-teal-600 font-bold text-center">
                    Loading...
                </div>
            </div>
        );
    }
    // Check if the user is verified
    if (!authentication.isVerified) {
        return <UserNotVerified setShowModale={setShowModale} />;
    }
    // Check if user details are missing
    if (!authentication.hasUserDetail) {
        return <UserDetailNotfound setShowModale={setShowModale} />;
    }
    if (authentication.userType === "reader") {
        return <ReaderModaleCard setShowModale={setShowModale} />
    }
    // Handle author user type
    if (authentication.userType === "author") {
        return <AuthorProfileModale setShowModale={setShowModale} />;
    }
    // Return null or fallback if no user type matches
    return null;
}

export default React.memo(UserProfile);
