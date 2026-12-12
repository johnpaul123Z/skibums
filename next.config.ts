import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Puppeteer must stay external so Next does not bundle it away from
  // the Chrome cache installed during the Render build.
  serverExternalPackages: ["puppeteer", "@puppeteer/browsers"],
};

export default nextConfig;
