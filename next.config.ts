import type { NextConfig } from "next";

function stripCrossDriveDotSlash(val: unknown): unknown {
  if (typeof val === "string") {
    return val.replace(/^\.\/([A-Za-z]:\/)/, "$1");
  }
  if (Array.isArray(val)) {
    return val.map(stripCrossDriveDotSlash);
  }
  if (val && typeof val === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val)) {
      out[k] = stripCrossDriveDotSlash(v);
    }
    return out;
  }
  return val;
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingRoot: process.cwd(),
  images: {
    unoptimized: true,
  },
  webpack: (config) => {
    if (process.platform === "win32") {
      config.resolve.symlinks = false;
      const origEntry = config.entry;
      if (typeof origEntry === "function") {
        config.entry = async () => stripCrossDriveDotSlash(await origEntry());
      } else if (origEntry) {
        config.entry = stripCrossDriveDotSlash(origEntry);
      }
    }
    return config;
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/fonts/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
