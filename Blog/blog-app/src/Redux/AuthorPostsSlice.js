import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import { getAccessToken } from "./UserSlice";

const BASE_URL = 'http://localhost:2000/api/v1/';

export const getAuthorPosts = createAsyncThunk(
    'authorData/gerAuthorPosts',
    async (authorId, thunkAPI) => {
        try {
            const response = await fetch(`http://localhost:2000/api/v1/Author/GetAuthorPosts/${authorId}`);
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to fetch author posts");
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
)

export const addPosts = createAsyncThunk(
    'authorData/addPosts',
    async (post, thunkAPI) => {
        const accessToken = await getAccessToken()
        try {
            const response = await fetch(`${BASE_URL}Blogs/CreateBlog`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${accessToken}`
                },
                body: post
            });
            if (!response.ok) {
                console.log(response)
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to add post');
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
)

export const deletePosts = createAsyncThunk(
    'authorData/deletePosts',
    async (postId, thunkAPI) => {
        const accessToken = await getAccessToken()
        try {
            const response = await fetch(`http://localhost:2000/api/v1/Author/DeletePost/${postId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${accessToken}`
                },
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to delete post');
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
)

export const updatePosts = createAsyncThunk(
    'authorData/updatePosts',
    async (post, thunkAPI) => {
        const accessToken = await getAccessToken()
        try {
            const response = await fetch(`http://localhost:2000/api/v1/Post/UpdatePost/${post.postId}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(post),
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to update post');
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
)

export const togglePostStatus = createAsyncThunk(
    'authorData/togglePostStatus',
    async (postId, thunkAPI) => {
        const accessToken = await getAccessToken()
        try {
            const response = await fetch(`http://localhost:2000/api/v1/Author/TogglePostStatus/${postId}`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${accessToken}`
                },
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to toggle post status');
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
)


const authorPostSlice = createSlice({
    name: 'authorPost',
    initialState: {
        authorPost: [],
        isAuthorPostLoading: false,
        isAuthorPostError: false,
        addedPostId:null,
        isSuccessful: false,
        authorPostErrorMessage: '',
    },
    reducers: {
        reverseSuccess: (state) => {
            state.addedPostId =null
            state.isSuccessful = false;
        }
    },
    extraReducers: (builder) => {
        const setLoadingState = (state) => {
            state.isAuthorPostLoading = true;
            state.isAuthorPostError = false;
            state.authorPostErrorMessage = '';
        };
        const setErrorState = (state, action) => {
            state.isAuthorPostLoading = false;
            state.isAuthorPostError = true;
            state.authorPostErrorMessage = action.payload?.message || action.error.message || 'An error occurred';
        };
        const setSuccessState = (state, action) => {
            state.isAuthorPostLoading = false;
            state.isAuthorPostError = false;
            state.authorPostErrorMessage = '';
            state.isSuccessful = true;
        };

        builder
            .addCase(getAuthorPosts.pending, (state) => setLoadingState(state))
            .addCase(getAuthorPosts.fulfilled, (state, action) => {
                state.isAuthorPostLoading = false;
                state.authorPost = action.payload;
            })
            .addCase(getAuthorPosts.rejected, (state, action) => setErrorState(state, action))
            
            .addCase(addPosts.pending, (state) => setLoadingState(state))
            .addCase(addPosts.fulfilled, (state, action) => {
                state.isAuthorPostLoading = false;
                state.authorPost.push(action.payload);
                state.isSuccessful = true;
            })
            .addCase(addPosts.rejected, (state, action) => setErrorState(state, action))

            .addCase(deletePosts.pending, (state) => setLoadingState(state))
            .addCase(deletePosts.fulfilled, (state, action) => {
                state.isAuthorPostLoading = false;
                state.authorPost = state.authorPost.filter(post => post.id !== action.payload.id);
            })
            .addCase(deletePosts.rejected, (state, action) => setErrorState(state, action))

            .addCase(updatePosts.pending, (state) => setLoadingState(state))
            .addCase(updatePosts.fulfilled, (state, action) => {
                const updatedPostIndex = state.authorPost.findIndex(post => post.id === action.payload.id);
                if (updatedPostIndex !== -1) {
                    state.authorPost[updatedPostIndex] = action.payload;
                }
                state.isSuccessful = true;
            })
            .addCase(updatePosts.rejected, (state, action) => setErrorState(state, action))

            .addCase(togglePostStatus.pending, (state) => setLoadingState(state))
            .addCase(togglePostStatus.fulfilled, (state, action) => {
                const post = state.authorPost.find(post => post.id === action.payload.id);
                if (post) {
                    post.status = action.payload.status;
                }
                state.isSuccessful = true;
            })
            .addCase(togglePostStatus.rejected, (state, action) => setErrorState(state, action));
    },
});

export const { reverseSuccess } = authorPostSlice.actions;
export default authorPostSlice.reducer;