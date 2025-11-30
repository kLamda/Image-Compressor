import React from 'react';

/**
 * CompressionControls Component
 * Provides a slider to adjust image compression level
 * @param {number} compressionLevel - Current compression level (0-100)
 * @param {Function} onCompressionChange - Callback when compression level changes
 * @param {boolean} disabled - Whether the control is disabled
 */
function CompressionControls({ compressionLevel, onCompressionChange, disabled }) {
    // Handle slider change
    const handleChange = (e) => {
        const value = parseInt(e.target.value, 10);
        // Ensure value is within bounds (0-100)
        if (value >= 0 && value <= 100) {
            onCompressionChange(value);
        }
    };

    return (
        <div className="w-full">
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-8 shadow-lg border border-purple-100">
                {/* Label and value display */}
                <div className="flex justify-between items-center mb-6">
                    <label htmlFor="compressionSlider" className="text-base font-semibold text-gray-800">
                        Compression Quality
                    </label>
                    <div className="flex items-center gap-2">
                        <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
                            {compressionLevel}
                        </span>
                        <span className="text-lg text-gray-600 font-medium">%</span>
                    </div>
                </div>

                {/* Slider */}
                <input
                    id="compressionSlider"
                    type="range"
                    min="0"
                    max="100"
                    value={compressionLevel}
                    onChange={handleChange}
                    disabled={disabled}
                    className={`
            w-full h-3 bg-gray-200 rounded-full appearance-none cursor-pointer slider-thumb
            ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          `}
                    style={{
                        background: disabled
                            ? '#e5e7eb'
                            : `linear-gradient(to right, #9333ea 0%, #6366f1 ${compressionLevel}%, #e5e7eb ${compressionLevel}%, #e5e7eb 100%)`
                    }}
                />

                {/* Helper text */}
                <div className="flex justify-between mt-4">
                    <span className="text-xs text-gray-600 font-medium">🗜️ Smaller file</span>
                    <span className="text-xs text-gray-600 font-medium">✨ Better quality</span>
                </div>
            </div>
        </div>
    );
}

export default CompressionControls;
