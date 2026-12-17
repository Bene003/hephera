import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/", destination: "/fr", permanent: false },
      { source: "/services", destination: "/fr/services", permanent: false },
      { source: "/contact", destination: "/fr/contact", permanent: false },
      // Old service pages, before the "time" offer.
      { source: "/fr/services/developpement-web", destination: "/fr/services/sites-web", permanent: true },
      { source: "/fr/services/seo", destination: "/fr/services/sites-web", permanent: true },
      { source: "/fr/services/conseil", destination: "/fr/services/conseil-ia", permanent: true },
      { source: "/en/services/web-development", destination: "/en/services/websites", permanent: true },
      { source: "/en/services/seo", destination: "/en/services/websites", permanent: true },
      { source: "/en/services/consulting", destination: "/en/services/ai-consulting", permanent: true },
    ];
  },
};

export default nextConfig;
