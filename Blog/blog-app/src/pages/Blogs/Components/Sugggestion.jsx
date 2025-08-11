import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';

function Suggestion({ blog_id }) {
    const blogs = useSelector((state) => state.blogs);

    useEffect(() => {
        console.log(blogs);
    }, [blogs]);

    if (!Array.isArray(blogs) || blogs.length === 0) {
        return <div>Loading...</div>;
    }

    return (
        <div className="flex flex-col gap-2">
            {Array.isArray(blogs) && blogs.map((blog) => {
                const isActive = blog._id === blog_id;
                const className = `font-bold hover:text-blue-500 p-4 border-b underline ${isActive ? 'text-blue-500' : ''}`;

                return (
                    <span key={blog._id} className={className}>
                        {blog.title}
                    </span>
                );
            })}
        </div>
    );
}

export default Suggestion;
