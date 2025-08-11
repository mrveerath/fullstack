import React, { useEffect } from 'react';
import { clearAuthState, LogoutUser } from '../Redux/UserSlice';
import { LuLogOut } from 'react-icons/lu';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

function Logout() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { isUserLoading,isUserError } = useSelector((state) => state.user);
    async function signOut() {
        dispatch(LogoutUser())
        navigate('/');
    }
    // useEffect(() => {
    //     dispatch(clearAuthState())
    // },[isUserError])

    return (
        <div className='w-full'>
            <button
                disabled={isUserLoading}
                title='Logout'
                onClick={signOut}
                className="inline-flex items-center text-center px-6 py-1 text-md font-bold text-white bg-teal-500 border border-teal-500 rounded hover:bg-teal-600 transition-colors"
            >
                <LuLogOut className='mt-[2px] mr-1 text-zinc-100' />
                <span className=' font-bold'>Logout</span>
            </button>
        </div>
    );
}

export default Logout;
