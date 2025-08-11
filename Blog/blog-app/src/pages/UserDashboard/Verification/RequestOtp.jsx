import React, { useEffect, useState } from 'react';
import { FaEnvelope, FaUser } from 'react-icons/fa6';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RequestVFO } from '../../../Redux/VerificationSlice';

const RequestOtpModal = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { authentication } = useSelector((state) => state.user)
    const { isOtpRequested } = useSelector((state) => state.verification)
    const handleSubmit = () => {
        const data = {
            userId: authentication._id,
            otpType: 'verifyAccount'
        }
        dispatch(RequestVFO(data))
    };
    useEffect(() => {
        if (isOtpRequested) {
            navigate(`/reader/verifyUser/${authentication._id}/verifyOtp`)
        }
    }, [isOtpRequested])

    return (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 space-y-6 md:max-w-lg md:p-8 border-t-8 border-teal-500">
                <div className="flex flex-col items-center text-center">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-teal-500 mb-2">User Verification</h2>
                    <p className="text-gray-600 text-sm md:text-base">
                        You need to request an OTP to verify your account.
                    </p>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <FaUser size={100} className="text-teal-500 mb-4 p-4 shadow-md rounded-full" />
                    <div className="flex items-center gap-2 text-teal-500 font-semibold">
                        <FaEnvelope size={20} />
                        <span className="text-sm md:text-base">{authentication.email}</span>
                    </div>
                    <p className='text-sm text-gray-400'>An Otp Will Be Sent To This Email</p>
                </div>
                <div className="flex flex-row-reverse gap-4">
                    <button
                        type="submit"
                        className="w-full py-3 bg-teal-600 text-white text-lg font-bold rounded-lg hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition-all"
                        onClick={handleSubmit}
                    >
                        Request OTP
                    </button>
                    <button
                        onClick={() => navigate(-1)}
                        className="w-full py-3 bg-gray-100 text-teal-500 text-lg font-bold rounded-lg hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition-all border border-teal-500"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RequestOtpModal;
