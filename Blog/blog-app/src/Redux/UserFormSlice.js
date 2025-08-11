import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    fullName: '',
    gender: '',
    bio: '',
    profession: '',
    birthDate: '',
    avatar: null,
    coverImage: null,
};

const userFormSlice = createSlice({
    name: "UserForm",
    initialState,
    reducers: {
        setFullName: (state, action) => {
            state.fullName = action.payload;
        },
        setGender: (state, action) => {
            state.gender = action.payload;
        },
        setBio: (state, action) => {
            state.bio = action.payload;
        },
        setProfession: (state, action) => {
            state.profession = action.payload;
        },
        setBirthDate: (state, action) => {
            state.birthDate = action.payload;
        },
        setAvatar: (state, action) => {
            state.avatar = action.payload; 
        },
        setCoverImage: (state, action) => {
            state.coverImage = action.payload; 
        },
        clearAllFields: () => initialState,
    },
});

export const {
    setFullName,
    setBirthDate,
    setGender,
    setBio,
    setProfession,
    clearAllFields,
    setAvatar,
    setCoverImage,
} = userFormSlice.actions;

export default userFormSlice.reducer;
