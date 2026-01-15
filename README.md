# Portfolio Flipbook

A modern portfolio flipbook built with Next.js, react-pageflip, and react-zoom-pan-pinch.

## Features

- Realistic 3D page flipping effects
- Zoom and pan functionality (pinch-to-zoom on mobile, mouse wheel on desktop)
- Responsive design for mobile and desktop
- WebP image optimization for fast loading
- Touch-friendly controls

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Your WebP page images ready

### Setup Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add your WebP page images:**
   - Place your WebP images in `public/images/pages/`
   - Name them sequentially: `page-01.webp`, `page-02.webp`, `page-03.webp`, etc.
   - Make sure they're in the correct order!

3. **Update configuration:**
   - Open `lib/flipbook-config.ts`
   - Update `totalPages` to match your actual number of pages
   - Adjust dimensions if needed (default: 800x1000)

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **View your flipbook:**
   - Open [http://localhost:3000/flipbook](http://localhost:3000/flipbook)
   - Or start from the home page at [http://localhost:3000](http://localhost:3000)

## Usage

### Page Navigation

- **Desktop:** Click on the left/right edges or corners of pages to flip
- **Mobile:** Swipe left/right or tap edges
- **Controls:** Use the Previous/Next buttons at the top

### Zoom Functionality

- **Desktop:** Use mouse wheel to zoom in/out, drag to pan when zoomed
- **Mobile:** Pinch to zoom, drag to pan when zoomed
- **Controls:** Use the +, −, and Reset buttons on each page (bottom right)

## Project Structure

```
├── app/
│   ├── flipbook/
│   │   └── page.tsx          # Flipbook route
│   ├── layout.tsx            # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css           # Global styles
├── components/
│   └── flipbook/
│       ├── FlipbookViewer.tsx # Main flipbook component
│       ├── Page.tsx          # Individual page with zoom
│       └── Controls.tsx       # Navigation controls
├── lib/
│   └── flipbook-config.ts    # Configuration and image paths
└── public/
    └── images/
        └── pages/            # Your WebP images go here
```

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

Quick deploy to Vercel:
```bash
npm i -g vercel
vercel
```

## Technologies

- **Next.js 14** - React framework with App Router
- **react-pageflip** - 3D page flipping library
- **react-zoom-pan-pinch** - Zoom and pan functionality
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling

## License

MIT
