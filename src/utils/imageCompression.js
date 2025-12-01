import imageCompression from 'browser-image-compression';

/**
 * Compresses an image file using browser-image-compression library
 * @param {File} imageFile - The original image file
 * @param {number} quality - Compression quality (0-100)
 * @returns {Promise<{blob: Blob, dataUrl: string, size: number}>} Compressed image data
 */
export async function compressImage(imageFile, quality) {
    try {
        // Convert quality from 0-100 to 0-1 scale
        const qualityDecimal = quality / 100;

        const options = {
            // Remove maxSizeMB to let quality parameter take full control
            maxWidthOrHeight: 1920, // Max dimension
            useWebWorker: true,
            initialQuality: qualityDecimal, // Use initialQuality for better control
            alwaysKeepResolution: true, // Don't reduce resolution
            fileType: imageFile.type, // Preserve original format
        };

        // Compress the image
        const compressedFile = await imageCompression(imageFile, options);

        // Convert to data URL for preview
        const dataUrl = await imageCompression.getDataUrlFromFile(compressedFile);

        return {
            blob: compressedFile,
            dataUrl: dataUrl,
            size: compressedFile.size,
        };
    } catch (error) {
        console.error('Error compressing image:', error);
        throw new Error('Failed to compress image');
    }
}

/**
 * Converts a file to a data URL for preview
 * @param {File} file - The file to convert
 * @returns {Promise<string>} Data URL string
 */
export async function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = (e) => reject(e);
        reader.readAsDataURL(file);
    });
}

/**
 * Validates if a file is a supported image format
 * @param {File} file - The file to validate
 * @returns {boolean} True if valid image format
 */
export function isValidImageFile(file) {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    return validTypes.includes(file.type);
}

/**
 * Formats file size in bytes to human-readable format
 * @param {number} bytes - File size in bytes
 * @returns {string} Formatted file size
 */
export function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}
