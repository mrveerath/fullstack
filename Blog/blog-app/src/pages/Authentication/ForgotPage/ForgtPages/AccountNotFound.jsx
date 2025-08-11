import React from 'react';
import { Link } from 'react-router-dom';

function AccountNotFound() {
  return (
    <div className="max-w-lg mx-auto bg-white border p-8 flex flex-col gap- rounded-lg shadow-md items-center justify-center border-t-8 border-teal-500">
      <h1 className='text-teal-500 font-bold text-4xl'>oops!</h1>
      <p className="text-center text-gray-600 text-md p-4">
        We couldn't find your account. Please make sure you've entered the correct details.
        If you still need help, please contact our support team.
      </p>
      <div className="flex mb-4 items-center mt-6 justify-between gap-10 w-full">
        <Link to="/authentication/registration" className="font-bold text-teal-500 hover:underline">Sign Up</Link>
        <Link to="/authentication/login" className="font-bold text-teal-500 hover:underline">Sign In</Link>
      </div>
      <Link
        to="/forgotPassword"
        className="w-full py-2 rounded bg-teal-500 text-center font-bold text-white hover:bg-teal-600 transition duration-300"
      >
        Find Again
      </Link>


    </div>
  );
}

export default AccountNotFound;
