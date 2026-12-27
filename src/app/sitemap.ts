import type { MetadataRoute } from "next";
import { getPostsList } from "@/sanity/queries/blogqueries";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.anshuanand.com"
).replace(/\/$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/blogs`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/blogs/all`, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.6 },
  ];

  try {
    const posts = await getPostsList();
    const postRoutes: MetadataRoute.Sitemap = (posts ?? [])
      .filter((p) => Boolean(p?.slug))
      .map((post) => ({
        url: `${SITE_URL}/blogs/${post.slug}`,
        lastModified: post.date ? new Date(post.date) : undefined,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      }));

    return [...staticRoutes, ...postRoutes];
  } catch {
    return staticRoutes;
  }
}
