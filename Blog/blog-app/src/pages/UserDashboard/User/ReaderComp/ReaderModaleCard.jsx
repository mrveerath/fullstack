import React from 'react';
import { FaBookmark, FaUser, FaUsers } from 'react-icons/fa6';
import { useSelector } from 'react-redux';
import Logout from '../../../../Components/Logout';
import { Link } from 'react-router-dom';

function ReaderModaleCard({ setShowModale }) {
    const { authentication } = useSelector(state => state.user);

    return (
        <div className="max-w-sm mx-auto bg-white rounded-lg p-8 overflow-hidden">
            <div className="">
                <div className="flex justify-center">
                    <img
                        src={authentication.userDetail.avatar.url}
                        alt={authentication.userDetail.fullName}
                        className="w-24 h-24 rounded-full object-cover"
                    />
                </div>
                <div className="text-center mt-4">
                    <h1 className="text-xl font-semibold">{authentication.userDetail.fullName}</h1>
                    <p className="text-gray-500 text-sm font-bold">@{authentication.userName}</p>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-4 text-center">
                    <div>
                        <div className="flex items-center justify-center text-gray-500">
                            <FaUsers className="mr-2" />
                            <span>{authentication.userDetail.totalFollowed}</span>
                        </div>
                        <span className="text-sm text-gray-500">Followed Authors</span>
                    </div>
                    <div>
                        <div className="flex items-center justify-center text-gray-500">
                            <FaBookmark className="mr-2" />
                            <span>{authentication.userDetail.totalSavedPosts}</span>
                        </div>
                        <span className="text-sm text-gray-500">Saved Posts</span>
                    </div>
                </div>
                <div className="mt-6 flex justify-between gap-4">
                    <Link
                        onClick={() => setShowModale(false)}
                        to={`reader/Profile/${authentication._id}`}
                        className="px-4 flex items-center justify-center gap-2 font-bold py-1 bg-blue-500 text-white rounded hover:bg-blue-600">
                        <span
                            className='h-full w-full flex items-center gap-2 justify-between'>
                            <FaUser />
                            Profile
                        </span>
                    </Link>
                    <Logout />
                </div>
            </div>
        </div>
    );
}

export default ReaderModaleCard;
