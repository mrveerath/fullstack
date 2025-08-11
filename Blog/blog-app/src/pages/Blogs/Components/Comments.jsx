import React, { useState } from 'react';
import AddComment from './AddComment';
import Comment from './Comment';
import { useDispatch, useSelector } from 'react-redux';
import { addComment } from '../../../Redux/BlogCommentsSlice';

function Comments({ postId }) {
    const { authentication } = useSelector((state) => state.user);
    const { blogComments } = useSelector((state) => state.postComments);
    const [text, setText] = useState('');
    const dispatch = useDispatch()

    const onSubmit = (comment) => {
        dispatch(addComment({ comment, postId }))
        setText('')
    };
    if (!blogComments || blogComments.length === 0) {
        return (
            <div className="flex flex-col items-center space-y-4 py-8 w-full md:min-w-3/4">
                <h1 className="text-xl font-semibold text-gray-700">No Comments To Display</h1>
                <p className="text-gray-500">Be the first to comment!</p>
                {authentication && (
                    <div className="w-full mt-4">
                        <AddComment
                            type="Comment"
                            comment={text}
                            setComment={setText}
                            onSubmit={onSubmit}
                        />
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="space-y-6 py-8">
            <div className="space-y-4">
                {blogComments?.map((comment) => (
                    <Comment key={comment._id} comment={comment} />
                ))}
            </div>
            {authentication && (
                <div className="mt-8 border border-gray-200 rounded-lg shadow-md bg-white p-4">
                    <h2 className="text-lg mb-4 font-semibold text-gray-700">Add A Comment:</h2>
                    <AddComment
                        type="comment"
                        comment={text}
                        setComment={setText}
                        onSubmit={onSubmit}
                    />
                </div>
            )}
        </div>
    );
}

export default Comments;
