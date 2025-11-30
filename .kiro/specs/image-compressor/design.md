# Design Document

## Overview

The Image Compressor is a single-page React application that performs client-side image compression using the browser's Canvas API or the browser-image-compression library. The application features a clean, modern UI built with Tailwind CSS and follows a component-based architecture.

## Architecture

The application follows a simple React component hierarchy:

```
App (Main Container)
├── UploadSection (File upload UI)
├── CompressionControls (Slider and settings)
├── PreviewSection (Before/After display)
└── DownloadButton (Download trigger)
```

State management is handled at the App level using React hooks (useState), with props passed down to child components. All image processing occurs client-side using the Canvas API or browser-image-compression library.

## Components and Interfaces

### App Component
- **Responsibility**: Main container, state management, orchestration
- **State**:
  - `originalImage`: File object of uploaded image
  - `compressedImage`: Blob of compressed image
  - `compressionLevel`: Number (0-100)
  - `originalSize`: Number (bytes)
  - `compressedSize`: Number (bytes)
- **Methods**:
  - `handleImageUpload(file)`: Processes uploaded file
  - `handleCompressionChange(level)`: Updates compression and reprocesses
  - `compressImage()`: Performs compression operation

### UploadSection Component
- **Props**: `onImageUpload`, `hasImage`
- **Features**: Drag-and-drop zone, file input, visual feedback
- **Events**: File drop, file select

### CompressionControls Component
- **Props**: `compressionLevel`, `onCompressionChange`, `disabled`
- **Features**: Range slider (0-100), level display

### PreviewSection Component
- **Props**: `originalImage`, `compressedImage`, `originalSize`, `compressedSize`
- **Features**: Side-by-side previews, size comparison, reduction percentage

### DownloadButton Component
- **Props**: `compressedImage`, `originalFileName`, `disabled`
- **Features**: Download trigger, disabled state

## Data Models

### ImageData
```typescript
{
  file: File,           // Original file object
  dataUrl: string,      // Base64 data URL for preview
  size: number          // File size in bytes
}
```

### CompressionResult
```typescript
{
  blob: Blob,          // Compressed image blob
  dataUrl: string,     // Base64 data URL for preview
  size: number,        // Compressed size in bytes
  reduction: number    // Percentage reduction
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: Valid image files load successfully
*For any* valid image file (JPG, PNG, WEBP), uploading it should result in the image being loaded and displayed with its correct file size.
**Validates: Requirements 1.2, 1.5**

### Property 2: Invalid file types are rejected
*For any* file that is not JPG, PNG, or WEBP, attempting to upload it should result in rejection with an error message displayed.
**Validates: Requirements 1.3**

### Property 3: Compression level bounds are enforced
*For any* attempted compression level value, the system should only accept values between 0 and 100 inclusive.
**Validates: Requirements 2.2**

### Property 4: Compression level changes trigger recompression
*For any* change to the compression level slider, the system should trigger a new compression operation.
**Validates: Requirements 2.3**

### Property 5: File size reduction is calculated correctly
*For any* compression operation, the displayed reduction percentage should equal ((originalSize - compressedSize) / originalSize) * 100.
**Validates: Requirements 3.5**

### Property 6: Download preserves file format
*For any* compressed image, the downloaded file should maintain the same format (JPG, PNG, or WEBP) as the original.
**Validates: Requirements 4.2**

### Property 7: Downloaded filename includes "compressed"
*For any* downloaded file, the filename should contain the substring "compressed".
**Validates: Requirements 4.3**

### Property 8: Download maintains application state
*For any* application state before download, triggering a download should not modify the state (images, compression level, sizes remain unchanged).
**Validates: Requirements 4.5**

### Property 9: Responsive layout adapts to viewport
*For any* viewport width change, the layout should adapt appropriately (side-by-side above 768px, stacked below).
**Validates: Requirements 5.4**

### Property 10: Images scale to fit mobile screens
*For any* image displayed on a viewport below 768px width, the image should be scaled to fit within the screen bounds.
**Validates: Requirements 5.5**

## Error Handling

### File Upload Errors
- Invalid file types: Display user-friendly error message
- File read errors: Handle with try-catch, display error message
- Large files: Consider size warnings (optional)

### Compression Errors
- Canvas API failures: Fallback error message
- Memory issues: Handle gracefully with error notification
- Invalid compression parameters: Validate before processing

### Download Errors
- Blob creation failures: Display error message
- Browser compatibility: Provide fallback for older browsers

## Testing Strategy

### Unit Testing
The application will use Jest and React Testing Library for unit tests:

- **Component rendering tests**: Verify each component renders correctly with various props
- **Event handler tests**: Test click, drag, drop, and change events
- **State management tests**: Verify state updates correctly
- **Edge cases**: Empty states, boundary values, error conditions

### Property-Based Testing
The application will use fast-check for property-based testing:

- **Library**: fast-check (JavaScript/TypeScript property-based testing)
- **Configuration**: Minimum 100 iterations per property test
- **Tagging**: Each test tagged with format: `**Feature: image-compressor, Property {number}: {property_text}**`
- **Coverage**: Each correctness property implemented as a single property-based test

Property tests will focus on:
- File validation across random file types
- Compression calculations across random quality levels
- Filename generation across random input names
- State invariants across random operations

### Integration Testing
- Full user workflows: Upload → Compress → Download
- Responsive behavior across viewport sizes
- Error recovery scenarios

## Implementation Notes

### Technology Stack
- **Framework**: React (Create React App)
- **Styling**: Tailwind CSS
- **Image Processing**: browser-image-compression library (recommended) or Canvas API
- **Build Tool**: Create React App default (webpack)

### Browser Compatibility
- Modern browsers with Canvas API support
- File API support required
- Blob and URL.createObjectURL support required

### Performance Considerations
- Compress images asynchronously to avoid blocking UI
- Show loading states during compression
- Consider Web Workers for large images (optional enhancement)

### File Structure
```
image-compressor/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── UploadSection.jsx
│   │   ├── CompressionControls.jsx
│   │   ├── PreviewSection.jsx
│   │   └── DownloadButton.jsx
│   ├── utils/
│   │   └── imageCompression.js
│   ├── App.jsx
│   ├── App.css
│   └── index.js
├── package.json
├── tailwind.config.js
└── README.md
```
