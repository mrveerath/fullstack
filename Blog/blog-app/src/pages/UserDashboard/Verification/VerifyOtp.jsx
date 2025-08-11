import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { VerifyOTP, RequestVFO } from '../../../Redux/VerificationSlice';
import { resetVerificationState } from '../../../Redux/VerificationSlice';
import { clearAuthState, verifyUser } from '../../../Redux/UserSlice';

const VerifyOtp = () => {
    const [otp, setOtp] = useState(new Array(6).fill(''));
    const { authentication } = useSelector((state) => state.user)
    const { isOtpVerified } = useSelector((state) => state.verification)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    useEffect(() => {
        if (isOtpVerified) {
            dispatch(verifyUser())
            dispatch(resetVerificationState())
            navigate(`/`)
        }
    }, [isOtpVerified])

    const handleChange = (element, index) => {
        if (isNaN(element.value)) return;

        const newOtp = [...otp];
        newOtp[index] = element.value;
        setOtp(newOtp);

        if (element.nextSibling && element.value) {
            element.nextSibling.focus();
        }
    };

    const handleKeyDown = (event, index) => {
        if (event.key === 'Backspace') {
            const newOtp = [...otp];
            newOtp[index] = '';
            setOtp(newOtp);

            if (event.target.previousSibling) {
                event.target.previousSibling.focus();
            }
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const enteredOtp = otp.join('');
        const data = {
            userId: authentication._id,
            otpType: 'verifyAccount',
            otp: enteredOtp
        }

        dispatch(VerifyOTP(data))

    };
    const resendOtp = () => {
        setOtp(new Array(6).fill(''))
        dispatch(resetVerificationState())
        const data = {
            userId: authentication._id,
            otpType: 'verifyAccount'
        }
        dispatch(RequestVFO(data))
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white rounded-lg shadow-lg p-8 min-w-md flex flex-col gap-6 space-y-">
                <div className="flex flex-col items-center text-center gap-4">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-teal-500 mb-2">User Verification</h2>
                    <p className="text-gray-600 text-sm md:text-base">
                        An OTP Has Been Send To The <span className='font-bold hover:underline cursor-pointer'>{authentication.email}</span>
                    </p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex justify-between">
                        {otp.map((data, index) => (
                            <input
                                key={index}
                                type="text"
                                maxLength="1"
                                value={data}
                                onChange={(e) => handleChange(e.target, index)}
                                onKeyDown={(e) => handleKeyDown(e, index)}
                                className="w-12 h-12 text-center text-lg font-medium border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
                            />
                        ))}
                    </div>
                    <button
                        type="submit"
                        className="w-full p-4 bg-teal-500 text-white text-xl  font-bold rounded-lg hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
                    >
                        Verify OTP
                    </button>
                </form>
                <button onClick={resendOtp} className='text-gray-600 font-bold hover:underline'>Didn't Get Otp</button>
            </div>
        </div>
    );
};

export default VerifyOtp;
