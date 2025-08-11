import React, { useRef, useEffect } from 'react';
import { FcAddImage } from 'react-icons/fc';

function ImagePicker({ name, image, onImageChange }) {
    const imageRef = useRef(null);

    const handlePicker = () => {
        imageRef.current.click();
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            onImageChange(file);
        }
    };

    const handleEnterClick = (event) => {
        if (event.key === "Enter") {
            handlePicker();
        }
    };

    const imagePreview = image instanceof File ? URL.createObjectURL(image) : image;

    useEffect(() => {
        return () => {
            if (image instanceof File) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [image]);

    return (
        <div className="flex flex-col items-center">
            <div
                onKeyDown={handleEnterClick}
                tabIndex={0}
                onClick={handlePicker}
                className="cursor-pointer focus-visible:border-teal-500 focus-visible:ring-8 focus:outline-none h-32 w-32 overflow-hidden rounded-full border-4 border-white flex items-center justify-center"
                aria-label="Select an image"
                role="button"
            >
                <input
                    type="file"
                    onChange={handleImageChange}
                    className="hidden"
                    ref={imageRef}
                    name={name}
                    id={name}
                />

                {imagePreview ? (
                    <img
                        src={imagePreview}
                        className="h-32 w-32 object-cover"
                        alt="Profile"
                    />
                ) : (
                    <FcAddImage size={64} className="text-teal-500" />
                )}
            </div>
        </div>
    );
}

export default ImagePicker;
