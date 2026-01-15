# Deployment Guide

## Prerequisites

1. Node.js 18+ installed
2. A Vercel account (free tier works)
3. Your WebP page images ready

## Local Development Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add your WebP images:**
   - Place your WebP page images in `public/images/pages/`
   - Name them sequentially: `page-01.webp`, `page-02.webp`, `page-03.webp`, etc.
   - Make sure they're in order!

3. **Update configuration:**
   - Open `lib/flipbook-config.ts`
   - Update `totalPages` to match your actual number of pages
   - Adjust dimensions if needed (default: 800x1000)

4. **Run development server:**
   ```bash
   npm run dev
   ```

5. **Test locally:**
   - Open [http://localhost:3000/flipbook](http://localhost:3000/flipbook)
   - Test page flipping (click corners or use buttons)
   - Test zoom (pinch on mobile, mouse wheel on desktop)
   - Test on mobile device (use your local network IP)

## Vercel Deployment

### Option 1: Vercel CLI (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```
   - Follow the prompts
   - Choose your project settings
   - Vercel will auto-detect Next.js

4. **Production deployment:**
   ```bash
   vercel --prod
   ```

### Option 2: GitHub Integration

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Automatic deployments:**
   - Every push to main branch = production deployment
   - Pull requests = preview deployments

## Post-Deployment

1. **Test the live site:**
   - Check page flipping works
   - Test zoom on mobile and desktop
   - Verify images load correctly
   - Check performance (should be fast with WebP)

2. **Optimize if needed:**
   - If images are large, consider compressing them further
   - Check Vercel analytics for performance metrics
   - Adjust `flipbook-config.ts` settings if needed

## Troubleshooting

### Images not loading:
- Check file paths in `lib/flipbook-config.ts`
- Verify images are in `public/images/pages/`
- Check file names match the pattern (page-01.webp, etc.)

### Zoom not working:
- Make sure `react-zoom-pan-pinch` is installed
- Check browser console for errors
- Try on different devices

### Page flipping not smooth:
- Reduce image sizes if they're very large
- Adjust `flippingTime` in config
- Check browser performance

### Mobile issues:
- Test on actual device, not just browser dev tools
- Check `mobileScrollSupport` is enabled
- Verify touch events are working
