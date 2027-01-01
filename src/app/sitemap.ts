import type { MetadataRoute } from "next";
import { engineeringProjects } from "@/data/engineeringProjects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://noury-portfolio.vercel.app";

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/engineering",
    "/creative",
    "/about",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.85,
  }));

  const caseStudyRoutes: MetadataRoute.Sitemap = engineeringProjects.map(
    (project) => ({
      url: `${baseUrl}/engineering/${project.slug}`,
      changeFrequency: "monthly",
      priority: project.featured ? 0.8 : 0.7,
    })
  );

  return [...staticRoutes, ...caseStudyRoutes];
}
