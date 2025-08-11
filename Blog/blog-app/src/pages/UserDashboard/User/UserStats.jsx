import React from 'react';
import { useSelector } from 'react-redux';
import { FaUserFriends, FaUsers, FaFile, FaHeart, FaEdit } from 'react-icons/fa';
import { FaBookBookmark } from 'react-icons/fa6';
import { LiaUsersSolid } from 'react-icons/lia';
import { motion } from 'framer-motion';

function UserStats() {
    const { authentication } = useSelector((state) => state.user);

    const userStats = [
        { icon: <FaUserFriends />, label: "Friends", count: authentication?.userDetail?.totalFriends || 0, exists: authentication?.userType === "author" },
        { icon: <FaUsers />, label: "Followers", count: authentication?.userDetail?.totalFollowers || 0, exists: authentication?.userType === "author" },
        { icon: <FaFile />, label: "Posts", count: authentication?.userDetail?.totalPosts || 0, exists: authentication?.userType === "author" },
        { icon: <FaHeart />, label: "Likes", count: authentication?.userDetail?.totalLikes || 0, exists: authentication?.userType === "author" },
        { icon: <FaEdit />, label: "Drafts", count: authentication?.userDetail?.totalDrafts || 0, exists: authentication?.userType === "author" },
        { icon: <FaBookBookmark />, label: "Saved", count: authentication?.userDetail?.totalSavedPosts || 0, exists: authentication?.userType === "reader" || authentication?.userType === "author" },
        { icon: <LiaUsersSolid />, label: "Followed", count: authentication?.userDetail?.totalFollowed || 0, exists: authentication?.userType === "reader" || authentication?.userType === "author" },
    ];

    return (
        <div className="grid grid-cols-3 md:grid-cols-4 mb-4 gap-6">
            {userStats.map((stat, index) => (
                stat.exists && (
                    <motion.div
                        key={index}
                        className="bg-white shadow-md rounded-lg p-6 flex flex-col justify-between items-center hover:shadow-lg transition-shadow duration-300"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="text-center flex items-center justify-center gap-4">
                            <div className="text-teal-500 text-2xl">{stat.icon}</div>
                            <h1 className="text-3xl font-semibold text-gray-800">{stat.count}</h1>
                        </div>
                        <p className="text-gray-500 text-sm uppercase font-bold tracking-wide">
                            {stat.label}
                        </p>
                    </motion.div>
                )
            ))}
        </div>
    );
}

export default UserStats;
