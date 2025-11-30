# [Image Compressor](https://klamda.github.io/Image-Compressor/)

A modern, client-side image compression tool built with React and Tailwind CSS. Compress your images instantly without uploading them to any server - everything runs in your browser!

<a href="https://klamda.github.io/Image-Compressor/">
<img src="images/ImageCompressorHomePage.png" style="border-radius:15px" alt="Image Compressor Screenshot" />
</a>

Refer to the live demo [here](https://klamda.github.io/Image-Compressor/).

## Features

- 🖼️ **Drag & Drop Upload** - Easy image upload with visual feedback
- 🎚️ **Adjustable Compression** - Control quality with a slider (0-100)
- 👀 **Live Preview** - See before and after side-by-side
- 📊 **Size Comparison** - View file size reduction percentage
- 💾 **Instant Download** - Download compressed images with one click
- 📱 **Mobile Responsive** - Works perfectly on all devices
- 🔒 **100% Private** - All processing happens in your browser
- ⚡ **Fast & Efficient** - Uses Web Workers for smooth performance

## Supported Formats

- JPEG (.jpg, .jpeg)
- PNG (.png)
- WebP (.webp)

## Technology Stack

- **React** - UI framework (Create React App)
- **Tailwind CSS** - Styling and responsive design
- **browser-image-compression** - Client-side image compression library
- **Modern Browser APIs** - Canvas, File API, Blob

## Installation

1. **Clone or download this project**
2. **Install dependencies**

   ```bash
   cd image-compressor
   npm install
   ```
3. **Start the development server**

   ```bash
   npm start
   ```
4. **Open your browser**
   Navigate to `http://localhost:3000`

## Usage

1. **Upload an Image**

   - Drag and drop an image onto the upload area, or
   - Click the upload area to select a file
2. **Adjust Compression**

   - Use the slider to set your desired quality level
   - 100 = Maximum quality (larger file)
   - 0 = Maximum compression (smaller file)
   - The image recompresses automatically as you adjust
3. **Preview Results**

   - View original and compressed images side-by-side
   - Check the file size reduction percentage
4. **Download**

   - Click "Download Compressed Image" to save your compressed image
   - The filename will include "-compressed" suffix

## Project Structure

```
image-compressor/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/
│   │   ├── UploadSection.jsx   # Drag-and-drop upload UI
│   │   ├── CompressionControls.jsx  # Quality slider
│   │   ├── PreviewSection.jsx  # Before/after preview
│   │   └── DownloadButton.jsx  # Download trigger
│   ├── utils/
│   │   └── imageCompression.js # Compression logic
│   ├── App.jsx                 # Main app component
│   ├── index.js                # React entry point
│   └── index.css               # Tailwind imports
├── package.json
├── tailwind.config.js
└── README.md
```

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder, ready to deploy to any static hosting service.

## Browser Compatibility

Works in all modern browsers that support:

- Canvas API
- File API
- Blob and URL.createObjectURL
- ES6+ JavaScript

Tested on:

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance Tips

- For best results, use quality levels between 60-90
- Very large images (>10MB) may take a few seconds to process
- The app uses Web Workers to avoid blocking the UI

## Privacy & Security

All image processing happens entirely in your browser. Your images are never uploaded to any server, ensuring complete privacy and security.

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## Acknowledgments

- Built with [Create React App](https://create-react-app.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Compression powered by [browser-image-compression](https://github.com/Donaldcwl/browser-image-compression)
