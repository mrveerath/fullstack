import React from 'react';
import { Link } from 'react-router-dom';
import { FaUpload, FaLock, FaTrash } from 'react-icons/fa';

function SettingModale() {
    return (
        <div className="absolute right-14 top-0 w-56 p-4 flex flex-col items-start justify-center gap-4 bg-white shadow-lg rounded-lg border">
            <Link
                to={`settings/editProfile`}
                className="text-teal-500 flex items-center justify-start font-bold p-2 border-b w-full gap-2 hover:bg-teal-100 transition-colors duration-300"
            >
                <FaUpload className="text-lg" />
                <span>Update Details</span>
            </Link>
            <Link
                to={`settings/updatePassword`}
                className="text-teal-500 flex items-center justify-start font-bold p-2 border-b w-full gap-2 hover:bg-teal-100 transition-colors duration-300"
            >
                <FaLock className="text-lg" />
                <span>Change Password</span>
            </Link>
            <Link
                to={`settings/deleteProfile`}
                className="text-white flex items-center justify-start font-bold p-2 w-full gap-2 bg-red-500 hover:bg-red-600 transition-colors duration-300 rounded"
            >
                <FaTrash className="text-lg" />
                <span>Delete Account</span>
            </Link>
        </div>
    );
}

export default SettingModale;
