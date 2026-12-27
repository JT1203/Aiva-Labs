import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { PORTFOLIO_PROJECTS } from "@/data/work";
import { SITE_CONFIG } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { path: "", freq: "weekly", priority: 1.0 },
    { path: "/services", freq: "monthly", priority: 0.9 },
    { path: "/solutions", freq: "monthly", priority: 0.85 },
    { path: "/work", freq: "monthly", priority: 0.9 },
    { path: "/about", freq: "monthly", priority: 0.8 },
    { path: "/contact", freq: "monthly", priority: 0.85 },
    { path: "/privacy-policy", freq: "yearly", priority: 0.3 },
    { path: "/terms-and-conditions", freq: "yearly", priority: 0.3 },
  ].map(({ path, freq, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency: freq as "weekly" | "monthly" | "yearly",
    priority,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const workRoutes: MetadataRoute.Sitemap = PORTFOLIO_PROJECTS.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes, ...workRoutes];
}
