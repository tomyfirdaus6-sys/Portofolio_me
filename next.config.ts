import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Di Next.js versi terbaru, menggunakan remotePatterns jauh lebih disarankan daripada domains
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.pinimg.com', // Menyetujui domain Pinterest sesuai modul
      },
    ],
  },
};

export default nextConfig;