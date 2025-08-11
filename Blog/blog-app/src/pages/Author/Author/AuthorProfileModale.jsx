import React from 'react';
import { FaFile, FaUsers } from 'react-icons/fa';
import { HiHeart } from 'react-icons/hi';
import ProfileStats from './ProfileStats';
import Logout from '../../../Components/Logout';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function AuthorProfileModale({ setShowModale }) {

    const { authentication } = useSelector((state) => state.user)
    return (
        <div className="flex flex-col items-center max-w-sm px-4 py-8 bg-white rounded-lg shadow-md">
            <div className="bg-white rounded-lg w-full max-w-md">
                {/* Avatar Section */}
                <div className="flex justify-center">
                    <img
                        src={authentication?.userDetail.avatar.url}
                        alt={authentication?.userDetail.fullName}
                        className="w-24 h-24 rounded-full border-4 border-teal-500 object-cover"
                    />
                </div>

                {/* User Information */}
                <div className="text-center mt-4">
                    <h1 className="text-2xl font-bold text-teal-500">{authentication?.userDetail.fullName}</h1>
                    <span className="text-gray-600 text-sm">@{authentication.userName}</span>
                </div>

                {/* Stats Section */}
                <div className="flex justify-around gap-3 mt-4">
                    <ProfileStats count={authentication?.userDetail.totalPosts} icon={FaFile} label="Posts" />
                    <ProfileStats count={authentication?.userDetail.totalFollowers} icon={FaUsers} label="Followers" />
                    <ProfileStats count={authentication?.userDetail.likes || 0} icon={HiHeart} label="Likes" />
                </div>

                {/* Buttons Section */}
                <div className="flex justify-center items-center mt-6 gap-4">
                    <Link onClick={() => setShowModale(false)} to={`author/Profile/${authentication._id}`}
                        className="flex text-center justify-center w-full items-center px-6 py-1 text-md font-bold text-teal-500 bg-white border border-teal-500 rounded hover:bg-teal-50 transition-colors">
                        Profile
                    </Link>
                    <Logout />
                </div>
            </div>
        </div>
    );
}

export default AuthorProfileModale;
