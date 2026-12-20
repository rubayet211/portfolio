import { getSiteUrl } from "@/lib/metadata";
import { projects } from "@/content/projects";
import { articles } from "@/content/writing";

export default function sitemap() {
  const siteUrl = getSiteUrl();
  const staticPaths = [
    "/",
    "/work",
    "/products",
    "/services",
    "/hire-me",
    "/about",
    "/writing",
    "/contact",
    "/resume",
  ];

  const dynamicPaths = [
    ...projects.map((p) => `/work/${p.slug}`),
    ...articles.map((a) => `/writing/${a.slug}`),
  ];

  return [...staticPaths, ...dynamicPaths].map((path) => ({
    url: new URL(path, siteUrl).toString(),
    lastModified: new Date("2026-12-20"),
  }));
}
