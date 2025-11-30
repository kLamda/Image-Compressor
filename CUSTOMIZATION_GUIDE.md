# 🎨 Customization Guide

Want to change colors or tweak the design? Here's how!

## Color Schemes

### Current: Purple/Indigo (Creative & Modern)
- Primary: `from-violet-600 via-purple-600 to-indigo-700`
- Accents: Purple, Indigo, Cyan, Emerald

### Alternative Color Schemes

#### 1. Blue Ocean (Professional & Trustworthy)
```
Background: from-blue-600 via-cyan-600 to-teal-700
Primary: from-blue-500 to-cyan-500
Accent: from-teal-500 to-emerald-500
```

#### 2. Sunset (Warm & Energetic)
```
Background: from-orange-600 via-red-600 to-pink-700
Primary: from-orange-500 to-red-500
Accent: from-yellow-500 to-orange-500
```

#### 3. Forest (Natural & Calm)
```
Background: from-green-600 via-emerald-600 to-teal-700
Primary: from-green-500 to-emerald-500
Accent: from-lime-500 to-green-500
```

#### 4. Midnight (Dark & Sophisticated)
```
Background: from-slate-800 via-gray-900 to-black
Primary: from-slate-600 to-gray-700
Accent: from-blue-500 to-purple-500
```

## How to Change Colors

### 1. Background Gradient
**File**: `src/App.jsx`
**Line**: Find `bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700`
**Change to**: Your preferred gradient

### 2. Upload Icon
**File**: `src/components/UploadSection.jsx`
**Line**: Find `bg-gradient-to-br from-purple-500 to-indigo-600`
**Change to**: Your preferred gradient

### 3. Slider Colors
**File**: `src/components/CompressionControls.jsx`
**Line**: Find `from-purple-50 to-indigo-50` (background)
**Line**: Find `from-purple-600 to-indigo-600` (text)
**Change to**: Your preferred gradients

### 4. Preview Headers
**File**: `src/components/PreviewSection.jsx`
**Line**: Find `from-blue-500 to-cyan-500` (original)
**Line**: Find `from-purple-500 to-indigo-500` (compressed)
**Change to**: Your preferred gradients

### 5. Download Button
**File**: `src/components/DownloadButton.jsx`
**Line**: Find `from-purple-600 to-indigo-600`
**Change to**: Your preferred gradient

### 6. Slider Thumb
**File**: `src/index.css`
**Line**: Find `background: linear-gradient(135deg, #9333ea 0%, #6366f1 100%);`
**Change to**: Your preferred gradient (use hex codes)

## Quick Color Reference

### Tailwind Color Names
- `violet`: Purple-ish
- `purple`: True purple
- `indigo`: Blue-purple
- `blue`: Standard blue
- `cyan`: Light blue
- `teal`: Blue-green
- `emerald`: Green
- `green`: Standard green
- `lime`: Yellow-green
- `yellow`: Standard yellow
- `orange`: Standard orange
- `red`: Standard red
- `pink`: Light red
- `rose`: Pink-red

### Intensity Levels
- `50`: Very light
- `100-400`: Light
- `500-600`: Medium (recommended for gradients)
- `700-900`: Dark

## Animation Speed

### Blob Animation
**File**: `src/index.css`
**Line**: Find `animation: blob 7s infinite;`
**Change**: `7s` to faster (e.g., `5s`) or slower (e.g., `10s`)

### Hover Transitions
**File**: Various component files
**Line**: Find `duration-300` or `duration-200`
**Change**: Number for faster/slower (e.g., `duration-500`)

## Size Adjustments

### Button Size
**File**: `src/components/DownloadButton.jsx`
**Line**: Find `px-10 py-4 text-lg`
**Change**: Padding and text size

### Title Size
**File**: `src/App.jsx`
**Line**: Find `text-6xl`
**Change**: `text-5xl` (smaller) or `text-7xl` (larger)

### Card Padding
**File**: `src/App.jsx`
**Line**: Find `p-8 md:p-12`
**Change**: Padding values

## Border Radius

### Make More/Less Rounded
Find `rounded-2xl` or `rounded-3xl`
**Options**:
- `rounded-lg`: Less rounded
- `rounded-xl`: Medium
- `rounded-2xl`: More rounded (current)
- `rounded-3xl`: Very rounded (current)
- `rounded-full`: Completely round

## Tips

1. **Consistency**: Use the same color family throughout
2. **Contrast**: Ensure text is readable on backgrounds
3. **Test**: Check on both light and dark mode displays
4. **Gradients**: Use adjacent colors for smooth transitions
5. **Accessibility**: Maintain sufficient color contrast

## Need Help?

The design uses Tailwind CSS classes. Check the [Tailwind documentation](https://tailwindcss.com/docs) for all available colors and utilities!

---

**Have fun customizing! 🎨**
