import React from 'react'
import { Link } from 'react-router-dom'

function AuthorNav() {
    return (
        <nav className="flex items-center justify-center gap-12">
            <Link
                to="friends"
                className="flex items-center gap-4 bg-slate-200 px-4 py-2 text-gray-800 hover:text-gray-600"
            >
                <span>Friends</span>
            </Link>
            <Link
                to="followers"
                className="flex items-center gap-4 bg-slate-200 px-4 py-2 text-gray-800 hover:text-gray-600"
            >
                <span>Followers</span>
            </Link>
            <Link
                to=""
                className="flex items-center gap-4 bg-slate-200 px-4 py-2 text-gray-800 hover:text-gray-600"
            >
                <span>Posts</span>
            </Link>
            <Link
                to="draft"
                className="flex items-center gap-4 bg-slate-200 px-4 py-2 text-gray-800 hover:text-gray-600"
            >
                <span>Draft Posts</span>
            </Link>
            <Link
                to="followedAuthors"
                className="flex items-center gap-4 bg-slate-200 px-4 py-2 text-gray-800 hover:text-gray-600"
            >
                <span>Followed Authors</span>
            </Link>
            <Link
                to="others"
                className="flex items-center gap-4 bg-slate-200 px-4 py-2 text-gray-800 hover:text-gray-600"
            >
                <span>Others</span>
            </Link>
        </nav>
    )
}

export default AuthorNav