const isProd = process.env.NODE_ENV === "production";
const isStaticExport = process.env.STATIC_EXPORT === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  // Generate static files only if STATIC_EXPORT=true is explicitly set
  ...(isStaticExport ? { output: "export" } : {
    async redirects() {
      return [
        {
          source: "/our-expertise/design-services/logo-designing/",
          destination: "/our-expertise/design-services/logo-design/",
          permanent: true,
        },
      ];
    },
  }),

  // Images config
  images: {
    unoptimized: true,
  },

  // Optional: avoids trailing slash issues on Apache
  trailingSlash: true,

  // Expose the base path to the client code
  env: {
    NEXT_PUBLIC_BASE_PATH: isProd ? "/test_link" : "",
  },

  // Since the app is hosted in a subdirectory in production
  ...(isProd
    ? {
        basePath: "/test_link",
        assetPrefix: "/test_link",
      }
    : {}),
};

export default nextConfig;
