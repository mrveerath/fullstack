import React from 'react';
import { useSelector } from 'react-redux';

const AddComment = ({ type, comment, setComment, onSubmit, }) => {
  const handleSubmit = () => {
    onSubmit(comment);
  };
  const handleOnReply = () => {}

  const { authentication } = useSelector((state) => state.user);

  return (
    <div className="flex flex-col md:flex-row items-start gap-4 bg-white  rounded-lg">
      <img
        className="h-10 w-10 md:h-16 md:w-16 rounded-full object-cover"
        src={authentication?.userDetail.avatar.url}
        alt={authentication?.userDetail.fullName}
      />
      <div className="flex-1 w-full">
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-teal-500 placeholder-gray-500"
          rows="4"
          placeholder="Write your comment..."
        />
        <div className="flex justify-end mt-4">
          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-teal-500 text-white font-medium rounded-lg shadow-md hover:bg-teal-600 transition duration-300 focus:outline-none focus:ring-2 focus:ring-teal-400"
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddComment;
