/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: works on Vercel and any static host.
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
