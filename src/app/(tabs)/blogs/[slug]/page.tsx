import BlogArticle from "@/components/clientComp/BlogArticle";
import NotFound from "@/components/clientComp/notfound";
import { resolveImageUrl } from "@/sanity/lib/image";
import {
  getAllSlugs,
  getPostBySlug,
  getRelatedPosts,
} from "@/sanity/queries/blogqueries";
import type { Metadata } from "next";

export const revalidate = 3600;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  try {
    const slugs = await getAllSlugs();
    return (slugs ?? [])
      .filter((item) => Boolean(item?.slug))
      .map(({ slug }) => ({ slug }));
  } catch {
    return [];
  }
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  const ogImage = resolveImageUrl(post.coverImage, {
    width: 1200,
    height: 630,
    quality: 85,
  });

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: post.author?.name ? [post.author.name] : undefined,
      tags: post.tags,
      images: ogImage
        ? [{ url: ogImage, width: 1200, height: 630, alt: post.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: ogImage ? [ogImage] : undefined,
    },
  };
};

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return <NotFound />;

  let relatedPosts: Awaited<ReturnType<typeof getRelatedPosts>> = [];
  if (post.categories?.length) {
    try {
      relatedPosts = (await getRelatedPosts(slug, post.categories)) ?? [];
    } catch {
      relatedPosts = [];
    }
  }

  return <BlogArticle post={post} slug={slug} relatedPosts={relatedPosts} />;
}
