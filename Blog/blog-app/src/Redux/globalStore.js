import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { thunk } from 'redux-thunk';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

// Import reducers
import blogCommentsReducer from './BlogCommentsSlice';
import blogReducer from './BlogSlice';
import userFormDetails from './UserFormSlice';
import forgotAccountDetails from './ForgotAccountSlice';
import userReducer from './UserSlice';
import blogsReducer from './BlogsSlice';
import verificationReducer from './VerificationSlice';
import readerDataReducer from './ReaderDataSlice';
import createBlogReducer from "./CreateBlogSlice"
import authorPostReducer from "./AuthorPostsSlice"
import commentReplyReducer from "./BlogCommentReplySlice"

// Persist configuration for each slice
const blogCommentsPersistConfig = { key: 'blogComments', storage };
const blogPersistConfig = { key: 'post', storage };
const userFormPersistConfig = { key: 'userForm', storage };
const forgotAccountPersistConfig = { key: 'forgotAccount', storage };
const userPersistConfig = { key: 'user', storage };
const blogsPersistConfig = { key: 'blogs', storage };
const verificationPersistConfig = { key: 'verification', storage };
const readerDataPersistConfig = { key: 'readerData', storage };
const createBlogPersistConfig = {key:'createBlog',storage};
const createBlogCommentsReplies = {key:'createBlogCommentsReplies', storage}
const authorPostPersistConfig = {key:'authorPosts',storage}

// Persisted reducers
const persistedBlogCommentsReducer = persistReducer(blogCommentsPersistConfig, blogCommentsReducer);
const persistedBlogReducer = persistReducer(blogPersistConfig, blogReducer);
const persistedUserFormReducer = persistReducer(userFormPersistConfig, userFormDetails);
const persistedForgotAccountReducer = persistReducer(forgotAccountPersistConfig, forgotAccountDetails);
const persistedUserReducer = persistReducer(userPersistConfig, userReducer);
const persistedBlogsReducer = persistReducer(blogsPersistConfig, blogsReducer);
const persistedVerificationReducer = persistReducer(verificationPersistConfig, verificationReducer);
const persistedReaderDataReducer = persistReducer(readerDataPersistConfig, readerDataReducer);
const persistedCreateBlogReducer = persistReducer(createBlogPersistConfig,createBlogReducer)
const persistedAuthorPostReducer = persistReducer(authorPostPersistConfig,authorPostReducer)
const persistedBlogCommentReplies = persistReducer(createBlogCommentsReplies,commentReplyReducer)

// Combine all reducers into a single root reducer and create a store with it
const rootReducer = combineReducers({
    post: persistedBlogReducer,
    postComments: persistedBlogCommentsReducer,
    user: persistedUserReducer,
    userForm: persistedUserFormReducer,
    forgotAccount: persistedForgotAccountReducer,
    blogs: persistedBlogsReducer,
    verification: persistedVerificationReducer,
    reader: persistedReaderDataReducer,
    createBlog:persistedCreateBlogReducer,
    authorPost:persistedAuthorPostReducer,
    commentReplies: persistedBlogCommentReplies,
 
});

// Create a Redux store with the root reducer and middleware thunk
const globalStore = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            immutableCheck: false,
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER, 'UserForm/setAvatar', 'UserForm/setCoverImage','createBlog/setThumbnail'],
                ignoredPaths: ['userForm.avatar', 'userForm.coverImage','createBlog.thumbnail'],
            },
            
        }).concat(thunk),
});

const persistor = persistStore(globalStore);

export { globalStore, persistor };
