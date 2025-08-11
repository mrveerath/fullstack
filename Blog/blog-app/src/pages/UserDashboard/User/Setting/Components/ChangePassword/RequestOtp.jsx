import React, { useState } from 'react';
import { motion } from 'framer-motion';

function RequestOtpForChangePassword() {
  const [contact, setContact] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setContact(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!contact) {
      setError('Please provide an email or phone number.');
      setSuccess('');
      return;
    }

    // Simulate API call to request OTP
    setTimeout(() => {
      setError('');
      setSuccess('OTP has been sent successfully to your provided contact.');
      setContact('');
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md"
      >
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Request OTP for Password Change</h2>
        <div>
            <button>cancel</button>
            <button>Reqwuesft</button>
        </div>
      </motion.div>
    </div>
  );
}

export default RequestOtpForChangePassword;
