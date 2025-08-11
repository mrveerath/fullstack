import React from "react";
import { motion } from "framer-motion";
import { FaCalendar, FaComment, FaEye, FaHeart } from "react-icons/fa";
import { PiDotsThreeOutlineVerticalFill } from "react-icons/pi";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearBlogComments } from "../../../Redux/BlogCommentsSlice";
import { getPost } from "../../../Redux/BlogSlice";

function BComp({ singleBlog }) {

const dispatch = useDispatch()
  const navigate = useNavigate();
  
      const tag = String(singleBlog.tags).split(",")[0];
  
      function handleOnClick() {
          dispatch(clearBlogComments())
          dispatch(getPost(singleBlog._id));
          navigate(`/Blog/${singleBlog._id}`);
      }


  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col md:flex-row gap-8 bg-white p-6 rounded-lg shadow-lg items-center w-full"
    >
      {/* Left Section */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-6 w-full md:w-3/4"
      >
        {/* Author and Category */}
        <div className="flex justify-between items-center gap-4">
          {/* Author Details */}
          <div className="flex items-center gap-4">
            <img
              className="h-12 w-12 rounded-full border-2 border-teal-500 object-cover"
              src={singleBlog.author.avatar.url}
              alt={singleBlog.author.fullName}
            />
            <div>
              <h1 className="text-lg font-bold text-gray-800">{singleBlog.author.fullName}</h1>
              <h2 className="text-sm text-gray-500">{singleBlog.author.profession}</h2>
            </div>
          </div>
          {/* Category */}
          <div className="flex items-center gap-4">
            <div className="py-2 px-4 text-sm bg-teal-500 text-white rounded-md cursor-pointer hover:bg-teal-600 transition">
              {tag}
            </div>
            <PiDotsThreeOutlineVerticalFill className="text-gray-500 cursor-pointer hover:text-gray-700 transition" />
          </div>
        </div>
        {/* Title and Description */}
        <div onClick={handleOnClick} className="cursor-pointer" >
          <h1 className="text-xl font-bold text-teal-600 cursor-pointer hover:underline transition">
            {singleBlog.title}
          </h1>
          <p className="text-sm text-gray-600 mt-2 text-justify line-clamp-3">{singleBlog.description}</p>
        </div>
        {/* Footer Details */}
        <div className="flex justify-between items-center">
          {/* Date */}
          <div className="flex items-center gap-2 text-gray-500">
            <FaCalendar />
            <span>{new Date(singleBlog.createdAt).toLocaleDateString()}</span>
          </div>
          {/* Stats */}
          <div className="flex gap-4 text-gray-600">
            <div className="flex gap-1 items-center">
              <FaEye />
              <span>{singleBlog.totalViews}</span>
            </div>
            <div className="flex gap-1 items-center">
              <FaHeart />
              <span>{singleBlog.totalLikes}</span>
            </div>
            <div className="flex gap-1 items-center">
              <FaComment />
              <span>{singleBlog.totalComments}</span>
            </div>
          </div>
        </div>
      </motion.div>
      {/* Thumbnail */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full md:w-1/4 h-40 md:h-60 hidden md:block"
      >
        <img
          className="h-full w-full object-cover rounded-lg shadow"
          src={singleBlog.thumbnail.url}
          alt={singleBlog.title}
        />
      </motion.div>
    </motion.div>
  );
}

export default BComp;
