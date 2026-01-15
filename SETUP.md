# Quick Setup Guide

## You Already Have WebP Images!

I noticed you have WebP images in `all the pages in webp/VERT_Multi/`. Here's how to set them up:

### Option 1: Copy Images to Public Folder (Recommended)

1. Copy all WebP files from `all the pages in webp/VERT_Multi/` to `public/images/pages/`
2. Rename them to match the pattern: `page-01.webp`, `page-02.webp`, etc.
3. Make sure they're in numerical order (01, 02, 03... 102)

**Quick PowerShell command (run from project root):**
```powershell
$source = "all the pages in webp\VERT_Multi"
$dest = "public\images\pages"
Get-ChildItem $source -Filter "*.webp" | Sort-Object { [int]($_.BaseName) } | ForEach-Object -Begin { $i = 1 } -Process { Copy-Item $_.FullName -Destination "$dest\page-$(($i++).ToString('00')).webp" }
```

### Option 2: Update Config to Use Existing Location

If you prefer to keep images where they are, update `lib/flipbook-config.ts`:

```typescript
export const pageImages: string[] = Array.from(
  { length: 102 },
  (_, i) => `/all the pages in webp/VERT_Multi/${String(i + 1).padStart(2, '0')}.webp`
);
```

**Note:** Option 1 is recommended because:
- Images in `public/` are optimized by Next.js
- Better for production deployment
- Follows Next.js best practices

## After Setup

1. Run `npm install`
2. Run `npm run dev`
3. Visit `http://localhost:3000/flipbook`

That's it! Your flipbook should work with all 102 pages.
