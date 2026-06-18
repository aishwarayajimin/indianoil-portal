import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ─── Performance ────────────────────────────────────────────────
  compress: true,
  poweredByHeader: false,        // Remove X-Powered-By header
  reactStrictMode: true,

  // ─── Image optimisation ─────────────────────────────────────────
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,       // 1 day
  },

  // ─── Compiler options ───────────────────────────────────────────
  compiler: {
    removeConsole: process.env.NODE_ENV === "production"
      ? { exclude: ["error"] }   // Strip console.log in prod, keep console.error
      : false,
  },

  // ─── Experimental ───────────────────────────────────────────────
  experimental: {
    optimizePackageImports: ["lucide-react", "recharts"],
  },
};

export default nextConfig;
