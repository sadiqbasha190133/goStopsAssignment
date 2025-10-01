/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.ipms247.com",
      },
    ],
  },
};

export default nextConfig;
