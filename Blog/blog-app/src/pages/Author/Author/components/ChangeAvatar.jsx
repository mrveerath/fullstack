import React, { useEffect, useState } from 'react';
import ImagePicker from '../../../../Components/ImagePicker';
import { FaUpload } from 'react-icons/fa';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ChangeImage } from '../../../../Api/ImageApi';
import { useAuthentication } from '../../../../contexts/AuthenticationContext';

function UpdateImage() {
    const navigate = useNavigate();
    const { imageId } = useParams()
    const [profileImages, setProfileImages] = useState(null);
    const [buttonStatus, setStatus] = useState("Update");
    const { updateAvatar, updateCoverImage } = useAuthentication();
    const [setupType, setSetupType] = useState("");
    const location = useLocation();

    useEffect(() => {
        setSetupType(location.pathname.includes("ChangeAvatar") ? "Avatar" : "Cover");
    }, [location]);

    // Handle image change and API call
    const handleChangeImage = async () => {
        if (!profileImages) return; // Safeguard for no image selected

        const formData = new FormData();
        formData.append('image', profileImages);

        try {
            setStatus("Updating...");
            const changedImage = await ChangeImage(formData, imageId);

            if (changedImage && setupType === "Avatar") {
                updateAvatar(changedImage.Data.url);
            }
            if (changedImage && setupType === "Cover") {
                updateCoverImage(changedImage.Data.url);
            }
            navigate(-1);
        } catch (error) {
            setStatus("Failed To Update");
            console.error("Error:", error);
            alert("Failed to upload the image. Please try again.");
        }
    };

    const onImageChange = (data) => {
        setProfileImages(data);
    };

    return (
        <div className="fixed inset-0 flex justify-center items-center p-8 flex-col bg-gray-900 bg-opacity-50 z-50">
            <div className="bg-white p-8 relative rounded-md">
                <button
                    onClick={() => navigate(-1)}
                    className="absolute top-0 right-0 bg-red-500 h-10 w-10 flex items-center justify-center text-white rounded-md"
                >
                    X
                </button>
                <h1 className="text-3xl font-bold text-teal-500 mb-6">Update Your {setupType} Image</h1>

                {/* Image Picker */}
                <div className="flex flex-col items-center">
                    <div className="border-teal-500 text-white p-2 rounded-full cursor-pointer">
                        <ImagePicker
                            name="Profile"
                            image={profileImages}
                            onImageChange={onImageChange}
                        />
                    </div>
                    <p className="text-lg text-gray-600 mb-6">Choose a new {setupType} image</p>
                </div>

                {/* Change Button */}
                <button
                    onClick={handleChangeImage}
                    disabled={!profileImages}
                    className={`w-full flex items-center justify-center bg-teal-500 text-white font-semibold py-2 px-6 rounded-md shadow-lg hover:bg-teal-600 transition-all focus:outline-none focus:ring-2 focus:ring-teal-300 ${!profileImages ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    <FaUpload className="mr-2" /> {buttonStatus}
                </button>
            </div>
        </div>
    );
}

export default UpdateImage;
