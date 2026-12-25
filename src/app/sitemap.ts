import type { MetadataRoute } from "next";
import { areas } from "@/data/areas";
import { posts, postUpdated } from "@/data/posts";
import { services } from "@/data/services";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/services", "/service-area", "/about", "/contact", "/blog", "/privacy", "/terms"];
  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route),
      changeFrequency: route === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "/" ? 1 : 0.7,
    })),
    ...services.map((service) => ({
      url: absoluteUrl(`/services/${service.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...areas.map((area) => ({
      url: absoluteUrl(`/service-area/${area.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: postUpdated(post),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
