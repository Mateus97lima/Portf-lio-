import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  sassOptions: {
    includePaths: [path.join(process.cwd(), "src", "shared", "styles")],
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
