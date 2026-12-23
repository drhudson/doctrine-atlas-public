import type { NextConfig } from "next";

const staticExport = process.env.STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // The default remains compatible with local vinext development and Vercel's
  // normal Next.js runtime. STATIC_EXPORT produces plain files for GitHub Pages
  // or any other static web host.
  output: staticExport ? "export" : undefined,
  trailingSlash: staticExport,
  basePath,
  assetPrefix: basePath || undefined,
  images: {
    unoptimized: staticExport,
  },
};

export default nextConfig;
