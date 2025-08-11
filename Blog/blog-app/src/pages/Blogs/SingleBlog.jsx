import React, { useEffect, useRef, useState, useCallback } from 'react';
import Content from './Components/Content';
import { motion } from 'framer-motion';
import { FaComment, FaEdit, FaHeart, FaRegHeart, FaShare, FaTrash, FaUserPlus, FaUsers } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import Comments from './Components/Comments';
import { clearBlogComments, getComments } from '../../Redux/BlogCommentsSlice';
import { addViewsPost, clearBlog, getPost, toggleLikes } from '../../Redux/BlogSlice';
import { useNavigate, useParams } from 'react-router-dom';
import { clearReplyState } from '../../Redux/BlogCommentReplySlice';
import ToggleFollow from '../UserDashboard/User/Setting/ToggleFollow';
import { createObserver } from '../../Hooks/useObserver';
import toast from 'react-hot-toast';

function SingleBlog() {
    const { authentication } = useSelector((state) => state.user);
    const commentsSectionRef = useRef(null);
    const viewRef = useRef(null);
    const dispatch = useDispatch();
    const { singlePost } = useSelector((state) => state.post);
    const { blogs } = useSelector((state) => state.blogs);
    const navigate = useNavigate();
    const post = useParams();
    const [isCommentLoaded, setIsCommentLoaded] = useState(false);
    const fetchComments = useCallback(
        async (id) => {
            dispatch(getComments(id));
        },
        [dispatch]
    );

    useEffect(() => {
        let observer;
        if (commentsSectionRef.current) {
            observer = createObserver(
                commentsSectionRef.current,
                () => {
                    if (!isCommentLoaded) {
                        fetchComments(post.blogId);
                        setIsCommentLoaded(true);
                    }
                }
            );
        }
        return () => observer?.disconnect();
    }, [fetchComments, isCommentLoaded, post.blogId]);

    useEffect(() => {
        let observer;
        if (viewRef.current && singlePost) {
            observer = createObserver(
                viewRef.current,
                () => {
                    if (!singlePost.views.includes(authentication?._id)) {
                        handleAddViews();
                    }
                }
            );
        }
        return () => observer?.disconnect();
    }, [singlePost, authentication]);

    const handleAddViews = () => {
        if (!authentication) {
            return toast.error("Please Login")
        }
        dispatch(addViewsPost(singlePost?._id));
    };

    const handleSuggestionClick = async (_id) => {
        dispatch(getPost(_id));
        dispatch(clearReplyState());
        setIsCommentLoaded(false);
        dispatch(clearBlogComments());
        navigate(`/Blog/${_id}`);
    };

    const handleLikePost = () => {
        if (!authentication) {
            return toast.error("Please Login To Like The Post")
        }
        dispatch(toggleLikes(singlePost._id));
    };

    if (!singlePost) {
        return (
            <motion.div
                className="flex items-center justify-center h-screen text-3xl font-bold text-red-500"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                Blog not found
            </motion.div>
        );
    }

    const handleDeletePost = () => {
        console.log("Deleting....!");
    }

    const liked = singlePost?.likes?.includes(authentication?._id);

    return (
        <motion.main
            className="py-6 px-4 flex flex-col lg:flex-row gap-8 w-full md:px-24"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
        >
            <div className="lg:w-3/4 w-full">
                <div className="mt-4">
                    <motion.h1
                        className="text-teal-500 font-bold text-2xl md:text-3xl"
                        whileHover={{ scale: 1.1 }}
                    >
                        {singlePost.title}
                    </motion.h1>
                </div>

                <hr className="border-2 mt-4 w-full" />
                <div className="mt-4">
                    <div className="flex flex-col md:flex-row w-full items-center justify-between">
                        <div className="flex gap-6 items-center">
                            <motion.img
                                className="h-16 w-16 object-cover border-4 border-teal-500 rounded-full"
                                src={singlePost.author?.avatar?.url || ''}
                                alt={singlePost.author?.fullName || 'Author'}
                                whileHover={{ scale: 1.1 }}
                            />
                            <span>
                                <motion.h2
                                    className="text-xl md:text-2xl font-bold text-teal-500"
                                    whileHover={{ scale: 1.1 }}
                                >
                                    {singlePost.author?.fullName}
                                </motion.h2>
                                <p className="text-gray-600 text-sm md:text-lg font-medium">
                                    {singlePost.author?.profession || 'Unknown Profession'}
                                </p>
                            </span>
                        </div>
                        <div className="flex gap-6 items-center">
                            <span className="flex flex-wrap gap-4 items-center mt-4 lg:mt-0">
                                <motion.span
                                    className="text-sm md:text-lg text-gray-600"
                                    whileHover={{ color: '#14B8A6' }}
                                >
                                    {new Date(singlePost.createdAt).toLocaleDateString()}
                                </motion.span>
                                {singlePost.tags?.split(',').map((tag, index) => (
                                    <motion.span
                                        className="bg-teal-500 text-white font-bold p-2 rounded text-sm md:text-base"
                                        key={index}
                                        whileHover={{ scale: 1.1 }}
                                    >
                                        {tag}
                                    </motion.span>
                                ))}
                            </span>
                        </div>
                    </div>
                </div>

                <hr className="border-2 mt-4 w-full" />
                <div className="flex flex-wrap items-center justify-between mt-4">
                    <div className="flex gap-4 items-center cursor-pointer">
                        <span className="flex items-center justify-center gap-4 border p-2 w-fit text-sm md:text-xl font-bold">
                            <FaUsers />
                            <span>{singlePost.totalViews}</span>
                        </span>
                        <span
                            onClick={handleLikePost}
                            className="flex items-center justify-center gap-4 border p-2 w-fit text-sm md:text-xl font-bold"
                        >
                            {liked ? (
                                <FaHeart className="text-red-500" />
                            ) : (
                                <FaRegHeart className="text-gray-600" />
                            )}
                            <span>{singlePost.totalLikes}</span>
                        </span>
                        <span className="flex items-center justify-center gap-4 border p-2 w-fit text-sm md:text-xl font-bold">
                            <FaComment />
                            <span>{singlePost.totalComments}</span>
                        </span>
                        <span className="flex items-center justify-center gap-4 border p-2 w-fit text-sm md:text-xl font-bold">
                            <FaShare />
                            <span>{singlePost.totalShares || 0}</span>
                        </span>
                    </div>
                    {
                        authentication?.userType === 'author' &&
                        authentication?.userDetail._id !== singlePost.author?._id && (
                            <button className="flex bg-teal-500 text-sm md:text-xl text-white p-2 items-center justify-center gap-4 mt-4 lg:mt-0">
                                <FaUserPlus />
                                Add Friend
                            </button>
                        )
                    }
                    {
                        authentication?.userType === 'reader' &&
                        authentication?.userDetail._id !== singlePost.author?._id && (
                            <ToggleFollow authorId={singlePost.author.authenticationId} />
                        )
                    }
                    {
                        authentication?.userDetail._id === singlePost.author?._id && (
                            <div className='flex gap-4'>
                                <button 
                                className=' h-10 w-10 bg-teal-500 rounded text-white flex items-center justify-center'
                                ><FaEdit /></button>
                                <button 
                                onClick={handleDeletePost} className=' h-10 w-10 bg-red-500 rounded text-white flex items-center justify-center'><FaTrash /></button>
                            </div>
                        )
                    }
                </div>

                <hr className="border-2 mt-4 w-full" />
                <div className="mt-8">
                    <motion.div
                        className="flex flex-col items-center justify-center gap-8"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        <motion.img
                            className="w-full lg:w-2/3 h-auto"
                            src={singlePost.thumbnail?.url}
                            alt={singlePost.title || 'No Title'}
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.5 }}
                        />
                        <motion.p
                            ref={viewRef}
                            className="text-center text-base text-md md:text-lg text-gray-600 lg:text-xl"
                            whileHover={{ scale: 1.1 }}
                        >
                            {singlePost.description}
                        </motion.p>
                    </motion.div>
                </div>
                <hr className="border-2 mt-4 w-full" />
                <div className="mt-4">
                    <motion.h2
                        className="text-xl md:text-2xl font-bold text-teal-500"
                        whileHover={{ scale: 1.1 }}
                    >
                        Content
                    </motion.h2>
                    <hr className="border-2 mt-4 w-full" />
                    <Content content={singlePost.content} />
                </div>
                <hr className="border-2 mt-4 w-full" />

                <div ref={commentsSectionRef} className="mt-4">
                    <motion.h2
                        className="text-xl md:text-2xl font-bold text-teal-500"
                        whileHover={{ scale: 1.1 }}
                    >
                        Comments
                    </motion.h2>
                    <hr className="border-2 mt-4 w-full" />
                    <Comments postId={singlePost._id} />
                </div>
            </div>

            <div className="lg:w-1/4 w-full mt-8 lg:mt-0">
                <h1 className="font-bold text-center text-lg md:text-2xl">Suggested For You</h1>
                <hr className="border-2 mt-4 w-full" />
                <div className="flex flex-col gap-4 mt-4">
                    {(!Array.isArray(blogs) || blogs.length === 0) ? (
                        <p className="text-center text-gray-500">No suggestions available.</p>
                    ) : (
                        blogs.map((blog) => {
                            const isCurrentBlog = blog._id === singlePost._id;
                            return (
                                <span
                                    onClick={() => handleSuggestionClick(blog._id)}
                                    className={`p-3 border-b text-sm md:text-base overflow-hidden ${isCurrentBlog ? "font-bold text-teal-500 relative" : "hover:text-blue-500"
                                        }`}
                                    key={blog._id}
                                >
                                    {isCurrentBlog && <span className="h-5 w-5 absolute bg-teal-500 -right-2 rotate-45 -translate-y-1/2 top-1/2"></span>}
                                    {blog.title}
                                </span>
                            );
                        })
                    )}
                </div>
            </div>
        </motion.main>
    );
}

export default React.memo(SingleBlog);
