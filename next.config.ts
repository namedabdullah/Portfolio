import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow locally-served SVG placeholders through next/image.
    // Sandboxed + CSP'd so the SVGs can't execute scripts.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
