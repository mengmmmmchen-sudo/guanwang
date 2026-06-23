import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // 静态托管需 out/en/index.html；trailingSlash 让 /en/ 在 Nginx/CDN 上可直接访问
  trailingSlash: true,
};

export default nextConfig;
