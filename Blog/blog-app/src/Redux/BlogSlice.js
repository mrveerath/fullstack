import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAccessToken } from "./UserSlice";
const BASE_URL = 'http://localhost:2000/api/v1/Blogs';

export const getPost = createAsyncThunk(
    "blog/getPost",
    async (blogId, thunkAPI) => {
        try {
            const response = await fetch(`${BASE_URL}/GetBlog/${blogId}`);
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to fetch blog post");
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message || "An unknown error occurred" });
        }
    }
);

export const toggleLikes = createAsyncThunk(
    "blog/toggleLikes",
    async (blogId, thunkAPI) => {
        const accessToken = await getAccessToken();
        if (!accessToken) {
            return thunkAPI.rejectWithValue("Access token is missing or invalid");
        }
        try {
            const response = await fetch(`${BASE_URL}/ToggleLike/${blogId}`, {
                method: "PUT",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to toggle like");
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message || "An unknown error occurred" });
        }
    }
);
export const addViewsPost = createAsyncThunk(
    "blog/addViewsPost",
    async (blogId, thunkAPI) => {
        const accessToken = await getAccessToken();
        if (!accessToken) {
            return thunkAPI.rejectWithValue("Access token is missing or invalid");
        }
        try {
            const response = await fetch(`${BASE_URL}/AddViews/${blogId}`, {
                method: "PUT",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to add views");
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message || "An unknown error occurred" });
        }
    }
)

const blogSlice = createSlice({
    name: "blogPost",
    initialState: {
        singlePost: {},
        isSinglePostLoading: false,
        isSinglePostError: false,
        singlePostErrorMessage: "",
    },
    reducers: {
        clearBlog(state) {
            state.singlePost = null;
            state.isSinglePostError = false;
            state.singlePostErrorMessage = "";
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getPost.pending, (state) => {
                state.isSinglePostLoading = true;
                state.isSinglePostError = false;
                state.singlePostErrorMessage = "";
            })
            .addCase(getPost.fulfilled, (state, action) => {
                state.isSinglePostLoading = false;
                state.singlePost = action.payload;
                state.singlePostErrorMessage = "";
            })
            .addCase(getPost.rejected, (state, action) => {
                state.isSinglePostLoading = false;
                state.isSinglePostError = true;
                state.singlePost = null;
                state.singlePostErrorMessage = action.payload?.message || "An error occurred while fetching the blog post";
            })
            .addCase(toggleLikes.pending, (state) => {
                state.isSinglePostLoading = true;
                state.isSinglePostError = false;
                state.singlePostErrorMessage = "";
            })
            .addCase(toggleLikes.fulfilled, (state, action) => {
                state.isSinglePostLoading = false;
                const likeIndex = state.singlePost.likes.findIndex((like) => like === action.payload);
                if (likeIndex > -1) {
                    state.singlePost.likes.splice(likeIndex, 1);
                    state.singlePost.totalLikes -= 1;
                } else {
                    state.singlePost.likes.push(action.payload);
                    state.singlePost.totalLikes += 1;
                }
            })
            .addCase(toggleLikes.rejected, (state, action) => {
                state.isSinglePostLoading = false;
                state.isSinglePostError = true;
                state.singlePostErrorMessage = action.payload?.message || "An error occurred while toggling the like";
            })
            .addCase(addViewsPost.pending, (state) => {
                state.isSinglePostLoading = true;
                state.isSinglePostError = false;
                state.singlePostErrorMessage = "";
            })
            .addCase(addViewsPost.fulfilled, (state, action) => {
                state.isSinglePostLoading = false;
                if(state.singlePost.views.includes(action.payload.id)) return
                state.singlePost.views.push(action.payload.id);
                state.singlePost.totalViews += 1;
                state.singlePostErrorMessage = "";
            })
            .addCase(addViewsPost.rejected, (state, action) => {
                state.isSinglePostLoading = false;
                state.isSinglePostError = true;
                state.singlePostErrorMessage = action.payload?.message || "An error occurred while adding views";
            });
    },
});

export default blogSlice.reducer;
export const { clearBlog } = blogSlice.actions;
