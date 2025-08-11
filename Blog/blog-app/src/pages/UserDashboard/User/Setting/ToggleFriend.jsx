import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

function ToggleFriend({ authorId }) {
  const { authentication } = useSelector((state) => state.user);
  const dispatch = useDispatch()
  // User statuses
  const isRequestedToMe = authentication.userDetail.requestedToMe.includes(authorId);
  const isFollowing = authentication.userDetail.following.includes(authorId);
  const isFriends = authentication.userDetail.friends.includes(authorId);

  const handleAcceptRequest = () => {}
  const handleCancelFriendRequest = () =>{}
  const handleAddFriendRequest = () =>{
    dispatch(addFriendRequest(authorId))
  }

  return (
    <div className="flex items-center justify-center mt-4">
      {isRequestedToMe && (
        <button
          onClick={handleAcceptRequest}
          className="text-white text-sm md:text-lg py-2 px-4 rounded bg-green-500 hover:bg-green-400"
        >
          Accept Request
        </button>
      )}
      {isFollowing && (
        <button
          onClick={handleCancelFriendRequest}
          className="text-white text-sm md:text-lg py-2 px-4 rounded bg-red-500 hover:bg-red-400"
        >
          Cancel Friend Request 
        </button>
      )}
      {isFriends && (
        <button
          onClick={handleAddFriendRequest}
          className="text-white text-sm md:text-lg py-2 px-4 rounded bg-blue-500 hover:bg-blue-400"
        >
          Add Friend
        </button>
      )}
    </div>
  );
}

export default ToggleFriend;
