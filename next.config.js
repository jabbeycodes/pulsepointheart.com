/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Hobby/team Image Optimization is currently returning
    // OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED (402). Serve
    // local assets directly so heroes/logos still load on *.vercel.app.
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
  },
}

module.exports = nextConfig
