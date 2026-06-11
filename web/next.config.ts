import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // 静态导出后由 CDN / Nginx 托管 out/；headers() 仅对 next start 生效，此处不配置
};

export default nextConfig;
