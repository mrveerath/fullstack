import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
    FaRegEdit,
    FaEnvelope,
    FaPen,
} from "react-icons/fa";
import { FaGear } from "react-icons/fa6";
import { Link, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import UserStats from "./UserStats";
import SettingModale from "./Setting/SettingModale";
import ReaderNav from "./ReaderComp/ReaderNav";
import AuthorNav from "./AuthorComp/AuthorNav";

function UserProfilePage() {
    const { authentication } = useSelector((state) => state.user);
    const [showControlModale, setShowControlModale] = useState(false);
    const controlRef = useRef();
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (controlRef.current && !controlRef.current.contains(event.target)) {
                setShowControlModale(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <main className="font-sans bg-gray-50 pb-12">
            {/* Banner Section */}
            <div className="relative">
                <img
                    className="w-full h-[50vh] md:h-[500px] object-cover"
                    src={authentication?.userDetail?.coverImage?.url || "/default-banner.jpg"}
                    alt="Banner"
                />
                <div className="absolute group px-24 inset-0 bg-gradient-to-t from-black via-transparent to-transparent">
                    {authentication?.userDetail?.coverImage?._id && (
                        <Link
                            className="absolute inset-0 flex items-end justify-end bg-black bg-opacity-50 text-white text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            to={`settings/changeCoverImage`}
                        >
                            <FaRegEdit className="text-white text-4xl mt-10" />
                        </Link>
                    )}
                </div>
            </div>

            {/* Profile Section */}
            <div className="-mt-56 px-6 md:px-24">
                <div className="bg-white border border-gray-200 relative shadow md:flex w-full items-center justify-between rounded">
                    <motion.div
                        className="bg-white relative rounded p-8 md:p-12 flex flex-col md:justify-start md:items-start justify-center items-center md:flex-row gap-8"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <div className="absolute md:-top-32 -top-16 bg-white rounded-full group">
                            <motion.img
                                className="w-36 h-36 top-4 md:w-64 md:h-64 rounded-full border-4 border-teal-500 object-cover shadow-lg"
                                src={authentication?.userDetail?.avatar?.url || "/default-avatar.png"}
                                alt="Profile"
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.3 }}
                            />
                            <Link
                                to={`settings/changeAvatar`}
                                className="absolute inset-0 flex rounded-full items-center justify-center bg-black bg-opacity-50 text-white text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            >
                                <FaRegEdit className="text-6xl" />
                            </Link>
                        </div>
                        <div className="text-center md:mt-24 mt-20 md:text-left">
                            <motion.h1
                                className="text-4xl text-center md:text-4xl font-extrabold text-gray-900"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                {authentication?.userDetail?.fullName || "John Doe"}
                            </motion.h1>
                            <motion.h2
                                className="text-xl md:text-2xl text-teal-600 text-center uppercase font-semibold mt-2 tracking-wide"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3 }}
                            >
                                {authentication?.userDetail?.profession || "Professional Author"}
                            </motion.h2>
                            <motion.p
                                className="mt-2 flex items-center justify-center gap-3 font-bold text-gray-500 text-base"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                            >
                                <FaEnvelope /><span>{authentication?.email || "email@example.com"}</span>
                            </motion.p>
                            <motion.p
                                className="mt-2 flex items-center justify-center gap-3 font-bold text-gray-500 text-base"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                            >
                                <FaPen /><span>{authentication?.userDetail?.bio || "email@example.com"}</span>
                            </motion.p>
                        </div>
                    </motion.div>
                    <div ref={controlRef} className="absolute top-6 right-6">
                        <button
                            onClick={() => setShowControlModale(!showControlModale)}
                            className="text-right p-4 bg-teal-500 rounded-full text-white"
                        >
                            <FaGear />
                        </button>
                        {showControlModale && (
                            <SettingModale />
                        )}
                    </div>
                    <div className="mt-4 px-6 md:px-24">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Stats</h2>
                        <UserStats />
                    </div>
                </div>
            </div>
            {/* Reader Section */}
            <hr className="border-2 mt-4 w-full" />

            <div className=" flex items-center justify-center mt-6 px-6 md:px-24">
                {
                    authentication.userType === "reader" ? (
                        <ReaderNav />
                    ) : (
                        <AuthorNav />
                    )
                }
            </div>
            <hr className="border-2 mt-4 w-full" />

            <Outlet />
        </main>
    );
}

export default UserProfilePage;
