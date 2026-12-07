import { siteConfig } from "@/data/site";
import { projects } from "@/data/projects";

const LAST_MODIFIED = "2026-12-03T00:00:00.000Z";

export default function sitemap() {
  const baseUrl = siteConfig.url;
  const staticRoutes = [
    "",
    "/about",
    "/projects",
    "/gallery",
    "/career",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions"
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: project.featured ? 0.9 : 0.7
  }));

  return [...staticRoutes, ...projectRoutes];
}
