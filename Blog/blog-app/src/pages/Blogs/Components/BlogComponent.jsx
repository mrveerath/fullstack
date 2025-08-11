import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaComment, FaEye, FaHeart } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { getPost } from '../../../Redux/BlogSlice';
import { clearBlogComments } from '../../../Redux/BlogCommentsSlice';

function BlogComponent({ blog }) {
    const dispatch = useDispatch()
    const { _id, title, thumbnail, totalViews, totalLikes, totalComments, tags } = blog;
    const { fullName, profession, avatar } = blog.author;
    const navigate = useNavigate();

    const tag = String(tags).split(",")[0];

    function handleOnClick() {
        dispatch(clearBlogComments())
        dispatch(getPost(_id));
        navigate(`/Blog/${_id}`);
    }

    return (
        <motion.div
            className="max-w-md relative h-fit shadow-lg rounded-lg bg-white overflow-hidden transition-all hover:shadow-xl hover:scale-[1.02]"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
        >
            {/* Blog Header */}


            {/* Blog Thumbnail */}
            <motion.img
                src={thumbnail.url}
                alt={title}
                className="w-full h-64 object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
            />
            <div className="p-4">
                <motion.h1
                    onClick={handleOnClick}
                    className="text-2xl font-bold text-teal-500 cursor-pointer hover:underline transition-all"
                    whileHover={{ color: "#14B8A6" }}
                >
                    {title}
                </motion.h1>
            </div>

            {/* Blog Stats */}
            <motion.div
                className="flex justify-around items-center px-6 py-4 bg-gray-50 border-t border-gray-200"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
            >
                <div className="flex items-center space-x-2">
                    <FaEye className="text-teal-400" />
                    <span className="text-sm">{totalViews}</span>
                </div>
                <div className="flex items-center space-x-2">
                    <FaHeart className="text-red-500" />
                    <span className="text-sm">{totalLikes}</span>
                </div>
                <div className="flex items-center space-x-2">
                    <FaComment className="text-blue-400" />
                    <span className="text-sm">{totalComments}</span>
                </div>
            </motion.div>


            {/* Blog Header */}
            <div className="flex cursor-pointer absolute top-0 w-full items-center justify-between px-6 py-4 ">
                <div className="flex group items-center bg-white  rounded-full space-x-3">
                    <img
                        src={avatar.url}
                        alt={fullName}
                        className="h-12 w-12 object-cover rounded-full border-2 border-teal-500"
                    />
                    <div className='hidden group-hover:flex pr-4 flex-col'>
                        <h5 className="text-teal-500 text-lg font-semibold">{fullName}</h5>
                        <p className="text-sm text-gray-800">{profession}</p>
                    </div>
                </div>
                <motion.span
                    className="px-3 py-1 text-md font-bold text-white bg-teal-500 rounded-full shadow hover:shadow-md hover:scale-105 transition-transform"
                >
                    {tag}
                </motion.span>
            </div>
        </motion.div>
    );
}

export default BlogComponent;
