import React, { useState } from 'react';

/**
 * UploadSection Component
 * Handles image file upload via drag-and-drop or file input
 * @param {Function} onImageUpload - Callback when image is uploaded
 * @param {boolean} hasImage - Whether an image is already uploaded
 */
function UploadSection({ onImageUpload, hasImage }) {
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState('');

    // Handle drag events
    const handleDragEnter = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    // Handle file drop
    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        setError('');

        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            handleFile(files[0]);
        }
    };

    // Handle file selection via input
    const handleFileInput = (e) => {
        setError('');
        const files = e.target.files;
        if (files && files.length > 0) {
            handleFile(files[0]);
        }
    };

    // Validate and process file
    const handleFile = (file) => {
        const validTypes = ['image/jpeg', 'image/png', 'image/webp'];

        if (!validTypes.includes(file.type)) {
            setError('Invalid file type. Please upload JPG, PNG, or WEBP images only.');
            return;
        }

        onImageUpload(file);
    };

    return (
        <div className="w-full">
            {/* Drag and drop zone */}
            <div
                className={`
          relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer
          transition-all duration-300 ease-in-out transform
          ${isDragging
                        ? 'border-purple-500 bg-purple-50 scale-105 shadow-xl'
                        : 'border-gray-300 hover:border-purple-400 bg-gradient-to-br from-gray-50 to-gray-100 hover:shadow-md'
                    }
          ${hasImage ? 'opacity-75' : ''}
        `}
                onDragEnter={handleDragEnter}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => document.getElementById('fileInput').click()}
            >
                {/* Upload icon */}
                <div className="mb-6">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 shadow-lg">
                        <svg
                            className="w-10 h-10 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                            />
                        </svg>
                    </div>
                </div>

                {/* Upload text */}
                <div className="mt-4">
                    <p className="text-lg text-gray-700 font-medium mb-2">
                        <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-sm text-gray-500">
                        JPG, PNG, or WEBP • Max 10MB
                    </p>
                </div>

                {/* Hidden file input */}
                <input
                    id="fileInput"
                    type="file"
                    className="hidden"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleFileInput}
                />
            </div>

            {/* Error message */}
            {error && (
                <div className="mt-4 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg shadow-sm">
                    <div className="flex items-center">
                        <svg className="w-5 h-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        <p className="text-sm text-red-700 font-medium">{error}</p>
                    </div>
                </div>
            )}
        </div>
    );
}

export default UploadSection;
