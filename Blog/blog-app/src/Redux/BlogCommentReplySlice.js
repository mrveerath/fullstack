import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAccessToken } from "./UserSlice";

const BASE_URL = "http://localhost:2000/api/v1/Comments";

export const addReplies = createAsyncThunk(
    "blog/addReplies",
    async ({ reply, commentId }, thunkAPI) => {
        const accessToken = await getAccessToken();
        if (!accessToken) {
            return thunkAPI.rejectWithValue("Access token is missing or invalid");
        }
        try {
            const response = await fetch(`${BASE_URL}/AddReply/${commentId}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${accessToken}`,
                },
                body: JSON.stringify({ replyText: reply }),
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to add reply");
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

export const getReplies = createAsyncThunk(
    "blog/addReplies",
    async ( commentId , thunkAPI) => {
        const accessToken = await getAccessToken();
        if (!accessToken) {
            return thunkAPI.rejectWithValue("Access token is missing or invalid");
        }
        try {
            const response = await fetch(`${BASE_URL}/GetReplies/${commentId}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to add reply");
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

export const updateReplies = createAsyncThunk(
    "blog/updateReplies",
    async ({ replyId, replyText }, thunkAPI) => {
        const accessToken = await getAccessToken();
        if (!accessToken) {
            return thunkAPI.rejectWithValue("Access token is missing or invalid");
        }
        try {
            const response = await fetch(`${BASE_URL}/UpdateReply/${replyId}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${accessToken}`,
                },
                body: JSON.stringify({ replyText }),
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to update reply");
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

export const deleteReplies = createAsyncThunk(
    "blog/deleteReplies",
    async (replyId, thunkAPI) => {
        const accessToken = await getAccessToken();
        if (!accessToken) {
            return thunkAPI.rejectWithValue("Access token is missing or invalid");
        }
        try {
            const response = await fetch(`${BASE_URL}/DeleteReply/${replyId}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${accessToken}`,
                },
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to delete reply");
            }
            return { id: replyId };
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

export const toggleLikeReplies = createAsyncThunk(
    "blog/toggleLikeReplies",
    async (replyId, thunkAPI) => {
        const accessToken = await getAccessToken();
        if (!accessToken) {
            return thunkAPI.rejectWithValue("Access token is missing or invalid");
        }
        try {
            const response = await fetch(`${BASE_URL}/ToggleLikeReply/${replyId}`, {
                method: "PUT",
                headers: {
                    "Authorization": `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
            });
            if (!response.ok) {
                console.log("je;;soadf")
                console.log(response.json())
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to toggle like reply");
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            console.log(error)
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

const commentReplySlice = createSlice({
    name: "blogCommentReply",
    initialState: {
        replies: [],
        isLoading: false,
        error: null,
    },
    reducers: {
       clearReplyState : (state) => {
         state.replies = [];
         state.isLoading = false;
         state.error = null;
       }
    },
    extraReducers: (builder) => {
        builder
            // Handle addReplies
            .addCase(addReplies.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(addReplies.fulfilled, (state, action) => {
                state.isLoading = false;
                state.replies = action.payload || [];
            })
            .addCase(addReplies.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            // Handle updateReplies
            .addCase(updateReplies.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(updateReplies.fulfilled, (state, action) => {
                state.isLoading = false;
                state.replies = state.replies.map((reply) => {
                    if (reply._id === action.payload.replyId) {
                        return{
                            ...reply,
                            replyText:action.payload.replyText,
                        }
                    }
                    return reply;
                })
            })
            .addCase(updateReplies.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            // Handle deleteReplies
            .addCase(deleteReplies.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(deleteReplies.fulfilled, (state, action) => {
                console.log("Deleting Replies")
                state.isLoading = false;
                state.replies = state.replies.filter((reply) => reply._id !== action.payload.id);
            })
            .addCase(deleteReplies.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            // Handle toggleLikeReplies
            .addCase(toggleLikeReplies.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(toggleLikeReplies.fulfilled, (state, action) => {
                state.isLoading = false;
                const {replyId,authenticationId} = action.payload;
                state.replies = state.replies.map((reply) => {
                    if (reply._id === replyId) {
                        const isLiked = reply.likes.includes(authenticationId);
                        return {
                            ...reply,
                            likes: isLiked
                                ? reply.likes.filter((like) => like !== authenticationId)
                                : [...reply.likes, authenticationId],
                        };
                    }
                    return reply;
                });
            })
            .addCase(toggleLikeReplies.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            });
    },
});

export const { clearReplyState } = commentReplySlice.actions;

export default commentReplySlice.reducer;
