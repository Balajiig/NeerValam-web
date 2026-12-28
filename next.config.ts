import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  // Keeps Next.js inside this folder even when a parent folder has its own package-lock.json.
  turbopack: { root: __dirname },
};

export default config;
