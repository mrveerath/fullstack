import React from 'react';
import { Link } from 'react-router-dom';

function ResetError() {
  return (
    <div className="flex flex-col items-center justify-center max-w-lg mx-auto bg-white shadow-lg rounded-lg p-8 space-y-8 border-t-8 border-teal-500">
      {/* Error Message */}
      <p className="text-teal-600 text-lg font-semibold text-center">
        There was an error resetting your password. Please try again later.
      </p>

      {/* Retry Button */}
      <Link
        to={"/authentication/forgotAccount"}
        className="w-full bg-teal-500 text-white text-center font-bold py-3 rounded-md hover:bg-teal-600 transition duration-300 transform hover:scale-105 focus:outline-none shadow-md"
      >
        <span>Find Account Again</span>
      </Link>

      {/* Login Button */}
      <div className='flex items-center gap-4 justify-between w-full'>
        <Link
          to={"/authentication/login"}
          className="w-full bg-teal-50 text-center text-teal-600 font-bold py-3 rounded-md hover:bg-teal-200 transition duration-300 transform hover:scale-105 focus:outline-none shadow-md"
        >
          <span>Login With Password</span>
        </Link>
        <Link
          to={"/authentication/registration"}
          className="w-full bg-teal-50 text-center text-teal-600 font-bold py-3 rounded-md hover:bg-teal-200 transition duration-300 transform hover:scale-105 focus:outline-none shadow-md"
        >
          <span>Register</span>
        </Link>
      </div>

      {/* Optional Additional Info or CTA */}
      <div className="text-sm text-teal-500 text-center mt-4">
        <p>If you continue facing issues, please <strong>contact support</strong>.</p>
      </div>
    </div>
  );
}

export default ResetError;
