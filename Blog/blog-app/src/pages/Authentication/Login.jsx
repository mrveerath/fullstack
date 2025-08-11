import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { clearAuthState, LoginUser } from '../../Redux/UserSlice';
import { loginSchema } from '../../Utilities/validation';
import { useDispatch, useSelector } from 'react-redux';


const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);

  const {
    isUserLoading,
    isAuthenticated,
    isUserError,
    userErrorMessage,
  } = useSelector((state) => state.user);
// dispatch(clearAuthState())
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });
// dispatch(clearAuthState())
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate, dispatch]);

  const onSubmit = (formData) => {
    dispatch(LoginUser(formData));
  };

  return (
    <div className="flex items-center min-h-screen justify-center bg-white">
      <motion.div
        initial={{ x: '-100vw', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 60, damping: 12 }}
        className="w-full max-w-lg p-8 rounded-lg shadow-lg border-t-8 border-teal-500"
      >
        <h2 className="text-3xl text-center font-bold text-teal-500 mb-2">Login</h2>
        <p className="text-gray-600 font-bold text-sm text-center mb-6">Please Login To Proceed</p>
        {isUserError && userErrorMessage && (
          <p className="text-red-500 text-md font-semibold text-center mb-4">{userErrorMessage}</p>
        )}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label
              className="block text-teal-500 font-semibold mb-2"
              htmlFor="usernameOrEmail"
            >
              Username or Email
            </label>
            <input
              type="text"
              id="usernameOrEmail"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="Enter your username or email"
              aria-label="Username or Email"
              {...register('userNameOrEmail')}
            />
            {errors.userNameOrEmail && (
              <p className="text-red-500 text-sm mt-2">{errors.userNameOrEmail.message}</p>
            )}
          </div>
          <div>
            <label className="block text-teal-500 font-semibold mb-2" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="Enter your password"
                aria-label="Password"
                {...register('password')}
              />
              <button
                type="button"
                title={showPassword ? 'Hide Password' : 'Show Password'}
                aria-label={showPassword ? 'Hide Password' : 'Show Password'}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-teal-500"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm mt-2">{errors.password.message}</p>
            )}
          </div>
          <div className="flex items-center justify-between">
            <Link
              to="/authentication/registration"
              className="text-md font-bold text-teal-500 hover:underline"
            >
              Sign Up
            </Link>
            <Link
              to="/authentication/forgotAccount"
              className="text-md font-bold text-teal-500 hover:underline"
            >
              Forgot Password
            </Link>
          </div>
          <motion.button
            type="submit"
            disabled={isUserLoading}
            className={`w-full font-bold text-white py-2 px-4 rounded-md ${
              isUserLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-teal-500'
            }`}
            whileHover={!isUserLoading ? { scale: 1.05 } : {}}
            whileTap={!isUserLoading ? { scale: 0.95 } : {}}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            {isUserLoading ? 'Logging In...' : 'Login'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default LoginPage;
