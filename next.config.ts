import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Font files never change, so browsers can keep them.
  async headers() {
    return [{ source: "/fonts/:file", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }];
  },
};

export default nextConfig;
