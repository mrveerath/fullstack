import React, { useState } from "react";
import { FaHeart, FaReply, FaEdit, FaTrash } from "react-icons/fa";
import AddComment from "./AddComment";
import { useDispatch, useSelector } from "react-redux";
import { FaRegHeart } from "react-icons/fa6";
import { addReplies, deleteReplies, toggleLikeReplies, updateReplies } from "../../../Redux/BlogCommentReplySlice";
import { decreaseReplyCount } from "../../../Redux/BlogCommentsSlice";
function Reply({ comment }) {
  const {authentication} = useSelector((state) => state.user)
  const [replyText, setReplyText] = useState(comment.replyText);
  const [isEditing, setIsEditing] = useState(false);
  const [isReplying, setIsReplying] = useState(false);
  const [newReply, setNewReply] = useState("");
  const dispatch = useDispatch()
  const handleLike = () => {
    dispatch(toggleLikeReplies(comment._id))
  };

  const handleUpdateReply = () => {
    console.log("Updated Reply:", replyText);
    dispatch(updateReplies({replyId:comment._id,replyText:replyText}))
    setIsEditing(false);
  };
  const handleDeleteReply = () => {
    dispatch(deleteReplies(comment._id))
    dispatch(decreaseReplyCount({commentId:comment.parentComment}));
    console.log("Deleted Reply:", comment._id);
  };

  const addReply = () => {
    if (newReply.trim()) {
      dispatch(addReplies({reply:newReply,commentId:comment._id} ));
    }
    setNewReply("");
    setIsReplying(false);
  };
  return (
    <div className="flex items-start space-x-4 p-4 rounded-lg bg-white">
      {/* User Avatar */}
      <div className="flex-shrink-0">
        <img
          className="w-10 h-10 rounded-full object-cover"
          src={comment.replyByUserDetail.avatar.url}
          alt={comment.replyByUserDetail.fullName}
        />
      </div>

      {/* Reply Content */}
      <div className="flex-1">
        {/* Header */}
        <div className="flex items-center justify-start gap-4">
            <h1 className="font-semibold text-gray-800">
              {comment.replyByUserDetail.fullName}
            </h1>
            <h2 className="text-sm text-gray-500">{String(comment.replyUserType).toUpperCase()}</h2>
            <span className="text-gray-500 text-xs">
              {
                comment.replyUserAuthenticationId === authentication._id && (
                  <span className="text-xs px-2 py-1 bg-teal-500 text-white rounded">
                    You
                  </span>
                )
              }
            </span>
        </div>

        {/* Reply Text */}
        <textarea
          className={`resize-none mt-4 outline-none border-none bg-transparent w-full border rounded-md text-gray-700 ${
            isEditing ? "border-blue-500 focus:ring-blue-500" : "border-gray-300"
          }`}
          value={replyText}
          name="reply"
          id="reply"
          onChange={(e) => setReplyText(e.target.value)}
          disabled={!isEditing}
        ></textarea>

        {/* Action Buttons */}
        <div className="flex items-center justify-start gap-4">
          {/* Editing Buttons */}
          {isEditing && (
            <>
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateReply}
                className="px-4 py-1 bg-green-500 text-white rounded-md hover:bg-green-600 transition"
              >
                Save
              </button>
            </>
          )}
          {/* Default Actions */}
          {!isEditing && (
            <>
              <button
                onClick={handleLike}
                className="flex items-center space-x-1 text-gray-500 hover:text-red-500 transition"
              >
                {
                 comment?.likes?.includes(authentication._id) ? <FaHeart className="text-red-500" /> : <FaRegHeart /> 
                }
                <span>{comment.likes.length}</span> 
                <span>Likes</span>
              </button>
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center space-x-1 text-gray-500 hover:text-green-500 transition"
              >
                <FaEdit />
                <span>Edit</span>
              </button>
              <button
                onClick={handleDeleteReply}
                className="flex items-center space-x-1 text-gray-500 hover:text-red-500 transition"
              >
                <FaTrash />
                <span>Delete</span>
              </button>
              <button
                onClick={() => setIsReplying(!isReplying)}
                className="flex items-center space-x-1 text-gray-500 hover:text-blue-500 transition"
              >
                <FaReply />
                <span>Reply</span>
              </button>
            </>
          )}
        </div>

        {/* Reply to Reply */}
        {isReplying && (
            <AddComment
            comment={newReply}
            setComment={setNewReply}
            type={"reply"}
            onSubmit={addReply}
             />
        )}
      </div>
    </div>
  );
}

export default Reply;
