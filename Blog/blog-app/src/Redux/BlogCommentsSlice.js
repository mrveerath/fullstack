import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAccessToken } from "./UserSlice";
import toast from "react-hot-toast";

const BASE_URL = "http://localhost:2000/api/v1/Comments";

// Thunks
export const getComments = createAsyncThunk(
    "blog/getComments",
    async (blogId, thunkAPI) => {
        try {
            const response = await fetch(`${BASE_URL}/GetComments/${blogId}`);
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to fetch comments");
            }
            const data = await response.json();
            return data.Data || []; // Ensure the data is returned correctly
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

export const addComment = createAsyncThunk(
    "blog/addComment",
    async ({ comment, postId }, thunkAPI) => {
        const accessToken = await getAccessToken();
        if (!accessToken) {
            return thunkAPI.rejectWithValue("Access token is missing or invalid");
        }
        try {
            const response = await fetch(`${BASE_URL}/AddComment/${postId}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${accessToken}`,
                },
                body: JSON.stringify({ comment }),
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to add comment");
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

export const deleteComment = createAsyncThunk(
    "blog/deleteComment",
    async (commentId, thunkAPI) => {
        const accessToken = await getAccessToken();
        if (!accessToken) {
            return thunkAPI.rejectWithValue("Access token is missing or invalid");
        }
        try {
            const response = await fetch(`${BASE_URL}/DeleteComment/${commentId}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${accessToken}`,
                },
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to delete comment");
            }
            return { id: commentId };
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

export const updateComment = createAsyncThunk(
    "blog/updateComment",
    async ({ comment, commentId }, thunkAPI) => {
        const accessToken = await getAccessToken();
        if (!accessToken) {
            return thunkAPI.rejectWithValue("Access token is missing or invalid");
        }
        try {
            const response = await fetch(`${BASE_URL}/UpdateComment/${commentId}`, {
                method: "PATCH",
                headers: {
                    "Authorization": `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ comment }),
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to update comment");
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

export const toggleLikeComment = createAsyncThunk(
    "blog/toggleLikeComment",
    async (commentId, thunkAPI) => {
        const accessToken = await getAccessToken();
        if (!accessToken) {
            return thunkAPI.rejectWithValue("Access token is missing or invalid");
        }
        try {
            const response = await fetch(`${BASE_URL}/ToggleLikeComment/${commentId}`, {
                method: "PUT",
                headers: {
                    "Authorization": `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to toggle like comment");
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

const blogCommentSlice = createSlice({
    name: "blogComments",
    initialState: {
        blogComments: [],
        isBlogCommentsLoading: false,
        isBlogCommentsError: false,
        blogCommentsErrorMessage: "",
    },
    reducers: {
        clearBlogComments: (state) => {
            state.blogComments = [];
            state.isBlogCommentsLoading = false;
            state.isBlogCommentsError = false;
            state.blogCommentsErrorMessage = "";
        },
        increaseReplyCount: (state, action) => {
            state.blogComments = state.blogComments.map((comment) =>
                comment._id === action.payload.commentId
                    ? { ...comment, totalReplies: comment.totalReplies + 1 }
                    : comment
            );
        },
        decreaseReplyCount: (state, action) => {
            state.blogComments = state.blogComments.map((comment) => {
                if (comment._id === action.payload.commentId) {
                    return {
                        ...comment,
                        totalReplies: Math.max(0, comment.totalReplies - 1),
                    };
                }
                return comment;
            });
        },
    },
    extraReducers: (builder) => {
        builder
            // Get Comments
            .addCase(getComments.pending, (state) => {
                toast.dismiss();
                toast.loading("Fetching comments...");
                state.isBlogCommentsLoading = true;
            })
            .addCase(getComments.fulfilled, (state, action) => {
                toast.dismiss();
                toast.success("Comments fetched successfully!");
                state.isBlogCommentsLoading = false;
                state.blogComments = action.payload || [];
            })
            .addCase(getComments.rejected, (state, action) => {
                toast.dismiss();
                toast.error(action.payload?.message || "Failed to fetch comments");
                state.isBlogCommentsLoading = false;
                state.isBlogCommentsError = true;
                state.blogCommentsErrorMessage = action.payload?.message || "Failed to fetch comments";
            })

            // Add Comment
            .addCase(addComment.pending, (state) => {
                toast.dismiss();
                toast.loading("Adding comment...");
                state.isBlogCommentsLoading = true;
            })
            .addCase(addComment.fulfilled, (state, action) => {
                toast.dismiss();
                toast.success("Comment added successfully!");
                state.isBlogCommentsLoading = false;
                state.blogComments.push(action.payload);
            })
            .addCase(addComment.rejected, (state, action) => {
                toast.dismiss();
                toast.error(action.payload?.message || "Failed to add comment");
                state.isBlogCommentsLoading = false;
                state.isBlogCommentsError = true;
                state.blogCommentsErrorMessage = action.payload?.message || "Failed to add comment";
            })

            // Delete Comment
            .addCase(deleteComment.pending, (state) => {
                toast.dismiss();
                toast.loading("Deleting comment...");
                state.isBlogCommentsLoading = true;
            })
            .addCase(deleteComment.fulfilled, (state, action) => {
                toast.dismiss();
                toast.success("Comment deleted successfully!");
                state.isBlogCommentsLoading = false;
                state.blogComments = state.blogComments.filter(
                    (comment) => comment._id !== action.payload.id
                );
            })
            .addCase(deleteComment.rejected, (state, action) => {
                toast.dismiss();
                toast.error(action.payload?.message || "Failed to delete comment");
                state.isBlogCommentsLoading = false;
                state.isBlogCommentsError = true;
                state.blogCommentsErrorMessage = action.payload?.message || "Failed to delete comment";
            })

            // Update Comment
            .addCase(updateComment.pending, (state) => {
                toast.dismiss();
                toast.loading("Updating comment...");
                state.isBlogCommentsLoading = true;
            })
            .addCase(updateComment.fulfilled, (state, action) => {
                toast.dismiss();
                toast.success("Comment updated successfully!");
                state.isBlogCommentsLoading = false;
                state.blogComments = state.blogComments.map((comment) =>
                    comment._id === action.payload.commentId
                        ? { ...comment, commentText: action.payload.comment }
                        : comment
                );
            })
            .addCase(updateComment.rejected, (state, action) => {
                toast.dismiss();
                toast.error(action.payload?.message || "Failed to update comment");
                state.isBlogCommentsLoading = false;
                state.isBlogCommentsError = true;
                state.blogCommentsErrorMessage = action.payload?.message || "Failed to update comment";
            })

            // Toggle Like Comment
            .addCase(toggleLikeComment.pending, (state) => {
                toast.dismiss();
                toast.loading("Toggling like...");
                state.isBlogCommentsLoading = true;
            })
            .addCase(toggleLikeComment.fulfilled, (state, action) => {
                toast.dismiss();
                toast.success("Like toggled successfully!");
                const { commentId, authenticationId } = action.payload;
                state.isBlogCommentsLoading = false;
                state.blogComments = state.blogComments.map((comment) => {
                    if (comment._id === commentId) {
                        const isLiked = comment.likes.includes(authenticationId);
                        return {
                            ...comment,
                            likes: isLiked
                                ? comment.likes.filter((like) => like !== authenticationId)
                                : [...comment.likes, authenticationId],
                        };
                    }
                    return comment;
                });
            })
            .addCase(toggleLikeComment.rejected, (state, action) => {
                toast.dismiss();
                toast.error(action.payload?.message || "Failed to toggle like");
                state.isBlogCommentsLoading = false;
                state.isBlogCommentsError = true;
                state.blogCommentsErrorMessage = action.payload?.message || "Failed to toggle like";
            });
    },
});

export const { clearBlogComments, increaseReplyCount, decreaseReplyCount } = blogCommentSlice.actions;
export default blogCommentSlice.reducer;
