import React, { useState, useEffect } from 'react';
import { getSocialSitesName } from '../../../Api/RandomDetailApi';
import { useDispatch } from 'react-redux';

function StepSocialMediaLinks() {
    const [socialSitesName, setSocialSitesName] = useState([]);
    const { socialMediaLinks } = useSelector(state => state.socialMediaLinks);
    const dispatch = useDispatch()
    const [newLink, setNewLink] = useState({
        id: Date.now(),
        platform: '',
        url: '',
        icon: '',
    });

    useEffect(() => {
        getSocialSites();
    }, []);

    async function getSocialSites() {
        try {
            const data = await getSocialSitesName();
            setSocialSitesName(data.data);
        } catch (error) {
            console.error('Failed to fetch social sites:', error);
            alert('Unable to load social sites. Please try again later.');
        }
    }

    const handleNewLinkChange = (e) => {
        const { name, value } = e.target;
        setNewLink({
            ...newLink,
            [name]: value,
        });
        dispatch(addSocialMediaLink())
    };

    const addSocialMediaLink = () => {

    };


    return (
        <div className="transition-all duration-300 w-[400px] ease-in-out transform p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-4 text-center text-white">Social Media Links</h3>
            <div className="flex flex-col items-start space-y-3 w-full justify-start">
                {/* Displaying added social media links with icons */}
                <div className="mt-4 flex items-center justify-between gap-4 flex-wrap">
                    {socialMediaLinks?.map((link) => (
                        <h1>Hello</h1>
                    ))}
                </div>
                <div className="space-y-2 w-full">
                    <label className="block text-teal-500 font-bold" htmlFor="platforms">
                        Platform:
                    </label>
                    <select
                        id="platforms"
                        name="platform"
                        className="p-3 bg-white border w-full border-gray-300 text-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-200"
                        value={newLink.platform}
                        onChange={handleNewLinkChange}
                    >
                        <option value="">Select Platform</option>
                        {socialSitesName.length > 0
                            ? socialSitesName.map((site, index) => (
                                <option key={index} value={site.name}>
                                    {site.name}
                                </option>
                            ))
                            : <option disabled>Loading platforms...</option>}
                    </select>
                </div>
                <div className="space-y-2 w-full">
                    <label htmlFor="url" className="block text-teal-500 font-bold">
                        URL
                    </label>
                    <input
                        id="url"
                        name="url"
                        type="url"
                        className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-200"
                        value={newLink.url}
                        onChange={handleNewLinkChange}
                    />
                </div>
                <button
                    onClick={addSocialMediaLink}
                    disabled={!newLink.platform || !newLink.url}
                    className={`w-full bg-white font-bold text-teal-500 rounded-full p-2 transition duration-300 ${!newLink.platform || !newLink.url ? 'opacity-50 cursor-not-allowed' : 'hover:bg-teal-100'
                        }`}
                >
                    Add Another Social Media Link
                </button>
            </div>

            <div className="flex gap-5 justify-between mt-4">
                <button
                    onClick={prevStep}
                    className="w-full bg-zinc-100 text-teal-500 font-bold py-2 rounded hover:bg-teal-600 transition duration-200"
                >
                    Back
                </button>
                <button
                    onClick={submitForm}
                    className="w-full bg-white font-bold text-teal-500 rounded-full p-2 hover:bg-teal-100 transition duration-300"
                >
                    Submit
                </button>
            </div>
        </div>
    );
}

export default StepSocialMediaLinks;
