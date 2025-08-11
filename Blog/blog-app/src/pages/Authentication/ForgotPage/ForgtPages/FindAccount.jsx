import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { findAccount } from '../../../../Api/AuthenticationApis';
import { useDispatch } from 'react-redux';
import { setAccountDetail } from '../../../../Redux/ForgotAccountSlice';

function FindAccount() {
  const [account, setAccount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const dispatchAction = useDispatch()

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (!account.trim()) {
      setError('Account field cannot be empty.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const response = await findAccount(account.trim());
      if (response?.Data) {
        dispatchAction(setAccountDetail(response.Data))
        navigate(`accountFound/${response.Data._id}`);
      } else {
        navigate('/authentication/forgotAccount/accountNotFound');
      }
    } catch (err) {
      setError('Failed to find account. Please try again.');
      navigate('/authentication/forgotAccount/accountNotFound');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white shadow-xl rounded-lg p-8 space-y-6 border-t-8 border-teal-500">
      <h1 className="text-3xl font-bold text-teal-500 text-center mb-4">
        Forgot Password
      </h1>
      <p className="text-center text-teal-500 text-lg mb-6">
        Find your account by entering your username or email.
      </p>

      {error && (
        <p className="text-center text-red-500 font-semibold mb-4">{error}</p>
      )}

      <form onSubmit={handleFormSubmit} className="space-y-6">
        {/* Input Field */}
        <div>
          <label className="block text-teal-500 font-semibold mb-2 text-lg">
            Username or Email
          </label>
          <input
            type="text"
            value={account}
            onChange={(e) => setAccount(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none text-gray-800 placeholder-gray-400 transition duration-300 ease-in-out"
            placeholder="Enter your username or email"
            aria-label="Username or Email"
          />
        </div>

        {/* Links */}
        <div className="flex justify-between text-teal-500 text-sm">
          <Link
            to="/authentication/registration"
            className="font-semibold hover:underline transition duration-200"
          >
            Sign Up
          </Link>
          <Link
            to="/authentication/login"
            className="font-semibold hover:underline transition duration-200"
          >
            Sign In
          </Link>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className={`w-full py-3 font-bold rounded-md transition duration-300 ease-in-out ${loading
            ? 'bg-teal-300 text-white cursor-not-allowed'
            : 'bg-teal-500 text-white hover:bg-teal-600'
            }`}
          disabled={loading}
        >
          {loading ? 'Finding Account...' : 'Find Account'}
        </button>
      </form>
    </div>
  );
}

export default FindAccount;
