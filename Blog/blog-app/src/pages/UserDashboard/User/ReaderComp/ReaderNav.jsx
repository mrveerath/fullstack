import React from 'react'
import { Link } from 'react-router-dom'

function ReaderNav() {
    return (
        <nav className="flex items-center justify-center gap-12">
            <Link
                to="/dashboard/reader/posts"
                className="flex items-center gap-4 bg-slate-200 p-4 text-gray-800 hover:text-gray-600"
            >
                <span>Saved Posts</span>
            </Link>
            <Link
                to="/dashboard/reader/authors"
                className="flex items-center gap-4 bg-slate-200 p-4 text-gray-800 hover:text-gray-600"
            >
                <span>Followed Authors</span>
            </Link>
            <Link
                to="/dashboard/reader/authors"
                className="flex items-center gap-4 bg-slate-200 p-4 text-gray-800 hover:text-gray-600"
            >
                <span>Blocked</span>
            </Link>
            <Link
                to="/dashboard/reader/authors"
                className="flex items-center gap-4 bg-slate-200 p-4 text-gray-800 hover:text-gray-600"
            >
                <span>My Comments</span>
            </Link>
        </nav>
    )
}

export default ReaderNav