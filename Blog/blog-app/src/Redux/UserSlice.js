import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { setCookie } from "../Utilities/utils";
import toast from "react-hot-toast";

const API_URL = "http://localhost:2000/api/v1/Authentication";

export const getAccessToken = async () => {
    const accessToken = document.cookie
        .split("; ")
        .find(row => row.startsWith("accessToken="))
        ?.split("=")[1];
    
    if (!accessToken) {
        console.log("Can't find access token")
        const refreshToken = document.cookie
            .split("; ")
            .find(row => row.startsWith("refreshToken="))
            ?.split("=")[1];
        
        if (refreshToken) {
            try {
                const newAccessToken = await refreshAccessToken(refreshToken);
                return newAccessToken;
            } catch (error) {
                console.error("Error refreshing access token:", error.message);
                return null;
            }
        }
        return null;
    }
    return accessToken;
};

export const refreshAccessToken = async (refreshToken) => {
    try {
        const response = await fetch(`${API_URL}/RefreshAccessToken`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${refreshToken}`,
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Failed to refresh access token");
        }

        const data = await response.json();
        setCookie("accessToken", data.accessToken, 7);
        return data.accessToken;
    } catch (error) {
        console.log(error)
        console.error("Error during token refresh:", error.message);
        throw error;
    }
};
const handleError = (state, action, defaultMessage) => {
    state.isUserLoading = false;
    state.isUserError = true;
    state.userErrorMessage = action.payload?.message || defaultMessage;
    toast.dismiss();
    toast.error(action.payload?.message);
};

export const RegisterUser = createAsyncThunk(
    "user/register",
    async (userData, thunkAPI) => {
        try {
            const response = await fetch(`${API_URL}/RegisterUser`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(userData),
            });

            if (!response.ok) {
                const errorData = await response.json();
                return thunkAPI.rejectWithValue({ message: errorData.message });
            }

            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

export const LoginUser = createAsyncThunk(
    "user/login",
    async (userData, thunkAPI) => {
        try {
            const response = await fetch(`${API_URL}/LoginUser`, {
                method: "POST",
                headers: { 

                    "Content-Type": "application/json"
                 },
                body: JSON.stringify(userData),
            });

            if (!response.ok) {
                const errorData = await response.json();
                return thunkAPI.rejectWithValue({ message: errorData.message });
            }
            const data = await response.json();
            setCookie("accessToken", data.tokens.accessToken, 1);
            setCookie("refreshToken", data.tokens.refreshToken, 1);
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

export const LogoutUser = createAsyncThunk(
    "user/logout",
    async (_, thunkAPI) => {
        const accessToken = await getAccessToken();
        if (!accessToken) {
            return thunkAPI.rejectWithValue("Access token is missing or invalid");
        }
        try {
            const response = await fetch(`${API_URL}/LogoutUser`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) {
                const errorData = await response.json();
                return thunkAPI.rejectWithValue(errorData.message);
            }
            document.cookie = "accessToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
            document.cookie = "refreshToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
            return await response.json();
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const DeleteUser = createAsyncThunk(
    "user/deleteAccount",
    async (password, thunkAPI) => {
        const accessToken =await getAccessToken();
        if (!accessToken) {
            return thunkAPI.rejectWithValue("Access token is missing or invalid");
        }

        try {
            const response = await fetch(`${API_URL}/DeleteUser`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ password }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                return thunkAPI.rejectWithValue(errorData.message);
            }

            return await response.json();
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const AddUserDetail = createAsyncThunk(
    "user/addUserDetail",
    async (userData, thunkAPI) => {
        const accessToken = await getAccessToken();
        if (!accessToken) {
            return thunkAPI.rejectWithValue("Access token is missing or invalid");
        }

        try {
            const response = await fetch(`${API_URL}/AddUserDetail`, {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
                body: userData,
            });

            if (!response.ok) {
                const errorData = await response.json();
                return thunkAPI.rejectWithValue(errorData.message);
            }

            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const UpdateUserDetail = createAsyncThunk(
    "user/updateUserDetail",
    async (userData, thunkAPI) => {
        const accessToken =await getAccessToken();
        if (!accessToken) {
            return thunkAPI.rejectWithValue("Access token is missing or invalid");
        }

        try {
            const response = await fetch(`${API_URL}/UpdateUserDetails`, {
                method: "PUT",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(userData),
            });

            if (!response.ok) {
                const errorData = await response.json();
                return thunkAPI.rejectWithValue(errorData.message);
            }
            const data = await response.json();
            return data.Data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const toggleFollow = createAsyncThunk(
    "user/followAuthor",
    async (author,{thunkAPI}) => {
        const accessToken =await getAccessToken()
        // console.log(author)
        try {
            const response = await fetch(`${API_URL}/FollowAuthor/${author}`,{
                headers:{
                    Authorization: `Bearer ${accessToken}`,
                }
            })
            if(!response.ok){
                const errorData = await response.json();
                return thunkAPI.rejectWithValue(errorData.message);
            }
            const data = await response.json()
            return data.Data
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
)

export const addFriends = createAsyncThunk(
    "user/addFriends",
    async (author, thunkAPI) => {
        const accessToken = await getAccessToken();
        if (!accessToken) {
            return thunkAPI.rejectWithValue("Access token is missing or invalid");
        }
        try {
            const response = await fetch(`${API_URL}/AddFriend/${author}`,{
                headers:{
                    Authorization: `Bearer ${accessToken}`,
                }
            })
            if(!response.ok){
                const errorData = await response.json();
                return thunkAPI.rejectWithValue(errorData.message);
            }
            const data = await response.json()
            return data.Data
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }

)

const initialState = {
    authentication: null,
    isUserLoading: false,
    isAuthenticated: false,
    isSuccessfull: false,
    isUserError: false,
    userErrorMessage: null,
};

const userSlice = createSlice({
    name: "authentication",
    initialState,
    reducers: {
        updateAvatar: (state, action) => {
            state.authentication = {
                ...state.authentication,
                userDetail: {
                    ...state.authentication.userDetail,
                    avatar: {
                        ...state.authentication.userDetail.avatar,
                        url: action.payload.url,
                    },
                },
            }
            toast.success("Avatar updated successfully");
        },
        updateCover: (state, action) => {
            state.authentication = {
                ...state.authentication,
                userDetail: {
                    ...state.authentication.userDetail,
                    coverImage: {
                        ...state.authentication.userDetail.cover,
                        url: action.payload.url,
                    },
                },
            }
            toast.success("Cover updated successfully");
        },
        clearAuthState: (state) => {
            Object.assign(state, initialState);
            toast.success("Logged out successfully");
        },
        verifyUser: (state) => {
            if (state.authentication) {
                state.authentication.isVerified = true;
                toast.success("User Verified Successfully");
            }
        },
        addPostCount: (state, action) => {
            if (state.authentication?.userDetail) {
                state.authentication.userDetail.posts = [
                    ...state.authentication.userDetail.posts,
                    action.payload,
                ];
                state.authentication.userDetail.totalPosts =
                    (state.authentication.userDetail.totalPosts || 0) + 1;
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(RegisterUser.pending, (state) => {
                state.isUserLoading = true;
                toast.loading("Registering User...");
            })
            .addCase(RegisterUser.fulfilled, (state, action) => {
                state.isUserLoading = false;
                state.authentication = action.payload;
                state.isAuthenticated = true;
                toast.dismiss();
                toast.success("User registered successfully");
            })
            .addCase(RegisterUser.rejected, (state, action) =>
                handleError(state, action, "Registration failed")
            )
            .addCase(LoginUser.pending, (state) => {
                state.isUserLoading = true;
                toast.loading("Logging in...");
            })
            .addCase(LoginUser.fulfilled, (state, action) => {
                state.isUserLoading = false;
                state.authentication = action.payload;
                state.isAuthenticated = true;
                toast.dismiss();
                toast.success("Logged in successfully");
            })
            .addCase(LoginUser.rejected, (state, action) =>
                handleError(state, action, "Login failed")
            )
            .addCase(LogoutUser.pending, (state) => {
                state.isUserLoading = true;
                toast.loading("Logging out...");
            })
            .addCase(LogoutUser.fulfilled, (state) => {
                state.isUserLoading = false;
                state.authentication = null;
                state.isAuthenticated = false;
                toast.dismiss();
                toast.success("Logged out successfully");
            })
            .addCase(LogoutUser.rejected, (state, action) =>
                handleError(state, action, "Logout failed")
            )
            .addCase(AddUserDetail.pending, (state) => {
                state.isUserLoading = true;
                toast.loading("Creating Your Profile...");
            })
            .addCase(AddUserDetail.fulfilled, (state, action) => {
                state.isUserLoading = false;
                state.authentication.userDetail = action.payload;
                state.authentication.hasUserDetail = true;
                toast.dismiss();
                toast.success("Your profile has been created successfully");
            })
            .addCase(AddUserDetail.rejected, (state, action) =>
                handleError(state, action, "Failed to add user detail")
            )
            .addCase(UpdateUserDetail.pending, (state) => {
                state.isUserLoading = true;
                toast.loading("Updating Your Profile...");
            })
            .addCase(UpdateUserDetail.fulfilled, (state, action) => {
                state.isUserLoading = false;
                state.authentication.userDetail = {
                    ...state.authentication.userDetail,
                    ...action.payload,
                };
                toast.dismiss();
                toast.success("Your profile has been updated successfully");
            })
            .addCase(UpdateUserDetail.rejected, (state, action) =>
                handleError(state, action, "Failed to update user detail")
            )
            .addCase(toggleFollow.pending, (state) => {
                state.isUserLoading = true;
                toast.loading("Updating Follower List...");
            })
            .addCase(toggleFollow.fulfilled, (state, action) => {
                state.isUserLoading = false;
                toast.dismiss();
                let currentFollowing = state.authentication.userDetail.following;
                const isFollowing = currentFollowing.includes(action.payload.id);
            
                let newFollowing;
                if (isFollowing) {
                    newFollowing = currentFollowing.filter((following) => following !== action.payload.id);
                    toast.success("You have unfollowed the author");
                } else {
                    newFollowing = [...currentFollowing, action.payload.id];
                    toast.success("You have followed the author");
                }
                state.authentication.userDetail.following = newFollowing;
                state.authentication.userDetail.totalFollowed = newFollowing.length;
            })            
            .addCase(toggleFollow.rejected, (state, action) => {
                state.isUserLoading = false;
                toast.error("Failed to update follower list");
            });
    },
});

export const {
    updateAvatar,
    updateCover,
    clearAuthState,
    verifyUser,
    addPostCount,
} = userSlice.actions;
export default userSlice.reducer;