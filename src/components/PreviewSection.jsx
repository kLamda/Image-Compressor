import { formatFileSize } from '../utils/imageCompression';

/**
 * PreviewSection Component
 * Displays before and after image previews with size comparison
 * @param {string} originalImage - Data URL of original image
 * @param {string} compressedImage - Data URL of compressed image
 * @param {number} originalSize - Original file size in bytes
 * @param {number} compressedSize - Compressed file size in bytes
 */
function PreviewSection({ originalImage, compressedImage, originalSize, compressedSize }) {
    // Calculate size reduction percentage
    const calculateReduction = () => {
        if (!originalSize || !compressedSize) return 0;
        return Math.round(((originalSize - compressedSize) / originalSize) * 100);
    };

    const reduction = calculateReduction();

    // Don't render if no images
    if (!originalImage && !compressedImage) {
        return null;
    }

    return (
        <div className="w-full">
            {/* Preview grid - responsive: stacked on mobile, side-by-side on desktop */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Original Image Preview */}
                {originalImage && (
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 transform transition-all hover:scale-105">
                        <div className="p-5 bg-gradient-to-r from-blue-500 to-cyan-500">
                            <h3 className="text-base font-bold text-white">📸 Original</h3>
                            <p className="text-sm text-white/90 mt-1 font-medium">
                                {formatFileSize(originalSize)}
                            </p>
                        </div>
                        <div className="p-6 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 min-h-[250px]">
                            <img
                                src={originalImage}
                                alt="Original"
                                className="max-w-full max-h-[400px] object-contain rounded-lg shadow-md"
                            />
                        </div>
                    </div>
                )}

                {/* Compressed Image Preview */}
                {compressedImage && (
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 transform transition-all hover:scale-105">
                        <div className="p-5 bg-gradient-to-r from-purple-500 to-indigo-500">
                            <h3 className="text-base font-bold text-white">✨ Compressed</h3>
                            <p className="text-sm text-white/90 mt-1 font-medium">
                                {formatFileSize(compressedSize)}
                            </p>
                        </div>
                        <div className="p-6 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 min-h-[250px]">
                            <img
                                src={compressedImage}
                                alt="Compressed"
                                className="max-w-full max-h-[400px] object-contain rounded-lg shadow-md"
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Size reduction info */}
            {compressedImage && originalSize && compressedSize && (
                <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl shadow-lg">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-lg font-bold text-green-800 flex items-center gap-2">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                File Size Reduced
                            </p>
                            <p className="text-sm text-green-700 mt-2 font-medium">
                                {formatFileSize(originalSize)} → {formatFileSize(compressedSize)}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">
                                {reduction}%
                            </p>
                            <p className="text-sm text-green-700 font-semibold mt-1">smaller</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default PreviewSection;
