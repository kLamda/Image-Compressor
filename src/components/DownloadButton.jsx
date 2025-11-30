/**
 * DownloadButton Component
 * Triggers download of compressed image
 * @param {Blob} compressedImage - Compressed image blob
 * @param {string} originalFileName - Original file name
 * @param {boolean} disabled - Whether the button is disabled
 */
function DownloadButton({ compressedImage, originalFileName, disabled }) {
    // Handle download click
    const handleDownload = () => {
        if (!compressedImage) return;

        // Create download URL from blob
        const url = URL.createObjectURL(compressedImage);

        // Generate filename with "compressed" suffix
        const fileName = originalFileName
            ? originalFileName.replace(/\.[^/.]+$/, '') + '-compressed' + originalFileName.match(/\.[^/.]+$/)[0]
            : 'compressed-image.jpg';

        // Create temporary link and trigger download
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();

        // Cleanup
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <button
            onClick={handleDownload}
            disabled={disabled}
            className={`
        group relative w-full md:w-auto px-10 py-4 rounded-2xl font-bold text-white text-lg
        transition-all duration-300 ease-in-out transform
        flex items-center justify-center gap-3 overflow-hidden
        ${disabled
                    ? 'bg-gray-300 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 hover:scale-105 hover:shadow-2xl active:scale-95 shadow-xl'
                }
      `}
        >
            {/* Animated background effect */}
            {!disabled && (
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            )}

            {/* Content */}
            <div className="relative flex items-center gap-3">
                {/* Download icon */}
                <svg
                    className="w-6 h-6 transform group-hover:translate-y-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                </svg>
                <span>Download Compressed Image</span>
            </div>
        </button>
    );
}

export default DownloadButton;
