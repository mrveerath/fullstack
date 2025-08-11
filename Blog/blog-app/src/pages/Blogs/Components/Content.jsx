import React from 'react';
import DOMPurify from 'dompurify'
function Content({ content }) {
    const sanitizedHtml = DOMPurify.sanitize(content)
    return (
        <div className='text-sm md:text-md lg:text-lg xl:text-xl  text-justify' dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />
    );
}

export default Content;