import React from 'react';
import { FaRegUser } from "react-icons/fa";
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Logout from './Logout';

function UserNotVerified({ setShowModale }) {
    const { authentication } = useSelector((state) => state.user);
    return (
        <div className="flex justify-center w-full items-center min-h-[200px]">
            {!authentication.isVerified && (
                <div className="  bg-white p-6 rounded-lg text-center">
                    {/* User Avatar */}
                    <div className="flex justify-center mb-4">
                        <div className="h-20 w-20 flex items-center justify-center rounded-full border-4 border-teal-500 text-teal-500">
                            <FaRegUser className="text-5xl" />
                        </div>
                    </div>
                    {/* Username */}
                    <h2 className="text-xl font-semibold text-teal-500">{authentication.userName}</h2>
                    {/* Warning Message */}
                    <div className="mt-2 text-sm text-red-500">
                        <p>It seems you are not verified.</p>
                        <p>Please verify your account.</p>
                    </div>
                    {/* Verify Account Button */}
                    <div className="mt-4 w-full flex flex-col gap-2">
                        <Link
                            to={`/reader/verifyUser/${authentication._id}/requestOtp`}
                            onClick={() => setShowModale(false)}
                            className="block bg-teal-500 text-white font-bold py-2 px-4 rounded hover:bg-teal-600 transition duration-300"
                        >
                            Verify Your Account
                        </Link>
                        <span className=' rounded bg-teal-500 h-full w-full'><Logout /></span>
                    </div>
                </div>
            )}
        </div>
    );
}

export default UserNotVerified;
