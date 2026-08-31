/** @type {import('next').NextConfig} */
const nextConfig = {
  // "standalone" output produces a minimal, self-contained server bundle
  // (node_modules trimmed to only what's needed) — ideal for small Docker images.
  output: "standalone",

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },

  eslint: {
    // Lint is run separately in CI; don't fail production builds on lint warnings.
    ignoreDuringBuilds: false,
  },
};

export default nextConfig;
