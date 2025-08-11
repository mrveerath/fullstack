import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  title: '',
  description: '',
  thumbnail: null,
  tags: [],
  content: null,
  status:''
};

const createBlog = createSlice({
  name: 'createBlog',
  initialState,
  reducers: {
    setTitle: (state, action) => {
      state.title = action.payload;
    },
    setDescription: (state, action) => {
      state.description = action.payload;
    },
    setThumbnail: (state, action) => {
      state.thumbnail = action.payload;
    },
    setTags: (state, action) => {
      state.tags.push(action.payload);
    },
    removeTag: (state, action) => {
      state.tags = state.tags.filter(tag => tag !== action.payload);
    },
    setContent: (state, action) => {
      state.content = action.payload;
    },
    setStatus:(state,action) => {
        state.status= action.payload
    },
    clearCreateBlogState: () => initialState,
  },
});

export const {
  setTitle,
  setDescription,
  setThumbnail,
  setTags,
  removeTag,
  setContent,
  setStatus,
  clearCreateBlogState,
} = createBlog.actions;

export default createBlog.reducer;
