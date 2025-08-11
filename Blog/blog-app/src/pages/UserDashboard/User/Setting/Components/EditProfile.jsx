import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { clearAuthState, UpdateUserDetail } from '../../../../../Redux/UserSlice';

function EditProfile() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { authentication } = useSelector((state) => state.user);

    const [userDetail, setUserDetail] = useState({
        fullName: authentication.userDetail.fullName,
        gender: authentication.userDetail.gender,
        bio: authentication.userDetail.bio,
        profession: authentication.userDetail.profession,
        birthDate: authentication.userDetail.birthDate.split('T')[0], // Get only 'YYYY-MM-DD' part
    });


    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUserDetail({
            ...userDetail,
            [name]: value,
        });
    };
    // dispatch(clearAuthState())
    const handleUserDetailUpdate = (e) => {
        e.preventDefault();
        const updatedUserDetail = { ...userDetail, birthDate: new Date(userDetail.birthDate).toISOString() };
        dispatch(UpdateUserDetail(updatedUserDetail));
        navigate(-1)
    };

    return (
        <div className='fixed top-0 left-0 w-full h-full bg-zinc-950 bg-opacity-25'>
            <div className='flex flex-col items-center justify-center gap-8 h-full p-8'>
                <div className='bg-white p-8 rounded min-w-[500px] shadow-lg'>
                    <h1 className='text-3xl font-semibold text-teal-500 mb-4'>Edit Your Profile</h1>
                    <p className='text-teal-600 text-sm mb-6'>Make sure your details are up-to-date for a more personalized experience.</p>
                    <form onSubmit={handleUserDetailUpdate}>
                        <div className='mb-4'>
                            <label className='block text-gray-700 font-medium'>Full Name</label>
                            <input
                                type='text'
                                name='fullName'
                                value={userDetail.fullName}
                                onChange={handleInputChange}
                                className='w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-teal-500'
                                required
                            />
                        </div>
                        <div className='mb-4'>
                            <label className='block text-gray-700 font-medium'>Gender</label>
                            <select
                                name='gender'
                                value={userDetail.gender}
                                onChange={handleInputChange}
                                className='w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-teal-500'
                            >
                                <option value=''>Select Gender</option>
                                <option value='male'>Male</option>
                                <option value='female'>Female</option>
                                <option value='other'>Other</option>
                            </select>
                        </div>
                        <div className='mb-4'>
                            <label className='block text-gray-700 font-medium'>Bio</label>
                            <textarea
                                name='bio'
                                value={userDetail.bio}
                                onChange={handleInputChange}
                                className='w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-teal-500'
                            />
                        </div>
                        <div className='mb-4'>
                            <label className='block text-gray-700 font-medium'>Profession</label>
                            <input
                                type='text'
                                name='profession'
                                value={userDetail.profession}
                                onChange={handleInputChange}
                                className='w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-teal-500'
                            />
                        </div>
                        <div className='mb-4'>
                            <label className='block text-gray-700 font-medium'>Birth Date</label>
                            <input
                                type='date'
                                name='birthDate'
                                value={userDetail.birthDate}
                                onChange={handleInputChange}
                                className='w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-teal-500'
                            />
                        </div>
                        <div className='flex justify-between items-center'>
                            <button
                                type='button'
                                onClick={() => navigate(-1)}
                                className='text-teal-600 hover:text-teal-700 py-2 px-4 rounded-md border border-teal-500 hover:border-teal-600'
                            >
                                Cancel
                            </button>
                            <button
                                type='submit'
                                className='bg-teal-500 text-white py-2 px-6 rounded-md hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500'
                            >
                                Save Changes
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default EditProfile;
