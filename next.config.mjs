const isStaticExport = process.env.STATIC_EXPORT === "true";
const configuredBasePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  // Generate static files only if STATIC_EXPORT=true is explicitly set
  ...(isStaticExport ? { output: "export" } : {
    async redirects() {
      const caseStudySlugs = [
        "digital-marketing-case-study-tim-hortons-branding",
        "digital-marketing-case-study-kaziranga-university-branding",
        "digital-marketing-case-study-puneri-paltan-branding",
        "digital-marketing-case-study-kumar-resorts",
        "digital-marketing-case-study-patna-pirates",
        "digital-marketing-case-study-puneri-paltan",
        "digital-marketing-case-study-paltan-sobat-aarti",
        "digital-marketing-instagram-ar-filter-case-study",
        "digital-marketing-ugc-case-study-thanks-to-suhana",
        "social-media-case-study-ipl-indian-food-league-campaign",
        "digital-marketing-case-study-bengal-warriors",
        "digital-marketing-case-study-readify",
        "digital-marketing-case-study-reevive",
        "digital-marketing-case-study-colors-of-freedom",
        "digital-marketing-case-study-shades-of-summer",
      ];

      return [
        {
          source: "/who-we-are-digital-agency/",
          destination: "/who-we-are/",
          permanent: true,
        },
        {
          source: "/faqs/",
          destination: "/faq/",
          permanent: true,
        },
        {
          source: "/our-expertise/digital-marketing-services/Search-Engine-Optimization-SEO/",
          destination: "/our-expertise/digital-services/seo/",
          permanent: true,
        },
        {
          source: "/our-expertise/design-services/logo-designing/",
          destination: "/our-expertise/design-services/logo-design/",
          permanent: true,
        },
        {
          source: "/best-digital-marketing-case-studies/",
          destination: "/case-studies/",
          permanent: true,
        },
        ...caseStudySlugs.map((slug) => ({
          source: `/${slug}/`,
          destination: `/case-studies/${slug}/`,
          permanent: true,
        })),
      ];
    },
  }),

  // Images config
  images: {
    unoptimized: true,
  },

  // Optional: avoids trailing slash issues on Apache
  trailingSlash: true,

  // Expose the base path to the client code (empty for root domain / Vercel / VPS)
  env: {
    NEXT_PUBLIC_BASE_PATH: configuredBasePath,
  },

  // Only set basePath / assetPrefix when explicitly deploying under a subdirectory
  ...(configuredBasePath
    ? {
        basePath: configuredBasePath,
        assetPrefix: configuredBasePath,
      }
    : {}),
};

export default nextConfig;
