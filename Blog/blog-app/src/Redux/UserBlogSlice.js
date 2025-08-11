import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAccessToken } from "./UserSlice";

const BASE_URL = 'http://localhost:2000/api/v1/';

export const postBlog = createAsyncThunk(
    'blogs/postBlog', 
    async (blogData, { rejectWithValue }) => {
    try {
        const accessToken =await getAccessToken()
        const response = await fetch(`${BASE_URL}Blogs/CreateBlog`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(blogData)
        });

        if (!response.ok) {
            throw new Error('Error posting blog');
        }

        const data = await response.json();
        return data.Data
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

export const updateBlog = createAsyncThunk(
    'blogs/updateBlog', 
    async (blogData, { rejectWithValue }) => {
    try {
        const accessToken = await getAccessToken()
        const response = await fetch(`${BASE_URL}Blogs/UpdateBlog`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(blogData)
        });

        if (!response.ok) {
            throw new Error('Error updating blog');
        }

        const data = await response.json();
        return data.Data
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

export const deleteBlog = createAsyncThunk(
    'blogs/deleteBlog', 
    async (blogId, { rejectWithValue }) => {
    try {
        const accessToken = await getAccessToken()
        const response = await fetch(`${BASE_URL}Blogs/DeleteBlog/${blogId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${accessToken}`
            }
        });

        if (!response.ok) {
            throw new Error('Error deleting blog');
        }

        return blogId;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

export const getAllBlogs = createAsyncThunk(
    'blogs/getAllBlogs',
     async (userId, { rejectWithValue }) => {
    try {
        const accessToken =  await getAccessToken()
        const response = await fetch(`${BASE_URL}Blogs/GetAllBlogs/${userId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${accessToken}`
            }
        });

        if (!response.ok) {
            throw new Error('Error fetching blogs');
        }

        const data = await response.json();
        return data;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

export const toggleBlogStatus = createAsyncThunk(
    'blogs/toggleBlogStatus',
     async (blogStatus, { rejectWithValue }) => {
    try {
        const accessToken = await getAccessToken()
        const response = await fetch(`${BASE_URL}Blogs/ToggleBlogStatus`, {
            method: 'PATCH',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(blogStatus)
        });

        if (!response.ok) {
            throw new Error('Error toggling blog status');
        }

        const data = await response.json();
        return data.Data
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

const userBlogSlice = createSlice({
    name: "userBlogs",
    initialState: {
        userBlogs: [],
        isUserBlogsLoading: false,
        isUserBlogsError: false,
        userBlogsErrorMessage: "",
    },
    extraReducers: (builder) => {
        builder
            .addCase(postBlog.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = "";
            })
            .addCase(postBlog.fulfilled, (state, action) => {
                state.isLoading = false;
                state.userBlogs.push(action.payload);
            })
            .addCase(postBlog.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload;
            })
            .addCase(updateBlog.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = "";
            })
            .addCase(updateBlog.fulfilled, (state, action) => {
                state.isLoading = false;
                const index = state.userBlogs.findIndex(blog => blog.id === action.payload.id);
                if (index !== -1) {
                    state.userBlogs[index] = action.payload;
                }
            })
            .addCase(updateBlog.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload;
            })
            .addCase(deleteBlog.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = "";
            })
            .addCase(deleteBlog.fulfilled, (state, action) => {
                state.isLoading = false;
                state.userBlogs = state.userBlogs.filter(blog => blog.id !== action.payload);
            })
            .addCase(deleteBlog.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload;
            })
            .addCase(getAllBlogs.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = "";
            })
            .addCase(getAllBlogs.fulfilled, (state, action) => {
                state.isLoading = false;
                state.userBlogs = action.payload;
            })
            .addCase(getAllBlogs.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload;
            })
            .addCase(toggleBlogStatus.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = "";
            })
            .addCase(toggleBlogStatus.fulfilled, (state, action) => {
                state.isLoading = false;
                const index = state.userBlogs.findIndex(blog => blog.id === action.payload.id);
                if (index !== -1) {
                    state.userBlogs[index].status = action.payload.status;
                }
            })
            .addCase(toggleBlogStatus.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload;
            });
    },
});

export default userBlogSlice.reducer;
