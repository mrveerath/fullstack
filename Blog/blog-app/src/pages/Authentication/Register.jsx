import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RegistrationSchema } from '../../Utilities/validation';
import { clearAuthState, RegisterUser } from '../../Redux/UserSlice';
import toast from 'react-hot-toast';

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    isUserLoading,
    isAuthenticated,
    isUserError,
    userErrorMessage,
  } = useSelector((state) => state.user);

  useEffect(() => {
    if (isUserError) {
      toast.error(userErrorMessage || 'Registration failed');
    }

    if (isAuthenticated) {
      dispatch(clearAuthState());
      toast.success('Please Login To Proceed', { icon: '🙌' });
      navigate('/authentication/login');
    }
  }, [isAuthenticated, isUserError, userErrorMessage, dispatch, navigate]);

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(RegistrationSchema),
  });

  const onSubmit = (data) => {
    dispatch(RegisterUser(data));
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-lg bg-white p-10 rounded-lg shadow-lg border-t-8 border-teal-500">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <h1 className="text-3xl font-bold text-center text-teal-500">Register</h1>

          {/* User Type */}
          <div>
            <label className="block text-teal-500 font-semibold">User Type</label>
            <div className="flex gap-6 mt-2">
              <label htmlFor="reader" className="flex items-center text-teal-500">
                <input
                  id="reader"
                  type="radio"
                  value="reader"
                  defaultChecked
                  {...register('userType')}
                />
                <span className="ml-2">Reader</span>
              </label>
              <label htmlFor="author" className="flex items-center text-teal-500">
                <input id="author" type="radio" value="author" {...register('userType')} />
                <span className="ml-2">Author</span>
              </label>
            </div>
          </div>

          {/* Username */}
          <div>
            <label htmlFor="userName" className="block text-teal-500 font-semibold">Username</label>
            <input
              id="userName"
              type="text"
              {...register('userName')}
              placeholder="Username"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500"
            />
            {errors.userName && <p className="text-red-600 text-sm">{errors.userName.message}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-teal-500 font-semibold">Email</label>
            <input
              id="email"
              type="email"
              {...register('email')}
              placeholder="Email"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500"
            />
            {errors.email && <p className="text-red-600 text-sm">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-teal-500 font-semibold">Password</label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                {...register('password')}
                placeholder="Password"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500"
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute right-3 top-3 text-teal-500"
                disabled={isUserLoading}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.password && <p className="text-red-600 text-sm">{errors.password.message}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isUserLoading}
            className={`w-full py-2 font-bold rounded-md ${isUserLoading
              ? 'bg-gray-300 text-gray-600'
              : 'bg-teal-500 text-white hover:bg-teal-600'
              }`}
          >
            {isUserLoading ? 'Registering...' : 'Register'}
          </button>

          {/* Error Messages */}
          {isUserError && (
            <p className="text-red-600 text-sm text-center mt-2">
              {userErrorMessage || 'Registration failed. Please try again.'}
            </p>
          )}
        </form>

        {/* Links */}
        <div className="flex items-center mt-6 justify-between gap-10 w-full">
          <Link to="/authentication/login" className="font-bold text-teal-500 hover:underline">
            Sign In
          </Link>
          <Link to="/authentication/forgotAccount" className="font-bold text-teal-500 hover:underline">
            Forgot Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
