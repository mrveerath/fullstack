import React, { useState } from "react";
import { FaUser } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { GetOtp } from "../../../../Api/Otp";
import { useSelector } from "react-redux";

function FoundAccount() {
  const navigate = useNavigate();
  const [isLoadiung, setIsLoading] = useState(false)
  const { accountDetail } = useSelector((state) => state.ForgotAccount)

  async function resetAccountPassword() {
    try {
      setIsLoading(true);
      const passwordReset = await GetOtp(accountDetail._id, "forgotPassword");
      if (passwordReset.success) {
        navigate(
          `/authentication/forgotAccount/verifyOtp/${accountDetail._id}`,
          { replace: true }
        );
      } else {
        setIsLoading(false);
        navigate("/authentication/forgotAccount/failedToReset", {
          replace: true,
        });
      }
    } catch (error) {
      setIsLoading(false);
      navigate("/authentication/forgotAccount/failedToReset", { replace: true });
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-[500px] mx-auto bg-white shadow-xl rounded-lg p-8 space-y-6 border-t-8 border-teal-500"
    >
      {/* Header Section */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4, ease: "easeOut" }}
        className="text-center w-full space-y-6 mb-8"
      >
        <h1 className="text-3xl font-bold text-teal-600">Account Found</h1>
        <motion.div
          className="flex items-center justify-center w-24 h-24 rounded-full border-4 border-teal-300 bg-teal-50 text-teal-500 text-6xl mx-auto"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.4, ease: "backOut" }}
        >
          <FaUser />
        </motion.div>
        <div>
          <p className="text-teal-600 text-lg">
            <strong>Username:</strong> {accountDetail?.userName || "Not available"}
          </p>
          <p className="text-teal-600 text-lg">
            <strong>Email:</strong> {accountDetail?.email || "Not available"}
          </p>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.4, ease: "easeOut" }}
        className="space-y-4"
      >
        <div className="flex justify-between text-teal-500 font-semibold">
          <Link to="/authentication/registration" className="hover:underline">
            Sign Up
          </Link>
          <Link to="/authentication/login" className="hover:underline">
            Sign In
          </Link>
        </div>
        <motion.button
          onClick={resetAccountPassword}
          whileHover={!isLoadiung ? { scale: 1.05 } : {}}
          whileTap={!isLoadiung ? { scale: 0.95 } : {}}
          disabled={isLoadiung}
          className={`w-full py-3 font-bold rounded-md shadow-md transition duration-300 focus:outline-none focus:ring-2 focus:ring-teal-300 focus:ring-opacity-50 ${isLoadiung
            ? "bg-gray-400 text-gray-700 cursor-not-allowed"
            : "bg-teal-500 text-white hover:bg-teal-600"
            }`}
        >
          {isLoadiung ? (
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 1,
                ease: "linear",
              }}
              className="border-4 border-teal-500 border-t-transparent rounded-full w-6 h-6 mx-auto"
            ></motion.div>
          ) : (
            "Reset Password"
          )}
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

export default FoundAccount;
