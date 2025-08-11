import React, { useState } from 'react';
import { passwordSchema } from '../../../../Utilities/validation';
import { AiFillEye, AiFillEyeInvisible } from 'react-icons/ai';
import { updatePassword } from '../../../../Api/AuthenticationApis';
import { useNavigate, useParams } from 'react-router-dom';

function ChangePassword() {
    const [newPassword, setNewPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate()
    const Id = useParams()
    const handleChange = (e) => {
        setNewPassword(e.target.value);
        try {
            passwordSchema.parse(e.target.value);
            setError('');
        } catch (err) {
            setError(err.errors[0].message);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            passwordSchema.parse(newPassword);
            const IsChangePassword = await updatePassword(Id.Id, newPassword);
            if (IsChangePassword) {
                alert('Password changed successfully');
                navigate('/authentication/login');
            }
        } catch (err) {

            setError(err.errors[0].message);
        }
    };

    return (
        <form
            className="bg-white p-6 rounded-lg shadow-md w-full max-w-lg border-t-8 border-teal-500"
            onSubmit={handleSubmit}
        >
            <h2 className="text-2xl font-semibold text-teal-500 mb-4 text-center">Change Password</h2>
            <div className="mb-4">
                <label
                    htmlFor="newPassword"
                    className="block text-teal-500 font-medium mb-2"
                >
                    New Password
                </label>
                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        id="newPassword"
                        value={newPassword}
                        onChange={handleChange}
                        placeholder="Enter new password"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 transform -translate-y-1/2 text-teal-500 hover:text-teal-600"
                    >
                        {showPassword ? <AiFillEyeInvisible size={20} /> : <AiFillEye size={20} />}
                    </button>

                </div>
                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            </div>
            <button
                type="submit"
                className="w-full bg-teal-500 text-white py-2 px-4 rounded-md hover:bg-teal-600 transition duration-300"
            >
                Update Password
            </button>
        </form>
    );
}

export default ChangePassword;
