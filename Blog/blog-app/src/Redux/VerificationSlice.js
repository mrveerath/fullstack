import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import { getAccessToken } from "./UserSlice";

// Utility function to get the access token from cookies

const API_URL = "http://localhost:2000/api/v1/Verification";

// Async thunk to request a verification OTP
export const RequestVFO = createAsyncThunk(
    "user/requestOtp",
    async (data, thunkAPI) => {
        const accessToken = await getAccessToken();
        if (!accessToken) {
            return thunkAPI.rejectWithValue("Access token is missing or invalid");
        }
        try {
            const response = await fetch(`${API_URL}/RequestOtp/${data.userId}?type=${data.otpType}`, {
                method: "GET",
                headers: { "Authorization": `Bearer ${accessToken}` },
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

// Async thunk to verify the OTP
export const VerifyOTP = createAsyncThunk(
    "user/verifyOtp",
    async (data, thunkAPI) => {
        const accessToken = await getAccessToken();
        if (!accessToken) {
            return thunkAPI.rejectWithValue("Access token is missing or invalid");
        }
        try {
            const response = await fetch(`${API_URL}/VerifyOtp/${data.userId}?type=${data.otpType}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${accessToken}`,
                },
                body: JSON.stringify({ otp: data.otp }),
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

const initialState = {
    verificationStatus: null,
    isOtpRequested: false,
    isOtpVerified: false,
    isVerificationLoading: false,
    isVerificationError: false,
    verificationErrorMessage: null,
};

const verificationSlice = createSlice({
    name: "userVerification",
    initialState,
    reducers: {
        resetVerificationState: (state) => {
            state.verificationStatus = null;
            state.isVerificationLoading = false;
            state.isVerificationError = false;
            state.verificationErrorMessage = null;
            state.isOtpRequested = false;
            state.isOtpVerified = false;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(RequestVFO.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
                state.isOtpRequested = false
                toast.loading("Requesting OTP...");
            })
            .addCase(RequestVFO.fulfilled, (state, action) => {
                state.isLoading = false;
                state.verificationStatus = action.payload;
                toast.dismiss();
                state.isOtpRequested = true
                toast.success("OTP requested successfully");
            })
            .addCase(RequestVFO.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.isOtpRequested = false
                state.errorMessage = action.payload || "Failed to request OTP";
                toast.dismiss();
                toast.error(action.payload || "Failed to request OTP");
            })
            .addCase(VerifyOTP.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
                state.isOtpVerified = false;
                toast.loading("Verifying OTP...");
            })
            .addCase(VerifyOTP.fulfilled, (state, action) => {
                state.isLoading = false;
                state.verificationStatus = action.payload;
                state.isOtpVerified = true
                toast.dismiss();
                toast.success("OTP verified successfully");
            })
            .addCase(VerifyOTP.rejected, (state, action) => {
                state.isLoading = false;
                state.isOtpVerified = false
                state.isError = true;
                state.errorMessage = action.payload || "Failed to verify OTP";
                toast.dismiss();
                toast.error(action.payload || "Failed to verify OTP");
            });
    },
});

export const { resetVerificationState } = verificationSlice.actions;
export default verificationSlice.reducer;
