import React, { useContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Paginator from '../../Components/Paginator';
import { getBlogs } from '../../Redux/BlogsSlice';
import BlogComponent from './Components/BlogComponent';
import BComp from './Components/BComp';
import { WebSocketContext } from '../../Components/WebSocket';

function Blogs() {
    const dispatch = useDispatch();
    const [pageNumber, setPageNumber] = useState(1);
    const blogs = useSelector((state) => state.blogs.blogs);
    useEffect(() => {
        if (!blogs.length && !blogs) {
            let blogType = {
                page: 1,
                limit: 10,
                sort: "random"
            }
            dispatch(getBlogs(blogType))
        }
    }, [])
    useEffect(() => {
        dispatch(getBlogs(pageNumber));
    }, [dispatch, pageNumber]);

    const handleOnClick = (index) => {
        console.log(index);
        setPageNumber(index);
    };

    return (
        <div className='py-6 h-full px-4 md:px-24 w-full'>
            <div className='flex flex-col gap-10'>
                {Array.isArray(blogs) && blogs.map((blog, index) => (
                    // <BlogComponent blog={blog} key={index} />
                    <BComp singleBlog={blog} key={index} />
                ))}
            </div>
            <Paginator onClick={handleOnClick} />
        </div>
    );
}

export default Blogs;
