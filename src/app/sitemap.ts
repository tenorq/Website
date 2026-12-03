import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const pages: {
  path: string;
  priority: number;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
}[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/products", priority: 0.9, changeFrequency: "monthly" },
  { path: "/products/merchant-platform", priority: 0.9, changeFrequency: "monthly" },
  { path: "/products/khanak", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-03");
  return pages.map(({ path, priority, changeFrequency }) => ({
    url: path === "/" ? siteUrl : new URL(path, siteUrl).toString(),
    lastModified,
    changeFrequency,
    priority,
  }));
}
