import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Define the API_URL for your API endpoint
const BASE_URL = 'http://localhost:2000/api/v1/';

export const getBlogs = createAsyncThunk(
    "blogs/getBlogs",
    async (blog, thunkAPI) => {
        try {
            const response = await fetch(`${BASE_URL}Blogs/GetBlogs?page=${blog}`);
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to fetch blog posts");
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

export const reportPosts = createAsyncThunk(
    "blogs/reportPost",
    async (blogId, thunkAPI) => {
        try {
            const response = await fetch(`${BASE_URL}Blogs/ReportBlog/${blogId}`);
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to report blog post");
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

const blogsSlice = createSlice({
    name: "blogs",
    initialState: {
        blogs: [],
        isBlogsLoading: false,
        isBlogsError: false,
        blogsErrorMessage: "",
    },
    reducers: {
        clearBlogs(state) {
            state.blogs = [];
            state.isBlogsError = false;
            state.blogsErrorMessage = "";
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getBlogs.pending, (state) => {
                state.isBlogsLoading = true;
                state.isBlogsError = false;
                state.blogsErrorMessage = "";
            })
            .addCase(getBlogs.fulfilled, (state, action) => {
                state.isBlogsLoading = false;
                state.blogs = action.payload;
                state.blogsErrorMessage = "";
            })
            .addCase(getBlogs.rejected, (state, action) => {
                state.isBlogsLoading = false;
                state.isBlogsError = true;
                state.blogs = [];
                state.blogsErrorMessage = action.payload.message || "An error occurred while fetching blog posts";
            });
    },
});

export default blogsSlice.reducer;
export const { clearBlogs } = blogsSlice.actions;
