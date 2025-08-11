import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAccessToken } from "./UserSlice";

const BASE_URL = "http://localhost:2000/api/v1/Reader";

export const getSavedPosts = createAsyncThunk(
    'readerData/getSavedPosts',
    async (userId, thunkAPI) => {
        try {
            const response = await fetch(`${BASE_URL}/GetSavedPosts/${userId}`);
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to fetch saved posts");
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

export const getFollowedAuthors = createAsyncThunk(
    'readerData/getFollowedAuthors',
    async (userId, thunkAPI) => {
        try {
            const response = await fetch(`${BASE_URL}/GetFollowedAuthors/${userId}`);
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to fetch followed authors");
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

export const getBlockedUsers = createAsyncThunk(
    'readerData/getBlockedUsers',
    async (userId, thunkAPI) => {
        const accessToken = await getAccessToken()
        try {
            const response = await fetch(`${BASE_URL}/GetBlockedUsers/${userId}`);
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to fetch blocked users");
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

export const toggleSavePost = createAsyncThunk(
    'readerData/toggleSavePost',
    async ({ userId, blogId }, thunkAPI) => {
        const accessToken = await getAccessToken()
        try {
            const response = await fetch(`${BASE_URL}/ToggleSavePost/${userId}/${blogId}`, {
                method: 'POST',
                headers:{
                    'Authorization': `Bearer ${accessToken}`,
                    'Content-Type': 'application/json',
                }
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to toggle save post");
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

export const toggleFollowAuthors = createAsyncThunk(
    'readerData/toggleFollowAuthors',
    async ({ userId, authorId }, thunkAPI) => {
        const accessToken = await getAccessToken()
        try {
            const response = await fetch(`${BASE_URL}/ToggleFollowAuthor/${userId}/${authorId}`, {
                method: 'POST',
                headers:{
                    'Authorization': `Bearer ${accessToken}`,
                    'Content-Type': 'application/json',
                }
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to toggle follow author");
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

export const toggleBlockUser = createAsyncThunk(
    'readerData/toggleBlockUser',
    async ({ userId, blockedUserId }, thunkAPI) => {
        const accessToken = await getAccessToken()
        try {
            const response = await fetch(`${BASE_URL}/ToggleBlockUser/${userId}/${blockedUserId}`, {
                method: 'POST',
                headers:{
                    'Authorization': `Bearer ${accessToken}`,
                    'Content-Type': 'application/json',
                }
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to toggle block user");
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

const initialState = {
    readerSavedPosts: [],
    readerFollowedAuthors: [],
    readerBlockedUsers: [],
    isLoading: false,
    isSuccessful: false,
    isError: false,
    errorMessage: null,
};

const readerDataSlice = createSlice({
    name: 'readerData',
    initialState,
    reducers: {
        clearInitialState: (state) => {
            state.readerSavedPosts = [];
            state.readerFollowedAuthors = [];
            state.readerBlockedUsers = [];
            state.isLoading = false;
            state.isError = false;
            state.errorMessage = null;
            state.isSuccessful = false;
        },
        reverseSuccess: (state) => {
            state.isSuccessful = false;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getSavedPosts.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = "";
            })
            .addCase(getSavedPosts.fulfilled, (state, action) => {
                state.isLoading = false;
                state.readerSavedPosts = action.payload;
                state.isSuccessful = true;
                state.errorMessage = "";
            })
            .addCase(getSavedPosts.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload?.message || "Failed to fetch saved posts";
            })
            .addCase(getFollowedAuthors.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = "";
            })
            .addCase(getFollowedAuthors.fulfilled, (state, action) => {
                state.isLoading = false;
                state.readerFollowedAuthors = action.payload;
                state.isSuccessful = true;
                state.errorMessage = "";
            })
            .addCase(getFollowedAuthors.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload?.message || "Failed to fetch followed authors";
            })
            .addCase(getBlockedUsers.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = "";
            })
            .addCase(getBlockedUsers.fulfilled, (state, action) => {
                state.isLoading = false;
                state.readerBlockedUsers = action.payload;
                state.isSuccessful = true;
                state.errorMessage = "";
            })
            .addCase(getBlockedUsers.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload?.message || "Failed to fetch blocked users";
            })
            .addCase(toggleSavePost.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = "";
            })
            .addCase(toggleSavePost.fulfilled, (state, action) => {
                state.isLoading = false;
                const postIndex = state.readerSavedPosts.findIndex(post => post.id === action.payload.id);
                if (postIndex > -1) {
                    state.readerSavedPosts.splice(postIndex, 1);
                } else {
                    state.readerSavedPosts.push(action.payload);
                }
                state.isSuccessful = true;
                state.errorMessage = "";
            })
            .addCase(toggleSavePost.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload?.message || "Failed to toggle save post";
            })
            .addCase(toggleFollowAuthors.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = "";
            })
            .addCase(toggleFollowAuthors.fulfilled, (state, action) => {
                state.isLoading = false;
                const authorIndex = state.readerFollowedAuthors.findIndex(author => author.id === action.payload.id);
                if (authorIndex > -1) {
                    state.readerFollowedAuthors.splice(authorIndex, 1);
                } else {
                    state.readerFollowedAuthors.push(action.payload);
                }
                state.isSuccessful = true;
                state.errorMessage = "";
            })
            .addCase(toggleFollowAuthors.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload?.message || "Failed to toggle follow author";
            })
            .addCase(toggleBlockUser.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = "";
            })
            .addCase(toggleBlockUser.fulfilled, (state, action) => {
                state.isLoading = false;
                const userIndex = state.readerBlockedUsers.findIndex(user => user.id === action.payload.id);
                if (userIndex > -1) {
                    state.readerBlockedUsers.splice(userIndex, 1);
                } else {
                    state.readerBlockedUsers.push(action.payload);
                }
                state.isSuccessful = true;
                state.errorMessage = "";
            })
            .addCase(toggleBlockUser.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload?.message || "Failed to toggle block user";
            });
    }
});

export const { clearInitialState, reverseSuccess } = readerDataSlice.actions;
export default readerDataSlice.reducer;
