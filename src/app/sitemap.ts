import type { MetadataRoute } from "next";
import { posts } from "@/data/posts";
import { services } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://example.com";
  const staticRoutes = ["", "/services", "/service-area", "/about", "/contact", "/blog", "/privacy", "/terms"];
  return [
    ...staticRoutes.map((route) => ({ url: `${base}${route || "/"}` })),
    ...services.map((service) => ({ url: `${base}/services/${service.slug}` })),
    ...posts.map((post) => ({ url: `${base}/blog/${post.slug}` })),
  ];
}
