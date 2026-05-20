/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Modern image formats for the rare raster asset (e.g. hero/OG image).
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
