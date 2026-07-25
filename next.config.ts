import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This is a pure marketing page with no API routes or server-side data -
  // it only links out to the real app's URL - so a static export works
  // perfectly and lets it be hosted anywhere (or previewed locally with
  // zero server setup).
  output: "export",
};

export default nextConfig;
