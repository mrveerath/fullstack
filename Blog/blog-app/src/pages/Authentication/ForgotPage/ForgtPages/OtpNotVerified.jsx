import React from 'react';
import { Link } from 'react-router-dom';

function OtpNotVerified() {
  return (
    <div className="bg-teal-500 w-[500px] p-8 rounded-lg shadow-lg flex flex-col items-center space-y-5">

      <p className="text-white text-xl font-bold text-center p-4">
        Can't verify your OTP. Please try again.
      </p>

      <div className="w-full flex flex-wrap align-middle justify-center gap-4 ">


        <Link
          to="/login"
          className=" text-center w-48 bg-white text-teal-500 font-bold py-2 rounded-full border-2 border-white hover:bg-teal-200 transition duration-300"
        >
          Return To Login Page
        </Link>
      </div>

    </div>
  );
}

export default OtpNotVerified;
