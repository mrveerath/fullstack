import React, { useState } from 'react';

function Paginator({ onClick }) {
    const numberOfPages = 10;
    const [currentPage, setCurrentPage] = useState(1);

    const handlePageClick = (pageIndex) => {
        setCurrentPage(pageIndex);
        onClick(pageIndex);
    };

    // Determine visible page numbers: current, one before, and one after
    const visiblePages = [currentPage - 1, currentPage, currentPage + 1].filter(
        (page) => page >= 0 && page < numberOfPages
    );

    return (
        <div className="flex items-center justify-center gap-4">
            {visiblePages.map((page) => (
                <button
                    key={page}
                    className={`h-12 w-12 border font-bold ${page === currentPage ? 'bg-white text-teal-500 border-teal-500' : 'bg-teal-500 text-white'
                        }`}
                    onClick={() => handlePageClick(page)}
                >
                    {page + 1} {/* Display pages as 1-based (optional) */}
                </button>
            ))}
        </div>
    );
}

export default Paginator;
