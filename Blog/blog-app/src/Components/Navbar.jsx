import React, { useState, useRef, useEffect, useCallback } from 'react';
import { FaBell, FaPlus, FaSignOutAlt } from "react-icons/fa";
import { FaMagnifyingGlass } from 'react-icons/fa6';
import { Link, useLocation } from 'react-router-dom';
import {  useSelector } from 'react-redux';
import UserProfile from './Profile';

function Navbar({ setShowNotifications }) {
    const location = useLocation();
    const { authentication } = useSelector((state) => state.user);
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const profileModalRef = useRef(null);
    const showSignModalBtn = useRef(null);

    const handleClickOutside = useCallback((event) => {
        if (profileModalRef.current && !profileModalRef.current.contains(event.target)) {
            setShowProfileModal(false);
        }
    }, []);

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [handleClickOutside]);

    const disablePaths = ['/login', '/register-reader', '/register-author'];
    useEffect(() => {
        if (showSignModalBtn.current) {
            showSignModalBtn.current.disabled = disablePaths.includes(location.pathname);
        }
    }, [location]);

    const handleSearchChange = (e) => setSearchQuery(e.target.value);
    const handleSearchSubmit = (e) => {
        e.preventDefault();
        console.log(searchQuery);
    };

    return (
        <nav className="py-4 px-4 sm:px-8 lg:px-24 w-full bg-gradient-to-r from-teal-500 to-cyan-600 shadow-lg">
            <div className="flex items-center justify-between flex-wrap">
                {/* Logo Section */}
                <Link to="/" className="text-3xl sm:text-4xl text-white font-extrabold select-none mb-4 md:mb-0">
                    blog.
                </Link>

                {/* Search Bar Section */}
                <div className="flex items-center gap-2 w-full md:w-auto order-last md:order-none mb-4 md:mb-0">
                    <div className="flex items-center gap-2 border-white border-2 bg-transparent rounded-full h-12 w-full max-w-md md:max-w-xs shadow-md hover:shadow-lg transition-shadow">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={handleSearchChange}
                            className="w-full h-full rounded pl-6 outline-none bg-transparent text-white placeholder-teal-200 text-sm sm:text-base"
                            placeholder="Search for authors, titles, or tags..."
                            aria-label="Search Query"
                        />
                        <button
                            onClick={handleSearchSubmit}
                            className="flex items-center justify-center h-12 w-12 border-teal-500 rounded-full text-teal-500 bg-white hover:bg-teal-100 transition-colors"
                            aria-label="Search"
                        >
                            <FaMagnifyingGlass size={18} />
                        </button>
                    </div>
                </div>

                {/* User Profile Section */}
                <div className="flex items-center gap-4">
                    {authentication ? (
                        <div className="relative flex items-center gap-4">
                            {/* Profile Icon */}
                            <div
                                className="relative cursor-pointer"
                                onClick={() => setShowProfileModal((prev) => !prev)}
                            >
                                {!authentication.isVerified && (
                                    <span className="h-2 w-2 absolute top-0 right-0 bg-red-500 rounded-full"></span>
                                )}
                                <button
                                    title="Profile"
                                    className="flex items-center justify-center text-teal-600 bg-white border border-teal-500 rounded-full h-12 w-12 hover:bg-teal-100 transition-colors"
                                >
                                    {authentication?.userDetail?.avatar ? (
                                        <img
                                            src={authentication.userDetail.avatar.url}
                                            alt="Avatar"
                                            className="object-cover h-10 w-10 rounded-full"
                                        />
                                    ) : (
                                        <span className="uppercase font-bold text-lg text-teal-600">
                                            {authentication?.userName?.[0]?.toUpperCase() || '?'}
                                        </span>
                                    )}
                                </button>
                            </div>
                            {showProfileModal && (
                                <div
                                    ref={profileModalRef}
                                    className="absolute w-[250px] md:w-[300px] bg-white shadow-lg rounded-lg top-16 md:right-0 z-50"
                                >
                                    <UserProfile setShowModal={setShowProfileModal} />
                                </div>
                            )}

                            {/* Notifications */}
                            <button
                                onClick={() => setShowNotifications(true)}
                                className="flex items-center justify-center text-white bg-red-500 border border-red-500 rounded-full h-12 w-12 hover:bg-red-600 transition-colors"
                                aria-label="Notifications"
                            >
                                <FaBell />
                            </button>

                            {/* Create Blog Button */}
                            {authentication.isVerified &&
                                authentication.hasUserDetail &&
                                authentication.userType === 'author' && (
                                    <Link
                                        to="/createblog"
                                        className="flex items-center px-4 py-2 text-sm font-bold h-12 text-teal-600 bg-white border border-teal-500 rounded-full hover:bg-teal-100 transition-colors"
                                        aria-label="Create Blog"
                                    >
                                        <FaPlus className="mr-2" />
                                        <span>Create</span>
                                    </Link>
                                )}
                        </div>
                    ) : (
                        <Link
                            to="/authentication/login"
                            className="inline-flex h-12 items-center px-6 py-3 text-sm font-bold text-teal-600 bg-white border border-teal-500 rounded-full hover:bg-teal-100 transition-colors"
                        >
                            Sign In
                            <FaSignOutAlt className="ml-2 hidden sm:inline" />
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
