import React from "react";
import { AiOutlineUserAdd, AiOutlineUserDelete } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { toggleFollow } from "../../../../Redux/UserSlice";

function ToggleFollow({ authorId }) {
    const { authentication } = useSelector((state) => state.user);
    const isFollowing = authentication.userDetail.following.includes(authorId);
    const dispatch = useDispatch()
    const handleToggleFollow = () => {
        dispatch(toggleFollow(authorId))
    }
    return (
        <button
        onClick={handleToggleFollow}
            className={`flex items-center justify-center gap-2 py-2 px-4 rounded-lg transition-all duration-300
                ${isFollowing ? "bg-red-500 hover:bg-red-600" : "bg-teal-500 hover:bg-teal-600"}
                text-white text-sm md:text-base lg:text-lg shadow-lg`}
        >
            {isFollowing ? (
                <>
                    <AiOutlineUserDelete className="text-lg md:text-xl" />
                    <span className="hidden sm:inline">Unfollow</span>
                </>
            ) : (
                <>
                    <AiOutlineUserAdd className="text-lg md:text-xl" />
                    <span className="hidden sm:inline">Follow</span>
                </>
            )}
        </button>
    );
}

export default ToggleFollow;
