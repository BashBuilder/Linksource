import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
  },
  async redirects() {
    return [
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/about_us",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/products__services",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/products__services/linksource_energy_efficiency_projects",
        destination: "/services/energy-efficiency-projects",
        permanent: true,
      },
      {
        source: "/contact_us",
        destination: "/contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
