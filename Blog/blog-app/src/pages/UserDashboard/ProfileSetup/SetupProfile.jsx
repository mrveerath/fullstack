import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserFormDetail } from '../../../Utilities/validation';
import {
    setFullName,
    setBirthDate,
    setGender,
    setBio,
    setProfession,
    clearAllFields,
    setAvatar,
    setCoverImage,
} from '../../../Redux/UserFormSlice';
import ImagePicker from '../../../Components/ImagePicker';
import { AddUserDetail } from '../../../Redux/UserSlice';
import { Toaster } from 'react-hot-toast';

const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3 } },
};

const buttonVariants = {
    hover: { scale: 1.05 },
    tap: { scale: 0.95 },
};

function SetupProfile() {
    const { authentication,isUserLoading,isUserError,userErrorMessage } = useSelector((state) => state.user);
    const {
        fullName,
        gender,
        bio,
        profession,
        birthDate,
        avatar,
        coverImage,
    } = useSelector((state) => state.userForm);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [errors, setErrors] = useState({});


    const handleSubmit = async (event) => {
        event.preventDefault();
        const formData = {
            fullName,
            gender,
            bio,
            profession,
            birthDate,
            avatar,
            coverImage,
        };

        const validationResult = UserFormDetail.safeParse(formData);
        if (!validationResult.success) {
            const validationErrors = validationResult.error.errors.reduce((acc, curr) => {
                acc[curr.path[0]] = curr.message;
                return acc;
            }, {});
            setErrors(validationErrors);
            return;
        }

        try {
            const formDataObj = new FormData();
            Object.entries(formData).forEach(([key, value]) => {
                formDataObj.append(key, value);
            });

            dispatch(AddUserDetail(formDataObj));
            navigate("/")

            setErrors({submit:userErrorMessage})
        } catch (error) {
            setErrors({ submit: 'Something went wrong. Please try again later.' });
        }
    };

    const handleClear = () => {
        dispatch(clearAllFields());
        setErrors({});
    };

    useEffect(() => {
        return () => {
            dispatch(clearAllFields());
        }
    },[])

    return (
        <motion.main
            className="p-6 md:p-12 min-h-screen"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
        >
            <motion.div
                className="max-w-lg w-full mx-auto bg-white shadow-xl rounded-lg p-8 my-10 space-y-8 border border-teal-500 border-t-8"
            >
                <h1 className="text-teal-700 text-3xl text-center font-extrabold">Basic Information</h1>
                <p className="text-gray-600 text-center mb-4">Please provide your details to set up your profile.</p>
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Full Name */}
                    <div className="space-y-2">
                        <label htmlFor="fullName" className="block text-teal-600 font-semibold">
                            Full Name:
                        </label>
                        <input
                            type="text"
                            id="fullName"
                            value={fullName}
                            onChange={(e) => dispatch(setFullName(e.target.value))}
                            placeholder="Enter Your Full Name"
                            className="w-full p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-300"
                        />
                        {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
                    </div>

                    {/* Gender */}
                    <div className="space-y-2">
                        <label htmlFor="gender" className="block text-teal-600 font-semibold">
                            Gender:
                        </label>
                        <select
                            id="gender"
                            value={gender}
                            onChange={(e) => dispatch(setGender(e.target.value))}
                            className="w-full p-4 text-gray-700 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-300"
                        >
                            <option value="">Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </select>
                        {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender}</p>}
                    </div>

                    {/* Bio */}
                    <div className="space-y-2">
                        <label htmlFor="bio" className="block text-teal-600 font-semibold">
                            Bio:
                        </label>
                        <textarea
                            id="bio"
                            value={bio}
                            onChange={(e) => dispatch(setBio(e.target.value))}
                            placeholder="Tell us about yourself"
                            className="w-full p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-300"
                        />
                        {errors.bio && <p className="text-red-500 text-sm mt-1">{errors.bio}</p>}
                    </div>

                    {/* Profession */}
                    <div className="space-y-2">
                        <label htmlFor="profession" className="block text-teal-600 font-semibold">
                            Profession:
                        </label>
                        <input
                            type="text"
                            id="profession"
                            value={profession}
                            onChange={(e) => dispatch(setProfession(e.target.value))}
                            placeholder="Your Profession"
                            className="w-full p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-300"
                        />
                        {errors.profession && <p className="text-red-500 text-sm mt-1">{errors.profession}</p>}
                    </div>

                    {/* Birth Date */}
                    <div className="space-y-2">
                        <label htmlFor="birthDate" className="block text-teal-600 font-semibold">
                            Birth Date:
                        </label>
                        <input
                            type="date"
                            id="birthDate"
                            value={birthDate}
                            onChange={(e) => dispatch(setBirthDate(e.target.value))}
                            className="w-full p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-300"
                        />
                        {errors.birthDate && <p className="text-red-500 text-sm mt-1">{errors.birthDate}</p>}
                    </div>

                    {/* Avatar */}
                    <div className="space-y-2">
                        <label htmlFor="avatar" className="block text-teal-600 font-semibold">
                            Profile Picture:
                        </label>
                        <ImagePicker
                            name="avatar"
                            image={avatar}
                            onImageChange={(image) => dispatch(setAvatar(image))}
                        />
                        {errors.avatar && <p className="text-red-500 text-sm mt-1">{errors.avatar}</p>}
                    </div>

                    {/* Cover Image */}
                    <div className="space-y-2">
                        <label htmlFor="coverImage" className="block text-teal-600 font-semibold">
                            Cover Picture:
                        </label>
                        <ImagePicker
                            name="coverImage"
                            image={coverImage}
                            onImageChange={(image) => dispatch(setCoverImage(image))}
                        />
                        {errors.coverImage && <p className="text-red-500 text-sm mt-1">{errors.coverImage}</p>}
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-6">
                        <motion.button
                            type="button"
                            onClick={handleClear}
                            whileHover={buttonVariants.hover}
                            whileTap={buttonVariants.tap}
                            className="w-full md:w-1/2 bg-red-500 text-white font-semibold py-3 rounded-lg hover:bg-red-600 transition duration-300"
                        >
                            Clear
                        </motion.button>
                        <motion.button
                        disabled={isUserLoading}
                            type="submit"
                            whileHover={buttonVariants.hover}
                            whileTap={buttonVariants.tap}
                            className="w-full md:w-1/2 bg-teal-500 text-white font-semibold py-3 rounded-lg hover:bg-teal-600 transition duration-300"
                        >
                            Submit
                        </motion.button>
                    </div>
                </form>
            </motion.div>
            <Toaster position="top-center" reverseOrder={false} />
        </motion.main>
    );
}

export default SetupProfile;
