import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import ImagePicker from "../../../../../Components/ImagePicker";
import { ChangeImage } from "../../../../../Api/ImageApi";
import toast from "react-hot-toast";
import { updateAvatar } from "../../../../../Redux/UserSlice";

/**
 * @function ChangeAvatar
 * @description A page for changing the user's profile picture
 * @returns A JSX element representing the page
 * @example
 * <ChangeAvatar />
 */
function ChangeAvatar() {
  const { authentication } = useSelector((state) => state.user);
  const [image, setImage] = useState(authentication.userDetail.avatar.url);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChangeAvatar = async () => {
    const formData = new FormData();
    formData.append("image", image);
    // Update the avatar in the database
    // ...
    try {
      const newAvatar = await ChangeImage(formData, authentication.userDetail.avatar._id);
      if (newAvatar) {
        dispatch(updateAvatar(newAvatar));
        navigate(-1);
      }
    } catch (error) {
      toast.error(error.message);
      return;
    }
  };

  return (
    <div className="fixed inset-0 bg-zinc-900 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-96 border-t-8 border-teal-500">
        <h1 className="text-3xl font-bold text-center text-teal-500">Change Avatar</h1>
        <p className="text-gray-600 mt-2 text-sm text-center">Please select your new profile picture</p>
        
        <div className="mt-4 ">
          <ImagePicker name="Profile Picture" image={image} onImageChange={setImage} />
        </div>

        <div className="mt-6 flex justify-between space-x-2">
          <button
            className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
          <button
          onClick={handleChangeAvatar}
            className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChangeAvatar;
