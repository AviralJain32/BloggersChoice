import React from 'react';
import Service from '../appwrite/config.js';
import { Link } from 'react-router-dom';

const Postcard = ({ $id, title, featuredImage, content, $createdAt }) => {
    // Extract a preview of the content (remove HTML tags)
    const getContentPreview = (htmlContent) => {
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = htmlContent;
        const textContent = tempDiv.textContent || tempDiv.innerText || '';
        return textContent.length > 150 ? textContent.substring(0, 150) + '...' : textContent;
    };

    // Format date
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    return (
        <div className="card-hover group">
            <Link to={`/post/${$id}`}>
                <div className="relative overflow-hidden">
                    <img
                        src={Service.getFilePreview(featuredImage)}
                        alt={title}
                        className="w-full h-48 object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
            </Link>
            
            <div className="p-6">
                <div className="mb-3">
                    <span className="text-xs text-secondary-500 font-medium">
                        {formatDate($createdAt)}
                    </span>
                </div>
                
                <Link to={`/post/${$id}`}>
                    <h3 className="text-xl font-bold text-secondary-900 mb-3 group-hover:text-primary-600 transition-colors duration-200 line-clamp-2">
                        {title}
                    </h3>
                </Link>
                
                <p className="text-secondary-600 text-sm mb-4 line-clamp-3">
                    {getContentPreview(content)}
                </p>
                
                <div className="flex items-center justify-between">
                    <Link
                        to={`/post/${$id}`}
                        className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium text-sm transition-colors duration-200"
                    >
                        Read More
                        <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                    
                    <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-xs text-secondary-500">Published</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Postcard;
