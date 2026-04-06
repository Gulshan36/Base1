# Media Uploader Walkthrough

I have built a modern Next.js application that meets all your requirements for image and video uploading without using a database.

## Key Features
- **File Upload**: A stylish drag-and-drop area for images and videos.
- **Base64 Encoding**: Automatically converts any uploaded file into a Base64 string using the `FileReader` API.
- **URL Generation**: Generates a unique `blob:` URL for each file using `URL.createObjectURL()`, which allows you to open the file in a new tab for viewing.
- **No Database**: All data is managed locally in the browser's state, satisfying the requirement to avoid external databases.
- **Premium Design**: Built with a dark mode glassmorphism aesthetic, featuring modern typography (Outfit) and smooth transitions.

## Technical Implementation

### Base64 Conversion
The app uses the browser's native `FileReader` to read files as data URLs:
```typescript
const reader = new FileReader();
reader.onloadend = () => {
  const base64 = reader.result as string;
  // stored in state for copy/usage
};
reader.readAsDataURL(file);
```

### URL Generation
To provide an openable URL without a server, we generate a Blob URL:
```typescript
const url = URL.createObjectURL(file);
// This URL can be used in <a> tags or <img>/<video> src
```

## How to Run
1. Ensure dependencies are installed: `npm install`
2. Start the development server: `npm run dev`
3. Open `http://localhost:3000` in your browser.

## Project Structure
- `src/app/page.tsx`: Core logic for file processing and UI state.
- `src/app/page.module.css`: Modern styling with glassmorphism and grid layouts.
- `src/app/globals.css`: Global design system and theme tokens.
- `src/app/layout.tsx`: SEO metadata and viewport configuration.
