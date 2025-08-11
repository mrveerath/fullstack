import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ImagePicker from "../../../../../Components/ImagePicker";
import { useNavigate } from "react-router-dom";
import { ChangeImage } from "../../../../../Api/ImageApi";
import { updateCover } from "../../../../../Redux/UserSlice";
import toast from "react-hot-toast";

function ChangeCover() {
  const { authentication } = useSelector((state) => state.user);
  const [image, setImage] = useState(authentication?.userDetail?.coverImage?.url);
  const navigate = useNavigate()
  const dispatch = useDispatch();

  const handleUpdateCoverImage = async () => {
    const formData = new FormData();
    formData.append("image", image);
    // Update the cover image in the database
    // ...
    try {
       const newCoverImage = await ChangeImage(formData, authentication?.userDetail?.coverImage?._id); 
       console.log(newCoverImage)
       if (newCoverImage) {
        dispatch(updateCover(newCoverImage))
        navigate(-1);
       }
    } catch (error) {
        toast.error(error.message)
        return
    }


  }

  return (
    <div className="fixed inset-0 bg-zinc-900 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-96">
        <h1 className="text-xl font-semibold text-gray-800">Change Cover</h1>
        <p className="text-gray-600 mt-2">Please select your new cover image</p>
        <div className="mt-4">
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
          onClick={handleUpdateCoverImage}
            className="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-700 transition"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChangeCover;
