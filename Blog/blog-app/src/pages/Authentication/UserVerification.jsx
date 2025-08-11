import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GetOtp, VerifyOtp } from '../../Api/Otp';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { LogoutUser } from '../../Redux/UserSlice';
import { clearAllFields } from '../../Redux/UserFormSlice';
import toast from 'react-hot-toast';

function UserVerification() {
    const { authentication } = useSelector((state) => state.user);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [otp, setOtp] = useState('');
    const [verifyStatus, setVerifyStatus] = useState('Verify');
    const [otpStatus, setOtpStatus] = useState('Sending...');
    const [errorMessage, setErrorMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const [isSendingOtp, setIsSendingOtp] = useState(false);

    useEffect(() => {
        if (authentication && authentication.isVerified) {
            navigate('/');
        }
        if (authentication) {
            sendOtp();
        }
    }, [authentication]);

    async function sendOtp() {
        setIsSendingOtp(true);
        setErrorMessage('')
        setOtpStatus('Sending...')
        try {
            const otpResponse = await GetOtp(authentication._id, 'verification');
            setOtpStatus(otpResponse ? `An OTP has been sent to ${authentication?.email}` : "Failed to send OTP. Please try again.");
        } catch (error) {
            setOtpStatus("Error sending OTP. Please try again later.");
            console.error(error);
        } finally {
            setIsSendingOtp(false);
        }
    }

    const handleOtpChange = (e) => {
        if (/^\d*$/.test(e.target.value)) {
            setOtp(e.target.value);
            setErrorMessage('');
            setIsError(false);
        }
    };

    const handleOtpResend = () => {
        if (authentication?._id) {
            setOtp('');
            sendOtp();
        }
    };

    const handleOtpSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        setIsError(false);

        if (!otp || otp.length !== 6) {
            setErrorMessage(otp ? "Please Enter a Valid Otp (6 digits)" : "Please Enter The Otp");
            setIsError(true);
            return;
        }

        setVerifyStatus("Verifying...");
        try {
            const verifyResponse = await VerifyOtp('verification', otp, authentication._id);
            if (verifyResponse) {
                setVerifyStatus("Verified");
                setTimeout(() => {
                    dispatch(clearAllFields())
                    toast.success('Account Verified Successfully');
                    navigate('/login');
                }, 1000);
            } else {
                setVerifyStatus("Verify");
                setErrorMessage("Invalid OTP. Please try again.");
            }
        } catch (error) {
            setVerifyStatus("Verify");
            setErrorMessage("An error occurred during verification. Please try again later.");
            console.error(error);
        }
    };

    return (
        <main className="flex items-center justify-center min-h-screen bg-gray-100 p-6">
            <div className="bg-white w-full max-w-lg p-8 rounded-md shadow-lg border-t-8 border-teal-500">
                <h1 className="text-3xl text-teal-500 font-bold">OTP Verification</h1>
                <p className="text-teal-500 mt-2">{otpStatus}</p>
                {errorMessage && <p className="text-red-500 mt-2">{errorMessage}</p>}
                <form onSubmit={handleOtpSubmit} className="flex flex-col gap-4 mt-4">
                    <input
                        type="text"
                        placeholder="Enter OTP"
                        value={otp}
                        onChange={handleOtpChange}
                        className={`p-2 w-full rounded border ${isError ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-teal-500 text-teal-500`}
                        maxLength="6"
                        aria-label="Enter your OTP"
                    />
                    <button
                        type="submit"
                        disabled={verifyStatus === "Verifying..."}
                        className="w-full font-bold text-white rounded-md bg-teal-500 p-2 hover:bg-teal-600 transition duration-300"
                    >
                        {verifyStatus}
                    </button>
                    <span className="text-teal-500">
                        Didn't get OTP?{" "}
                        <button
                            type="button"
                            onClick={handleOtpResend}
                            disabled={isSendingOtp}
                            className={`underline font-bold ${isSendingOtp ? "opacity-50 cursor-not-allowed" : ""}`}
                        >
                            {isSendingOtp ? "Sending..." : "Get Again"}
                        </button>
                    </span>
                </form>
            </div>
        </main>
    );
}

export default UserVerification;
