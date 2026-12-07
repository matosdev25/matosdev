import type { NextConfig } from "next";
import { siteUrl } from "./data/site";

const nextConfig: NextConfig = {
  async redirects() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: "www\\.matosdev\\.xyz" }],
      destination: `${siteUrl}/:path*`,
      permanent: true,
    }];
  },
  async headers() {
    return [{
      source: "/:locale(es|en)/:path*",
      headers: [{ key: "Content-Language", value: ":locale" }],
    }];
  },
};

export default nextConfig;
