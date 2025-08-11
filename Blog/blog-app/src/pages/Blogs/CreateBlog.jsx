import React, { useState, useRef, useEffect } from 'react';
import { Editor } from '@tinymce/tinymce-react';
import ImagePicker from '../../Components/ImagePicker';
import { motion } from 'framer-motion';
import { FaPlus, FaTrash } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  setTitle,
  setDescription,
  setThumbnail,
  setTags,
  removeTag,
  setStatus,
  clearCreateBlogState,
  setContent
} from '../../Redux/CreateBlogSlice';
import { addPosts, reverseSuccess } from '../../Redux/AuthorPostsSlice';
import { addPostCount } from '../../Redux/UserSlice';

function CreateBlogPost() {
  const editorRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [error, setError] = useState('');
  const [tag, setTag] = useState('');
  const {
    title,
    description,
    thumbnail,
    tags,
    content,
    status
  } = useSelector((state) => state.createBlog);

  const {
    isAuthorPostLoading,
    isAuthorPostError,
    isSuccessful,
    addedPostId,
    authorPostErrorMessage
  } = useSelector((state) => state.authorPost);

  useEffect(() => {
    if (isAuthorPostError) {
      setError(authorPostErrorMessage);
    } else if (isSuccessful) {
      addPostCount(addedPostId)
      dispatch(reverseSuccess());
      navigate('/');
    }
  }, [isAuthorPostLoading, isAuthorPostError, isSuccessful, authorPostErrorMessage]);

  useEffect(() => {
    if (editorRef.current && content) {
      editorRef.current.setContent(content);
    }
  }, [content]);

  const handleSubmit = async (event, status) => {
    event.preventDefault();
    const content = editorRef.current ? editorRef.current.getContent() : '';
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('content', content);
    formData.append('tags', tags);
    formData.append('status', status);
    if (thumbnail) {
      formData.append('thumbnail', thumbnail);
    }
    dispatch(addPosts(formData));
  };

  useEffect(() => {
    return () => dispatch(clearCreateBlogState());
  }, []);

  const editorConfig = {
    height: 500,
    menubar: true,
    statusbar: false,
    plugins: [
      'advlist', 'anchor', 'autolink', 'autosave', 'charmap', 'code', 'codesample',
      'directionality', 'emoticons', 'fullscreen', 'help', 'hr', 'image', 'imagetools',
      'insertdatetime', 'link', 'lists', 'media', 'nonbreaking', 'pagebreak',
      'preview', 'quickbars', 'searchreplace', 'table', 'textpattern', 'visualblocks',
      'visualchars', 'wordcount'
    ],
    toolbar: 'undo redo | bold italic underline strikethrough | fontselect fontsizeselect formatselect | ' +
      'alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | ' +
      'link image media codesample | forecolor backcolor emoticons | preview fullscreen',
    toolbar_mode: 'floating',
    content_style: `
      body {
        font-family: Arial, sans-serif;
        font-size: 14px;
        line-height: 1.6;
        color: #333;
        background-color: #F8FAFC;
      }
      h1, h2, h3, h4, h5, h6 {
        font-weight: bold;
        color: #1E293B;
      }
      p {
        margin: 0 0 10px;
        color: #475569;
      }
      a {
        color: #0F766E;
      }
    `,
  };

  const addTag = () => {
    if (tag.trim()) {
      dispatch(setTags(tag));
      setTag('');
    }
  };

  const handleSaveAsDraft = (event) => {
    event.preventDefault();
    handleSubmit(event, 'draft');
  };

  const handlePublish = (event) => {
    event.preventDefault();
    handleSubmit(event, 'published');
  };

  return (
    <main className="min-h-screen w-full px-24 py-6 bg-white text-gray-900">
      <motion.h1
        className="text-teal-600 text-center font-bold text-3xl mb-8"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        Create Your Blog Post
      </motion.h1>
      <div className="flex flex-col lg:flex-row lg:space-x-8 items-start">
        <motion.form
          onSubmit={handlePublish}
          className="w-full flex flex-col gap-6 bg-white p-6 rounded-lg shadow-lg border border-gray-300"
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          {error && <p className="text-red-500 mb-4">{error}</p>}
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex flex-col w-full lg:w-3/4">
              <div className="flex flex-col w-full h-fit items-start justify-start gap-1">
                <label className="font-bold text-teal-500 text-xl mb-2" htmlFor="titleOfBlog">Your Title Goes Here</label>
                <input
                  type="text"
                  id="titleOfBlog"
                  name="titleOfBlog"
                  value={title}
                  placeholder="Enter The Title Of Your Blog"
                  onChange={(e) => dispatch(setTitle(e.target.value))}
                  className="p-2 w-full border-2 border-teal-500 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <div className="flex flex-col w-full h-fit items-start justify-start gap-1">
                <label className="font-bold text-teal-500 text-xl mb-2" htmlFor="descriptionOfBlog">Describe Your Blog</label>
                <textarea
                  id="descriptionOfBlog"
                  name="descriptionOfBlog"
                  value={description}
                  placeholder="Enter a brief description of your blog post"
                  onChange={(e) => dispatch(setDescription(e.target.value))}
                  className="p-2 w-full h-40 border-2 border-teal-500 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                ></textarea>
              </div>
            </div>
            <div className="w-full lg:w-1/4">
              <div className="h-full p-4 rounded-md border-2 border-zinc-200 bg-zinc-100">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Thumbnail</h2>
                <ImagePicker
                  name="Thumbnail"
                  image={thumbnail}
                  onImageChange={(image) => dispatch(setThumbnail(image))}
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row justify-between gap-4 mb-4">
            <div>
              <label htmlFor="tags">Tags:</label>
              <div className="flex items-center gap-4">
                <input
                  id="tags"
                  name="tags"
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                  className="border-2 max-w-md rounded-md border-teal-500 w-full shadow-md p-2"
                  type="text"
                  placeholder="Enter Your Tags From Here"
                />
                <button type="button" onClick={addTag} className="p-2 border-2 shadow-md">
                  <FaPlus />
                </button>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {tags?.map((tag, index) => (
                <span className="flex items-center justify-center gap-2 shadow-md bg-slate-100 w-fit p-2" key={index}>
                  <p className="font-bold capitalize text-teal-500">{tag}</p>
                  <button type="button" onClick={() => dispatch(removeTag(tag))}>
                    <FaTrash className="text-red-500" />
                  </button>
                </span>
              ))}
            </div>
          </div>
          <div className="blog-editor h-full p-4 rounded-md border-2 border-zinc-200 bg-zinc-100">
            <Editor
              apiKey="0bdb99ip4v6gbut5addtvquehv0bfgyglx2qd1kwdfpg4iy1"
              onInit={(_evt, editor) => (editorRef.current = editor)}
              initialValue={content}
              init={editorConfig}
              aria-label="Blog Editor"
              onEditorChange={(newContent) => dispatch(setContent(newContent))}
              className="border-none"
            />
          </div>
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-20 mt-10">
            <motion.button
              type="submit"
              className="bg-teal-500 px-20 text-white font-semibold py-3 w-full sm:w-auto rounded-md shadow-lg hover:bg-teal-600 transition-all duration-300 transform active:scale-95 focus:outline-none focus:ring-4 focus:ring-teal-300"
              onClick={handlePublish}
              disabled={isAuthorPostLoading}
            >
              {isAuthorPostLoading ? 'Publishing...' : 'Publish Blog'}
            </motion.button>
            <motion.button
              type="button"
              className="bg-gray-500 px-20 text-white font-semibold py-3 w-full sm:w-auto rounded-md shadow-lg hover:bg-gray-600 transition-all duration-300 transform active:scale-95 focus:outline-none focus:ring-4 focus:ring-gray-300"
              onClick={handleSaveAsDraft}
              disabled={isAuthorPostLoading}
            >
              {isAuthorPostLoading ? 'Saving as Draft...' : 'Save as Draft'}
            </motion.button>
          </div>
        </motion.form>
      </div>
    </main>
  );
}

export default CreateBlogPost;
