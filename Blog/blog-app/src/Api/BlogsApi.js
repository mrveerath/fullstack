
const BASE_URL = 'http://localhost:2000/api/v1/';

export const postBlog = async (blogData) => {
    try {
        const accessToken = document.cookie.split('; ').find(row => row.startsWith('accessToken=')).split('=')[1];
        const response = await fetch(`${BASE_URL}Blogs/CreateBlog`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${accessToken}`
            },
            body: blogData
        });

        if (!response.ok) {
            throw new Error('Error posting blog');
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error posting blog:', error);
        throw error;
    }
};
export const getAllBlogs = async (page) => {
    try {
        const response = await fetch(`${BASE_URL}Blogs/GetBlogs?page=${page}`)
        if (!response.ok) {
            throw new Error("Can't Find The Responses")
        }
        const data = await response.json()
        return data
    } catch (error) {
        throw new Error(error)
    }
}
export const getBlog = async (blogId) => {
    try {
        const response = await fetch(`${BASE_URL}Blogs/GetBlog/${blogId}`)
        if (!response.ok) {
            throw new Error("Failed To Get Response")
        }
        const data = await response.json()
        return data
    } catch (error) {
        throw new Error(error)
    }
}

