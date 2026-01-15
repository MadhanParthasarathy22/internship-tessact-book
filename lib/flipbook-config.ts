/**
 * Flipbook Configuration
 * 
 * Update this file with your WebP image paths.
 * Images should be placed in public/images/pages/
 * and named sequentially: page-01.webp, page-02.webp, etc.
 */

// Generate image paths array
// Update the totalPages count to match your number of pages
const totalPages = 102; // Change this to your actual page count

export const pageImages: string[] = Array.from(
  { length: totalPages },
  (_, i) => `/images/pages/page-${String(i + 1).padStart(2, '0')}.webp`
);

// Flipbook configuration
export const flipbookConfig = {
  // Base dimensions (will be responsive)
  width: 594,
  height: 840,
  
  // Responsive boundaries
  minWidth: 250,
  maxWidth: 900,
  minHeight: 350,
  maxHeight: 1350,
  
  // Animation settings
  flippingTime: 1000, // milliseconds
  maxShadowOpacity: 0.5,
  
  // Display settings
  showCover: true,
  mobileScrollSupport: true,
  
  // Zoom settings
  zoom: {
    minScale: 1,
    maxScale: 2,
    wheelStep: 0.1,
    pinchStep: 5,
  },
};
