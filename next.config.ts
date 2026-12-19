import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/financing", destination: "/finance/finance", permanent: true },
      { source: "/finance", destination: "/finance/finance", permanent: true },
      { source: "/portfolio", destination: "/projects", permanent: true },
      { source: "/our-projects", destination: "/projects", permanent: true },
      { source: "/get-an-estimate", destination: "/estimate", permanent: true },
      { source: "/careers", destination: "/join-our-team", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/videos/(.*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
