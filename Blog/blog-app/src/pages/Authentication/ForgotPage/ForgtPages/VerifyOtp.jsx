import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { VerifyOtp } from '../../../../Api/Otp';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
function VerifyOtpPage() {
  const [otp, setOtp] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { Id } = useParams()
  const { accountDetail } = useSelector((state) => state.ForgotAccount)
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!otp) {
      setErrorMessage("Please enter the OTP.");
      return;
    }
    if (otp.length !== 6 || isNaN(Number(otp))) {
      setErrorMessage("Invalid OTP. Please enter a 6-digit number.");
      return;
    }

    setLoading(true);
    setErrorMessage('');

    try {
      const response = await VerifyOtp('forgotPassword', otp, Id,);
      if (response && response.success) {
        navigate(`/authentication/forgotAccount/changePassword/${Id}`);
      } else {
        setErrorMessage("OTP verification failed. Please try again.");
      }
    } catch (error) {
      console.error("OTP verification error:", error);
      setErrorMessage("An error occurred during OTP verification. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-lg p-8 rounded-lg max-w-lg w-full text-teal-700 border-t-8 border-teal-500">
      <h1 className="text-3xl font-bold text-center mb-6">Verify OTP</h1>
      <p className="text-center text-lg mb-4">
        An OTP has been sent to your email:
      </p>
      <p className="text-center mb-6 text-lg font-semibold">
        <strong>{accountDetail.email}</strong>
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="otp" className="block text-lg font-medium mb-2">
            Enter OTP:
          </label>
          <input
            type="text"
            id="otp"
            value={otp}
            onChange={(e) => {
              setOtp(e.target.value);
              setErrorMessage('');
            }}
            placeholder="XXXXXX"
            maxLength={6}
            required
            className="w-full px-4 py-3 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 text-teal-800"
          />
        </div>
        {errorMessage && (
          <p className="text-red-600 text-sm">{errorMessage}</p>
        )}

        <button
          type="submit"
          className={`w-full py-3 font-bold text-white bg-teal-500 hover:bg-teal-600 transition duration-300 rounded-lg ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          disabled={loading}
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm">
        Didn’t receive the OTP?{' '}
        <button
          className="text-teal-500 hover:underline font-semibold"
          onClick={() => navigate("/forgotPassword/resendOtp")}
        >
          Resend OTP
        </button>
      </p>
    </div>
  );
}

export default VerifyOtpPage;
