import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { DeleteUser } from "../../../../../Redux/UserSlice";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { motion } from "framer-motion";

function DeleteAccount() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleDeleteAccount = () => {
    if (!password) {
      return toast.error("Please enter your password to proceed.");
    }
    dispatch(DeleteUser());
    navigate("/");
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 flex items-center justify-center bg-zinc-950 bg-opacity-50 z-50"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white p-6 sm:p-8 rounded-lg shadow-xl w-full max-w-md sm:max-w-lg"
      >
        <h1 className="text-2xl sm:text-3xl font-semibold text-teal-500 mb-4 text-center">
          Delete Your Account
        </h1>
        <p className="text-sm sm:text-base text-gray-600 mb-6 text-center">
          This action is <span className="font-semibold text-red-500">irreversible</span>. Are you sure you want to delete your account?
        </p>
        <p className="text-center text-teal-600 mb-4">
          Please enter your password to proceed.
        </p>
        <div className="mb-6 relative">
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type={showPassword ? "text" : "password"}
            name="password"
            id="password"
            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-teal-500 focus:outline-none"
            placeholder="Enter your password"
            required
          />
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute top-11 right-3 text-gray-600 hover:text-gray-800 focus:outline-none"
          >
            {showPassword ? <FaEye /> : <FaEyeSlash />}
          </button>
        </div>
        <div className="flex justify-between sm:justify-end gap-4">
          <button
            onClick={() => navigate(-1)}
            className="px-5 py-2 sm:px-6 sm:py-3 bg-gray-200 text-gray-700 rounded-lg shadow hover:bg-gray-300 transition duration-200"
          >
            Cancel
          </button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDeleteAccount}
            className="px-5 py-2 sm:px-6 sm:py-3 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition duration-200"
          >
            Delete Account
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default DeleteAccount;
