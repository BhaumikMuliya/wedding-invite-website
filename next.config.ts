import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Dev only: let phones reach the dev server through an ngrok tunnel or the local
  // network. Without this, Next blocks its dev scripts on those hosts, the page never
  // hydrates, and nothing (e.g. tapping the doors) responds.
  allowedDevOrigins: ["*.ngrok-free.app", "*.ngrok.app", "*.ngrok.io", "192.168.*.*"],
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
