import React from 'react';
import { FaRegUser } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Logout from './Logout';
import { FaGear } from 'react-icons/fa6';
import { useSelector } from 'react-redux';

function UserDetailNotfound({ setShowModale }) {
    const { authentication } = useSelector((state) => state.user);
    return (
        <div className="py-8 px-4 w-full rounded-lg bg-white shadow-lg flex flex-col items-center justify-center p-6">
            {/* Avatar Placeholder */}
            <div className="flex flex-col items-center gap-3">
                <div className="h-20 w-20 rounded-full border-4 border-teal-500 flex items-center justify-center text-teal-500">
                    <FaRegUser className="text-5xl" />
                </div>
                <h1 className="text-teal-600 font-bold text-xl">{authentication.userName || "User Name"}</h1>
            </div>

            {/* Profile Not Setup Message */}
            <div className="mt-4 text-center text-sm text-zinc-700">
                <p className="text-red-500 font-semibold mb-1">You Haven't Set Up Your Profile</p>
                <p>Please set up your profile to access more features.</p>
            </div>

            {/* Setup Profile Button */}
            <div className="mt-6 w-full items-center justify-between gap-4 flex">
                <Link
                    to={`${authentication.userType}/setupProfile/${authentication._id}`}
                    onClick={() => setShowModale(false)}
                    className="inline-flex items-center text-center px-6 py-1 text-md font-bold text-white bg-teal-500 border border-teal-500 rounded hover:bg-teal-600 transition-colors"

                >
                    <FaGear className='mt-[2px] mr-2' />
                    Setup
                </Link>
                <span onClick={() => setShowModale(false)} className="w-full">
                    <Logout />
                </span>
            </div>

        </div>
    );
}

export default UserDetailNotfound;
