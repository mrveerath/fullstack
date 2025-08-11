import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getAccessToken } from './UserSlice';
const BASE_URL =  'http://localhost:3000/api/v1/Authors'
// Async actions here (no changes needed to your async thunks)
export const getFriends = createAsyncThunk(
    'authorData/getFriends',
     async (authorId,thunkAPI) => {
        try {
            const response = await fetch(`${BASE_URL}/getFriends/${authorId}`)
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to fetch friends");
            }
            const data = await response.json();
            return data.data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ errorMessage: error.message });
        }
    
})
export const getFollowers = createAsyncThunk(
    'authorData/getFollowers',
    async (authorId,thunkAPI) => {
        try {
            const response = await fetch(`${BASE_URL}/getFollowers/${authorId}`)
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to fetch followers");
            }
            const data = await response.json();
            return data.data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ errorMessage: error.message });
        }
    }
)
export const getFollowings = createAsyncThunk(
    'authorData/getFollowings',
    async (authorId) => {
        try {
            const response = await fetch(`${BASE_URL}/getFollowings/${authorId}`)
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to fetch following authors");
            }
            const data = await response.json();
            return data.data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ errorMessage: error.message });
        }
    }
)
export const getRequests = createAsyncThunk(
    'authorData/getFollowedAuthors',
    async (authorId,thunkAPI) => {
        const accessToken = await getAccessToken();
       try {
            const response = await fetch(`${BASE_URL}/getFollowedAuthors/${authorId}`,{
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            })
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to fetch requests");
            }
            const data = await response.json();
            return data.data;
       } catch (error) {
            return thunkAPI.rejectWithValue({ errorMessage: error.message });
       }
    }
)
export const getRequested = createAsyncThunk(
    'authorData/getFollowedAuthors',
    async (authorId,thunkAPI) => {
        const accessToken = await getAccessToken();
        try {
            const response = await fetch(`${BASE_URL}/getRequested/${authorId}`,{
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            })
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to fetch requested authors");
            }
            const data = await response.json();
            return data.data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ errorMessage: error.message });
            
        }
    }
)
export const addFriends = createAsyncThunk(
    'authorData/addFriends',
    async (authorId, thunkAPI) => {
        const accessToken = await getAccessToken();
        try {
            const response = await fetch(`${BASE_URL}/addFriend/${authorId}`,{
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    'Content-Type': 'application/json',
                },
            })
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to add friends");
            }
            const data = await response.json();
            return data.data;
        } catch (error) {
            return thunkAPI.rejectWithValue({ errorMessage: error.message });
            
        }
    }
)
export const removeFriends = createAsyncThunk(
    'authorData/removeFriends',
    async (authorId, thunkAPI) => {
       const accessToken = await getAccessToken();
         try {
                const response = await fetch(`${BASE_URL}/removeFriends/${authorId}`,{
                 headers: {
                      Authorization: `Bearer ${accessToken}`,
                      'Content-Type': 'application/json',
                 },
                })
                if (!response.ok) {
                 const errorData = await response.json();
                 throw new Error(errorData.message || "Failed to remove friends");
                }
                const data = await response.json();
                return data.data;
         } catch (error) {
                return thunkAPI.rejectWithValue({ errorMessage: error.message });
         }
    }
)
export const acceptFriendReuests = createAsyncThunk(
    'authorData/acceptFriendReuests',
    async (authorId, thunkAPI) => {
        // Accept friend request using the provided authorId
    }
)
export const declineFriendReuests = createAsyncThunk(
    'authorData/declineFriendReuests',
    async (authorId, thunkAPI) => {
        // Decline friend request using the provided authorId
    }
)
export const blockFriends = createAsyncThunk(
    'authorData/blockFriends',
    async (authorId, thunkAPI) => {
        // Block friend using the provided authorId
    }
)

const authorDataSlice = createSlice({
    name: 'authorData',
    initialState: {
        friends: [],
        followers: [],
        following: [],
        requests:[],
        requested:[],
        blocked: [],
        isAccountDataLoading: false,
        isAccountDataError: false,
        accountDataErrorMessage: '',
    },
    reducers: {
        clearAuthorData: (state) => {
            state.friends = [];
            state.followers = [];
            state.followedAuthors = [];
            state.blockedAuthors = [];
            state.isAccountDataLoading = false;
            state.isAccountDataError = false;
            state.accountDataErrorMessage = '';
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getFriends.pending, (state) => {
                state.isAccountDataLoading = true;
                state.isAccountDataError = false;
            })
            .addCase(getFriends.fulfilled, (state, action) => {
                state.isAccountDataLoading = false;
                state.friends = action.payload;
            })
            .addCase(getFriends.rejected, (state, action) => {
                state.isAccountDataLoading = false;
                state.isAccountDataError = true;
                state.accountDataErrorMessage = action.payload?.errorMessage || 'Failed to fetch friends';
            })
            .addCase(getFollowers.pending, (state) => {
                state.isAccountDataLoading = true;
                state.isAccountDataError = false;
            })
            .addCase(getFollowers.fulfilled, (state, action) => {
                state.isAccountDataLoading = false;
                state.followers = action.payload;
            })
            .addCase(getFollowers.rejected, (state, action) => {
                state.isAccountDataLoading = false;
                state.isAccountDataError = true;
                state.accountDataErrorMessage = action.payload?.errorMessage || 'Failed to fetch followers';
            })

        // Similarly for the rest of the actions (decline, delete, toggle block, etc.)
    },
});

export const { clearAuthorData } = authorDataSlice.actions;
export default authorDataSlice.reducer;
