/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // AVIF pesa menos; los navegadores que no lo admiten reciben WebP
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
