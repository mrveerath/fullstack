import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Outlet } from 'react-router-dom'
import { getBlogs } from '../../Redux/BlogsSlice'
import { clearAuthState } from '../../Redux/UserSlice'

function Blog() {
    const dispatch = useDispatch()
    // dispatch(clearAuthState())
    return (
        <Outlet />
    )
}

export default Blog