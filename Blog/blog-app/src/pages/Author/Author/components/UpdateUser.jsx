import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthentication } from '../../../../contexts/AuthenticationContext';
import { motion } from 'framer-motion';
import { UpdateAuthorDetail } from '../../../../Api/AuthorApi';

function UpdateAuthor() {
    const { user, updateUser } = useAuthentication();
    const navigate = useNavigate();

    // Helper function to format date to "YYYY-MM-DD"
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toISOString().split('T')[0]; // Extracts "YYYY-MM-DD"
    };

    // Helper function to parse "YYYY-MM-DD" back to ISO format
    const parseDateToISO = (dateString) => {
        return new Date(dateString).toISOString();
    };

    // Form status state for showing current status (Updating, Updated, or Failed)
    const [formStatus, setStatus] = useState('Update');

    // State to hold form data (fullName, profession, bio, and birthDate)
    const [formData, setFormData] = useState({
        fullName: user?.user.fullName,
        profession: user?.user.profession,
        bio: user?.user.bio,
        birthDate: formatDate(user?.user.birthDate), // Format birthDate to "YYYY-MM-DD"
    });

    // Handle input changes and update form data state
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value, // Update the respective field in the formData object
        });
    };

    // Handle form submission to update user profile
    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent default form submission behavior
        try {
            setStatus('Updating...'); // Change the form status to "Updating..."

            // Convert birthDate to ISO format before sending to API
            const payload = {
                ...formData,
                birthDate: parseDateToISO(formData.birthDate),
            };

            // Call the API function to update profile data
            const updatedData = await UpdateAuthorDetail(payload);

            // Check if data is updated successfully
            if (updatedData) {
                // Set status to "Updated" to indicate successful update
                setStatus('Updated');
                updateUser(updatedData.Data);

                // Navigate to the updated profile page of the reader
                navigate(-1);
            }
        } catch (error) {
            // Set status to "Failed To Update" in case of an error
            setStatus('Failed To Update');

            // Log error to the console and alert the user
            console.error('Error:', error);
            alert('There was an error updating the profile.');
        }
    };

    return (
        <motion.div
            className="fixed inset-0 flex justify-center items-center overflow-auto p-8 bg-gray-900 bg-opacity-50 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
        >
            <motion.div
                className="bg-white p-8 rounded-lg shadow-lg max-w-2xl w-full relative"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                transition={{ duration: 0.3 }}
            >
                {/* Close button to navigate back to the profile page */}
                <button
                    onClick={() => navigate(-1)}
                    className="absolute top-0 right-0 bg-red-500 h-10 w-10 flex items-center justify-center text-white rounded-md"
                >
                    X
                </button>
                <h2 className="text-3xl text-teal-500 font-semibold text-center mb-6">
                    Update Your Information
                </h2>
                <motion.form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.3 }}
                >
                    <div className="space-y-4">
                        {/* Full Name Field */}
                        <div>
                            <label
                                htmlFor="full-name"
                                className="block font-semibold text-teal-500 mb-2"
                            >
                                Full Name
                            </label>
                            <input
                                type="text"
                                name="fullName"
                                id="full-name"
                                value={formData.fullName}
                                onChange={handleChange}
                                className="w-full p-3 border border-teal-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-300"
                                placeholder="Enter your full name"
                                aria-label="Full Name"
                            />
                        </div>

                        {/* Profession Field */}
                        <div>
                            <label
                                htmlFor="profession"
                                className="block font-semibold text-teal-500 mb-2"
                            >
                                Profession
                            </label>
                            <input
                                type="text"
                                name="profession"
                                id="profession"
                                value={formData.profession}
                                onChange={handleChange}
                                className="w-full p-3 border border-teal-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-300"
                                placeholder="Enter your profession"
                                aria-label="Profession"
                            />
                        </div>

                        {/* Bio Field */}
                        <div>
                            <label
                                htmlFor="bio"
                                className="block font-semibold text-teal-500 mb-2"
                            >
                                Bio
                            </label>
                            <textarea
                                name="bio"
                                id="bio"
                                value={formData.bio}
                                onChange={handleChange}
                                className="w-full p-3 border border-teal-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-300"
                                placeholder="Enter a short bio"
                                rows="4"
                                aria-label="Bio"
                            />
                        </div>

                        {/* Birth Date Field */}
                        <div>
                            <label
                                htmlFor="birthDate"
                                className="block font-semibold text-teal-500 mb-2"
                            >
                                Birth Date
                            </label>
                            <input
                                type="date"
                                name="birthDate"
                                id="birthDate"
                                value={formData.birthDate}
                                onChange={handleChange}
                                className="w-full p-3 border border-teal-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-300"
                                placeholder="Enter your birth date"
                                aria-label="Birth Date"
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="mt-6">
                        <motion.button
                            type="submit"
                            disabled={formStatus === 'Updating...'} // Disable when updating
                            className={`w-full py-3 ${formStatus === 'Updating...' ? 'bg-teal-300' : 'bg-teal-500'} text-white font-semibold rounded-lg hover:bg-teal-600 transition duration-200`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {formStatus} {/* Display the current form status (Updating, Updated, Failed) */}
                        </motion.button>
                    </div>
                </motion.form>
            </motion.div>
        </motion.div>
    );
}

export default UpdateAuthor;
