import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 移除standalone模式，Vercel不需要
  // output: 'standalone',
  images: {
    unoptimized: true,
    domains: ['*'], // 允许所有域名的图片
  },
  // 生产环境优化
  compress: true,
  poweredByHeader: false,
  // Vercel优化
  swcMinify: true,
};

export default nextConfig;
