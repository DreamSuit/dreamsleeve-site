import type { NextConfig } from "next";

// On GitHub Pages the site is served from https://<user>.github.io/dreamsleeve-site/,
// so a base path is needed. Locally (and on Vercel) it stays at the root.
const basePath = process.env.GITHUB_PAGES === "true" ? "/dreamsleeve-site" : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
