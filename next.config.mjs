/**
 * Next.js configuration.
 *
 * Design goals:
 * - Maximum static optimization (every route is statically generated).
 * - Strict production hygiene (React strict mode, no leaking source maps).
 * - Long-lived immutable caching for hashed static assets.
 * - Security headers that satisfy Lighthouse "Best Practices".
 */

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  // Drop console.* in production bundles (keeps errors/warnings for observability).
  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },

  images: {
    // Modern formats first; Next negotiates the best the browser supports.
    formats: ["image/avif", "image/webp"],
    // Add remote hosts here as the portfolio grows (e.g. a CMS or CDN).
    remotePatterns: [],
  },

  // Security + caching headers. `headers()` only applies to the Node/Edge runtime,
  // so if you later switch to a fully static `output: "export"`, replicate these at the CDN.
  async headers() {
    const securityHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "X-DNS-Prefetch-Control", value: "on" },
    ];

    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // Next emits content-hashed asset filenames, so they are safe to cache forever.
        source: "/_next/static/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
