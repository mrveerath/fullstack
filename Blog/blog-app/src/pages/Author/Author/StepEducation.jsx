import React, { useEffect, useState } from 'react';
import { educationSchema } from '../../../Utilities/validation';
import Education from './components/Education';
import { useAuthentication } from '../../../contexts/AuthenticationContext';
import { useDispatch, useSelector } from 'react-redux';
import { addQualification, deleteQualification } from '../../../Redux/AuthorFormStoreSlice';
import { useNavigate } from 'react-router-dom';

function StepEducation() {
    const { user } = useAuthentication();
    const qualifications = useSelector((state) => state.qualifications.qualifications || []); // Ensure qualifications is an array
    const dispatch = useDispatch();
    const [errors, setErrors] = useState({});
    const navigate = useNavigate()
    const [educationFormData, setEducationFormData] = useState({
        id: Date.now(),
        degree: '',
        institution: '',
        year: '',
        description: '',
    });

    // Validate and move to the next step
    const handleSubmit = () => {
        try {
            educationSchema.parse({ educations: qualifications }); // Validate the entire qualifications data
            console.log(qualifications);
            // Perform navigation or any other actions upon successful validation
        } catch (err) {
            setErrors(err.formErrors?.fieldErrors || {});
        }
    };

    // Add new education entry
    const handleEducationSubmit = (event) => {
        event.preventDefault();
        try {
            dispatch(addQualification(educationFormData)); // Dispatch the action to add the qualification
            setEducationFormData({ id: Date.now(), degree: '', institution: '', year: '', description: '' }); // Reset form
            setErrors({});
            navigate(`/author/setupProfile/${user._id}/setSocialMediaLinks`)
        } catch (err) {
            setErrors(err.formErrors?.fieldErrors || {});
        }
    };

    // Handle form input changes
    const handleChange = (event) => {
        const { name, value } = event.target;
        setEducationFormData((prevData) => ({ ...prevData, [name]: value }));
        setErrors((prevErrors) => ({ ...prevErrors, [name]: undefined }));
    };

    return (
        <div className="max-w-lg w-full mx-auto bg-white shadow-lg rounded-lg p-6 space-y-6">
            <h3 className="text-teal-600 text-2xl font-bold text-center">Education</h3>
            <p className="text-gray-600 text-center">
                Add your educational details. Include degree, institution, year of completion, and an optional description.
            </p>

            {/* Render Education List */}
            {(qualifications || []).map((edu) => (
                <Education key={edu.id} qualification={edu} />
            ))}

            {/* Add Education Form */}
            <form onSubmit={handleEducationSubmit} className="space-y-4">
                <div>
                    <label htmlFor="degree" className="block font-bold text-teal-500 mb-1">Degree</label>
                    <input
                        type="text"
                        name="degree"
                        value={educationFormData.degree}
                        onChange={handleChange}
                        className="p-2 border rounded w-full"
                    />
                    {errors.degree && <p className="text-red-500 text-sm">{errors.degree}</p>}
                </div>

                <div>
                    <label htmlFor="institution" className="block font-bold text-teal-500 mb-1">Institution</label>
                    <input
                        type="text"
                        name="institution"
                        value={educationFormData.institution}
                        onChange={handleChange}
                        className="p-2 border rounded w-full"
                    />
                    {errors.institution && <p className="text-red-500 text-sm">{errors.institution}</p>}
                </div>

                <div>
                    <label htmlFor="year" className="block font-bold text-teal-500 mb-1">Year of Completion</label>
                    <input
                        type="number"
                        name="year"
                        value={educationFormData.year}
                        onChange={handleChange}
                        className="p-2 border rounded w-full"
                    />
                    {errors.year && <p className="text-red-500 text-sm">{errors.year}</p>}
                </div>

                <div>
                    <label htmlFor="description" className="block font-bold text-teal-500 mb-1">Description (optional)</label>
                    <textarea
                        name="description"
                        value={educationFormData.description}
                        onChange={handleChange}
                        className="p-2 border rounded w-full"
                    />
                    {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}
                </div>

                <button
                    type="submit"
                    className="w-full bg-teal-500 text-white font-bold rounded-full p-2 hover:bg-teal-600 transition"
                >
                    Add Education
                </button>
            </form>

            <div className="flex gap-4 mt-4">
                <button
                    onClick={() => navigate(-1)}
                    className="w-full bg-gray-100 text-teal-500 font-bold py-2 rounded hover:bg-teal-600 hover:text-white transition"
                >
                    Back
                </button>
                <button
                    onClick={handleSubmit}
                    className="w-full bg-teal-500 text-white font-bold py-2 rounded hover:bg-teal-600 transition"
                >
                    Next
                </button>
            </div>
        </div>
    );
}

export default StepEducation;
