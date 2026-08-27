import type { MetadataRoute } from "next";

const routes = [
  "",
  "/about",
  "/initiatives",
  "/events",
  "/startups",
  "/team",
  "/join",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `https://ecell.polariscampus.com${route}`,
    lastModified: new Date(),
  }));
}
