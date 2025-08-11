import { configureStore, createSlice } from "@reduxjs/toolkit";
const forgotAccountSlice = createSlice({
    name: 'forgotAccount',
    initialState: {
        accountDetail: ''
    },
    reducers: {
        setAccountDetail: (state, action) => {
            state.accountDetail = action.payload
        },
        resetAccountDetail: (state) => {
            state.accountDetail = ''
        },
    },
});

export const { setAccountDetail, resetAccountDetail } = forgotAccountSlice.actions;
export default forgotAccountSlice.reducer;

