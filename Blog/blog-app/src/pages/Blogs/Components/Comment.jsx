import React, { useRef, useState, useCallback, useEffect } from 'react';
import AddComment from './AddComment';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEdit, FaReply, FaTrash, FaHeart } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import {
  deleteComment,
  increaseReplyCount,
  toggleLikeComment,
  updateComment
} from '../../../Redux/BlogCommentsSlice';
import { addReplies, getReplies } from '../../../Redux/BlogCommentReplySlice';
import Reply from './Reply';
import { FaRegHeart } from 'react-icons/fa6';

function Comment({ comment, type = "comment" }) {
  const { authentication } = useSelector((state) => state.user);
  const [editedComment, setEditedComment] = useState(comment.commentText);
  const { replies } = useSelector((state) => state.commentReplies);
  const [isEditing, setIsEditing] = useState(false);
  const [isReplying, setIsReplying] = useState(false);
  const [reply, setReply] = useState('');
  const mainDivRef = useRef(null);
  const dispatch = useDispatch();
  const [showReply, setShowReply] = useState(false);

  const onReply = () => {
    setIsReplying(true);
  };
  const onSave = () => {
    dispatch(updateComment({ comment: editedComment, commentId: comment._id }));
    setIsEditing(false);
  };
  const onLike = () => {
    dispatch(toggleLikeComment(comment._id));
  };
  const onDelete = () => {
    dispatch(deleteComment(comment._id));
  };
  const onEdit = () => {
    setIsEditing(true);
  };
  const handleReplySubmit = () => {
    if (reply.trim()) {
      dispatch(addReplies({ reply: reply, commentId: comment._id }));
      dispatch(increaseReplyCount({commentId: comment._id}))
      setIsReplying(false);
      setReply('');
    }
  };

  const fetchReplies = async () => {
    if (!showReply) {
      dispatch(getReplies(comment._id));
    }
    setShowReply((prev) => !prev);
  };

  const buttonVariants = {
    hover: { scale: 1.1, transition: { duration: 0.2 } },
  };

  const replyVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  };

  const handleClickOutside = useCallback(
    (event) => {
      if (mainDivRef.current && !mainDivRef.current.contains(event.target)) {
        setIsEditing(false);
        setIsReplying(false);
        setEditedComment(comment.commentText);
      }
    },
    [comment.commentText]
  );

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [handleClickOutside]);

  useEffect(() => {
    if (!isEditing) {
      setEditedComment(comment.commentText);
    }
  }, [isEditing, comment.commentText]);

  return (
    <motion.div
      ref={mainDivRef}
      className={`comment bg-white rounded-lg shadow-md p-4 mb-4 ${type === 'reply' ? 'ml-12' : ''} max-w-full`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      <div className="flex items-start">
        <img
          src={comment?.commentUserDetail?.avatar?.url || comment?.replyByUserDetail?.avatar?.url}
          alt={comment?.commentUserDetail?.fullName || comment?.replyByUserDetail?.fullName}
          className="w-12 h-12 object-cover rounded-full cursor-pointer hover:ring-2 ring-blue-500"
        />
        <div className="ml-4 flex flex-col w-full">
          <div className="flex items-center gap-4 mb-2">
            <span className="font-medium text-gray-900">
              {comment?.commentUserDetail?.fullName || comment?.replyByUserDetail?.fullName}
            </span>
            <span className="text-xs font-medium text-gray-500 uppercase">
              {String(comment?.commentUsertype || comment?.replyUserType)}
            </span>
            {comment?.authenticationId === authentication?._id && (
              <span className="text-xs px-2 py-1 bg-teal-500 text-white rounded">
                You
              </span>
            )}
          </div>
          <textarea
            className={`w-full rounded-lg bg-transparent border-none border ${isEditing ? 'border-blue-400 bg-white' : 'bg-gray-100'} resize-none focus:ring-2 focus:ring-blue-400`}
            disabled={!isEditing}
            onChange={(e) => setEditedComment(e.target.value)}
            value={editedComment}
            rows={isEditing ? 4 : 2}
          />
          <div className="mt-2 flex gap-4 text-sm text-gray-600">
            <button onClick={fetchReplies}>
              {comment.totalReplies} Replies
            </button>
            {type === 'comment' && (
              <motion.button
                onClick={onReply}
                variants={buttonVariants}
                whileHover="hover"
                className="flex items-center gap-1 text-blue-500 hover:underline"
              >
                <FaReply /> <span>Reply</span>
              </motion.button>
            )}
            <motion.button
              onClick={onLike}
              variants={buttonVariants}
              whileHover="hover"
              className="flex items-center gap-1 text-red-500 hover:underline"
            >
              {comment?.likes.includes(authentication?._id) ? <FaHeart /> : <FaRegHeart />}
              <span>{comment.likes.length}</span>
              <span>Like</span>
            </motion.button>
            {authentication?._id === comment?.authenticationId && (
              <>
                <motion.button
                  onClick={onDelete}
                  variants={buttonVariants}
                  whileHover="hover"
                  className="flex items-center gap-1 text-gray-600 hover:text-red-500"
                >
                  <FaTrash /> <span>Delete</span>
                </motion.button>
                {isEditing ? (
                  <motion.button
                    onClick={onSave}
                    variants={buttonVariants}
                    whileHover="hover"
                    className="flex items-center gap-1 text-green-500 hover:underline"
                  >
                    <FaEdit /> <span>Save</span>
                  </motion.button>
                ) : (
                  <motion.button
                    onClick={onEdit}
                    variants={buttonVariants}
                    whileHover="hover"
                    className="flex items-center gap-1 text-gray-600 hover:underline"
                  >
                    <FaEdit /> <span>Edit</span>
                  </motion.button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      <AnimatePresence>
        {isReplying && (
          <motion.div
            className="mt-4"
            variants={replyVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <AddComment
              type="reply"
              comment={reply}
              setComment={setReply}
              onSubmit={handleReplySubmit}
            />
          </motion.div>
        )}
      </AnimatePresence>
      {showReply && (
        <div className='mt-4'>
          {replies?.length > 0 ? (
            replies.map((reply) => {
              if(reply.parentComment === comment._id){
                return(
                  <motion.div
                  key={reply._id}
                  className="ml-12"
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={replyVariants}
                >
                  <Reply comment={reply} />
                </motion.div>
                )
              }
            }
          )) : (
            <p>No replies yet.</p>
          )}
        </div>
      )}
    </motion.div>
  );
}

export default Comment;
