# Quick Start Guide

## Installation & Running

1. **Install dependencies** (if not already done):
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm start
   ```

3. **Open your browser** to `http://localhost:3000`

## How to Use

1. **Upload**: Drag & drop an image or click to select (JPG, PNG, WEBP)
2. **Adjust**: Move the slider to set compression quality (0-100)
3. **Preview**: See before/after comparison and file size reduction
4. **Download**: Click the download button to save your compressed image

## Build for Production

```bash
npm run build
```

The optimized build will be in the `build/` folder.

## Features Implemented

✅ Drag-and-drop upload with visual feedback  
✅ File type validation (JPG, PNG, WEBP)  
✅ Adjustable compression slider (0-100)  
✅ Real-time compression with debouncing  
✅ Side-by-side before/after previews  
✅ File size comparison and reduction percentage  
✅ Download with "compressed" filename suffix  
✅ Mobile responsive design  
✅ Loading states and error handling  
✅ Clean, modern UI with Tailwind CSS  
✅ 100% client-side processing (privacy-first)

## Project Structure

```
src/
├── components/
│   ├── UploadSection.jsx       # File upload UI
│   ├── CompressionControls.jsx # Quality slider
│   ├── PreviewSection.jsx      # Before/after display
│   └── DownloadButton.jsx      # Download trigger
├── utils/
│   └── imageCompression.js     # Compression logic
├── App.jsx                     # Main app
└── index.js                    # Entry point
```

## Tech Stack

- React 19.2
- Tailwind CSS 3.3
- browser-image-compression 2.0
- Create React App 5.0
