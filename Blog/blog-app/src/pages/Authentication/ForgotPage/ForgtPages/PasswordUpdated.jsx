import React from 'react'
import { Link } from 'react-router-dom'
function PasswordUpdated() {
    return (
        <div className='w-full'>
            <p className='text-white mb-5 text-md p-4'>Your password has been updated successfully. Please Login To Proceed</p>
            <Link to={"authentication/login"} className=' text-center border-2 px-16 w-full font-bold border-white rounded-full bg-teal-500 text-white p-2 hover:bg-teal-700 transition duration-300'>Login</Link>
        </div>
    )
}

export default PasswordUpdated