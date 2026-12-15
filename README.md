# Jeffrey Tang’s portfolio

Use Node.js 22.23.4 or later and npm. Run `npm ci` and `npm run dev` for local development. Run `npm run check`, `npm run format:check`, and `npm run build` before deploying. Use `npm run preview` to serve the static build.

Astro builds the homepage and the albums listed in `photos/albums.json`. Place images in the matching directory under `photos/` in filename order. Sections reuse the named directories. Sharp generates responsive thumbnails and larger lightbox images at build time.

Vercel deploys `dist/` from `main`. The homepage uses the original portrait JPEG as a fallback alongside responsive WebP images.
