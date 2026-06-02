import type { MetadataRoute } from "next";

const BASE_URL = "https://flowstackai.me";

const ROUTES = ["", "/article", "/category", "/tools", "/comparison"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));
}
