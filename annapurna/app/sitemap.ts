import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://annapurna.local";
  const routes = [
    "",
    "/restaurants",
    "/deals",
    "/favorites",
    "/orders",
    "/membership",
    "/referral",
    "/rider",
    "/about",
    "/help",
    "/privacy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
