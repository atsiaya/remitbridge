import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    // Keep links to the previous site structure working.
    return [
      { source: "/products", destination: "/", permanent: true },
      { source: "/solutions", destination: "/", permanent: true },
      { source: "/solutions/money-transfers", destination: "/remittance", permanent: true },
      { source: "/solutions/currency-exchange", destination: "/remittance", permanent: true },
      { source: "/solutions/mobile-topups", destination: "/", permanent: true },
      { source: "/solutions/esim", destination: "/", permanent: true },
      { source: "/docs", destination: "/developers", permanent: true },
      { source: "/api-docs", destination: "/developers", permanent: true },
      { source: "/blog", destination: "/", permanent: true },
      { source: "/download-app", destination: "/app", permanent: true },
      { source: "/register", destination: "/app", permanent: true },
      { source: "/get-started", destination: "/download", permanent: true },
      { source: "/waitlist", destination: "/download", permanent: true },
    ];
  },
};

export default nextConfig;
