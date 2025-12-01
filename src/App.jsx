import React, { useState, useEffect, useCallback } from 'react';
import UploadSection from './components/UploadSection';
import CompressionControls from './components/CompressionControls';
import PreviewSection from './components/PreviewSection';
import DownloadButton from './components/DownloadButton';
import { compressImage, fileToDataUrl } from './utils/imageCompression';

/**
 * Main App Component
 * Orchestrates the image compression workflow
 */
function App() {
    // State management
    const [originalFile, setOriginalFile] = useState(null);
    const [originalImageUrl, setOriginalImageUrl] = useState('');
    const [originalSize, setOriginalSize] = useState(0);

    const [compressedBlob, setCompressedBlob] = useState(null);
    const [compressedImageUrl, setCompressedImageUrl] = useState('');
    const [compressedSize, setCompressedSize] = useState(0);

    const [compressionLevel, setCompressionLevel] = useState(80);
    const [isCompressing, setIsCompressing] = useState(false);

    /**
     * Handle image upload
     * Loads the original image and triggers initial compression
     */
    const handleImageUpload = async (file) => {
        try {
            setOriginalFile(file);
            setOriginalSize(file.size);

            // Convert to data URL for preview
            const dataUrl = await fileToDataUrl(file);
            setOriginalImageUrl(dataUrl);

            // Trigger initial compression
            await performCompression(file, compressionLevel);
        } catch (error) {
            console.error('Error uploading image:', error);
            alert('Failed to upload image. Please try again.');
        }
    };

    /**
     * Handle compression level change
     * Triggers recompression when slider moves
     */
    const handleCompressionChange = (newLevel) => {
        setCompressionLevel(newLevel);
    };

    /**
     * Perform image compression
     * Uses the compression utility to compress the image
     */
    const performCompression = useCallback(async (file, quality) => {
        try {
            setIsCompressing(true);

            const result = await compressImage(file, quality);

            setCompressedBlob(result.blob);
            setCompressedImageUrl(result.dataUrl);
            setCompressedSize(result.size);
        } catch (error) {
            console.error('Error compressing image:', error);
            alert('Failed to compress image. Please try again.');
        } finally {
            setIsCompressing(false);
        }
    }, []);

    /**
     * Effect: Recompress when compression level changes
     * Debounced to avoid excessive compression operations
     */
    useEffect(() => {
        if (!originalFile) return;

        const timeoutId = setTimeout(() => {
            performCompression(originalFile, compressionLevel);
        }, 300); // 300ms debounce

        return () => clearTimeout(timeoutId);
    }, [compressionLevel, originalFile, performCompression]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 py-12 px-4 relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
            </div>

            {/* Main container - centered card layout */}
            <div className="max-w-6xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-block mb-4">
                        <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-2 border border-white/20">
                            <span className="text-white/90 text-sm font-medium">✨ 100% Client-Side • Privacy First</span>
                        </div>
                    </div>
                    <h1 className="text-6xl font-bold text-white mb-4 tracking-tight">
                        Image Compressor
                    </h1>
                    <p className="text-xl text-white/80 font-light">
                        Compress your images instantly, right in your browser
                    </p>
                </div>

                {/* Main card - glassmorphism effect */}
                <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 space-y-8 border border-white/20">
                    {/* Upload Section */}
                    <UploadSection
                        onImageUpload={handleImageUpload}
                        hasImage={!!originalFile}
                    />

                    {/* Compression Controls - only show when image is uploaded */}
                    {originalFile && (
                        <CompressionControls
                            compressionLevel={compressionLevel}
                            onCompressionChange={handleCompressionChange}
                            disabled={isCompressing}
                        />
                    )}

                    {/* Loading indicator */}
                    {isCompressing && (
                        <div className="text-center py-8">
                            <div className="inline-block relative">
                                <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-200"></div>
                                <div className="animate-spin rounded-full h-16 w-16 border-4 border-transparent border-t-purple-600 absolute top-0 left-0"></div>
                            </div>
                            <p className="text-sm text-gray-700 mt-4 font-medium">Compressing your image...</p>
                        </div>
                    )}

                    {/* Preview Section */}
                    <PreviewSection
                        originalImage={originalImageUrl}
                        compressedImage={compressedImageUrl}
                        originalSize={originalSize}
                        compressedSize={compressedSize}
                    />

                    {/* Download Button - only show when compression is complete */}
                    {compressedBlob && !isCompressing && (
                        <div className="flex justify-center pt-4">
                            <DownloadButton
                                compressedImage={compressedBlob}
                                originalFileName={originalFile?.name}
                                disabled={!compressedBlob}
                            />
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="text-center mt-12">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20">
                        <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <p className="text-sm text-white/90 font-medium">All processing happens in your browser. Your images never leave your device.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
