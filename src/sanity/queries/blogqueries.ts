// blogQueries.ts
// GROQ queries + TypeScript types that map Sanity documents → your Post type.
// Usage: import these into your Next.js app and call them with your sanity client.

import { createClient, groq } from "next-sanity";
import type { ImageFieldValue } from "@/sanity/lib/image";

// ─── Sanity client (embedded / App Router) ────────────────────────────────────
// Replace the values below with your actual project config.
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2024-01-01",
  useCdn: process.env.NODE_ENV === "production",
});

// ─── GROQ fragment helpers ────────────────────────────────────────────────────

const IMAGE_ASSET_FIELDS = `
  asset->{
    _id,
    url,
    metadata {
      lqip,
      dimensions { width, height }
    }
  },
  crop,
  hotspot,
  alt
`;

const AUTHOR_PROJECTION = `
  author {
    name,
    "avatar": select(
      defined(avatar.asset) => avatar { ${IMAGE_ASSET_FIELDS} },
      avatar
    ),
    bio
  }
`;

const COVER_IMAGE_PROJECTION = `
  "coverImage": select(
    defined(coverImage.asset) => coverImage { ${IMAGE_ASSET_FIELDS} },
    coverImage
  )
`;

const CONTENT_FRAGMENT = groq`
  content[] {
    _type,
    // paragraph
    _type == "paragraphBlock" => { "type": "paragraph", text },
    // heading — unwrap slug.current → id
    _type == "headingBlock"   => { "type": "heading", text, "id": id.current },
    // quote
    _type == "quoteBlock"     => { "type": "quote", text, cite },
    // image (supports both uploaded Sanity image assets and legacy URL strings)
    _type == "imageBlock"     => {
      "type": "image",
      "image": select(
        defined(image.asset) => image { ${IMAGE_ASSET_FIELDS} },
        null
      ),
      src,
      alt,
      caption
    },
    // video (supports uploaded Sanity video files and YouTube/Vimeo embed URLs)
    _type == "videoBlock"     => {
      "type": "video",
      "url": video.asset->url,
      "mimeType": video.asset->mimeType,
      embedUrl,
      "poster": select(
        defined(poster.asset) => poster { ${IMAGE_ASSET_FIELDS} },
        null
      ),
      caption,
      autoplay
    },
    // list
    _type == "listBlock"      => { "type": "list", items },
    _type == "tableBlock" => {
      "type": "table",
      caption,
      hasHeaderRow,
      rows[]{ cells[]{ value } }
    },
  }
`;

// ─── Full post query (single slug) ───────────────────────────────────────────

// *[_type == "blogPost"&&slug.current==$slug]
export const POST_QUERY = groq`
  *[_type == "blogPost"&&slug.current == $slug][0] {
    "slug":        slug.current,
    title,
    excerpt,
    categories,
    tags,
    ${AUTHOR_PROJECTION},
    "date":        date,
    readTime,
    ${COVER_IMAGE_PROJECTION},
    toc[]          { "id": id, label },
    ${CONTENT_FRAGMENT}
  }
`;

// ─── All slugs (for generateStaticParams) ────────────────────────────────────

export const ALL_SLUGS_QUERY = groq`
  *[_type == "blogPost"] { "slug": slug.current }
`;

export const ALL_SLUGS_AND_TITLE_QUERY = groq`
  *[_type == "blogPost"] { "slug": slug.current, title }`;

// --- View Count with Slug---
export const VIEW_COUNT_QUERY = groq`
*[_type == "blogPost" && slug.current == $slug][0].viewsCount`;

// ─── Listing query (index page / related posts) ───────────────────────────────

export const GET_TITLE_BY_SLUG = groq`
  *[_type == "blogPost"  && slug.current == $slug][0] {
    "slug":   slug.current,
    title,
  }
`;
export const POSTS_LIST_QUERY = groq`
  *[_type == "blogPost"] | order(date desc) {
    "slug":   slug.current,
    title,
    excerpt,
    categories,
    tags,
    "date":   date,
    readTime,
    ${COVER_IMAGE_PROJECTION},
    ${AUTHOR_PROJECTION},
  }
`;

// ───  All Blog Listing query ───────────────────────────────

export const ALL_POSTS_LIST_QUERY = groq`
  *[_type == "blogPost"] {
    "slug":   slug.current,
    title,
    excerpt,
    categories,
    tags,
    "date":   date,
    readTime,
    ${COVER_IMAGE_PROJECTION},
    ${AUTHOR_PROJECTION},
  }
`;

// -----Featured Post Query ------

export const FEATURED_QUERY = groq`*[_type == "blogPost" && featured == $isFeatured][0]{
  tags,
  title,
  excerpt,
  date,
  readTime,
  categories,
  "slug":slug.current
}`;

// ─── Related posts (same category, excluding current slug) ───────────────────

export const RELATED_POSTS_QUERY = groq`
  *[
    _type == "blogPost"
    && slug.current != $slug
    && count((categories[])[@ in $categories]) > 0
  ] | order(date desc) [0..2] {
    "slug":   slug.current,
    title,
    excerpt,
    categories,
    "date":   date,
    readTime,
    ${COVER_IMAGE_PROJECTION},
    ${AUTHOR_PROJECTION},
  }
`;

// ─── TypeScript types (mirrors your existing Post / ContentBlock) ─────────────

export type SanityContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string; id: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "image"; image?: ImageFieldValue; src?: string; alt: string; caption?: string }
  | {
      type: "video";
      url?: string | null;
      mimeType?: string | null;
      embedUrl?: string | null;
      poster?: ImageFieldValue;
      caption?: string | null;
      autoplay?: boolean;
    }
  | { type: "list"; items: string[] }
  | {
      type: "table";
      caption?: string;
      hasHeaderRow: boolean;
      rows: { cells: { value: string }[] }[];
    };

export type SanityPost = {
  slug: string;
  title: string;
  excerpt: string;
  categories: string[];
  tags: string[];
  author: { name: string; avatar: ImageFieldValue; bio: string };
  date: string; // 'YYYY-MM-DD' from Sanity → format in UI
  readTime: string;
  coverImage: ImageFieldValue;
  toc: { id: string; label: string }[];
  content: SanityContentBlock[];
};

// ─── Fetch helpers ────────────────────────────────────────────────────────────

// export async function getPostBySlug(slug: string): Promise<SanityPost | null> {
//   const searchSlug = await slug
//   return client.fetch<SanityPost | null>(POST_QUERY, { slug:searchSlug })
// }
export async function getPostBySlug(slug: string): Promise<SanityPost | null> {
  if (!slug) return null;

  // Pass { slug } so it matches $slug in POST_QUERY
  const post = client.fetch<SanityPost | null>(POST_QUERY, { slug });
  // console.log(post)
  return post;
}

export async function getTitleBySlug(
  slug: string,
): Promise<{ slug: string; title: string } | null> {
  if (!slug) return null;

  // Pass { slug } so it matches $slug in POST_QUERY
  const post = client.fetch<SanityPost | null>(GET_TITLE_BY_SLUG, { slug });
  // console.log(post)
  return post;
}

export async function getAllSlugs(): Promise<{ slug: string }[]> {
  return client.fetch<{ slug: string }[]>(ALL_SLUGS_QUERY);
}
export async function getAllSlugsAndTitle(): Promise<
  { slug: string; title: string }[]
> {
  return client.fetch<{ slug: string; title: string }[]>(
    ALL_SLUGS_AND_TITLE_QUERY,
  );
}
export async function getFeaturedPost(
  isFeatured: boolean,
): Promise<SanityPost | null> {
  if (!isFeatured) return null;
  return client.fetch<SanityPost>(FEATURED_QUERY, { isFeatured });
}

export async function getPostsList(): Promise<SanityPost[]> {
  return client.fetch<SanityPost[]>(POSTS_LIST_QUERY);
}
export async function getAllPostsList(): Promise<SanityPost[]> {
  return client.fetch<SanityPost[]>(ALL_POSTS_LIST_QUERY);
}

export async function getViewCount(slug: string): Promise<number> {
  return client.fetch<number>(VIEW_COUNT_QUERY, { slug });
}

export async function getRelatedPosts(
  slug: string,
  categories: string[],
): Promise<SanityPost[]> {
  return client.fetch<SanityPost[]>(RELATED_POSTS_QUERY, { slug, categories });
}

// ─── Usage in app/blog/[slug]/page.tsx ───────────────────────────────────────
//
//   export async function generateStaticParams() {
//     const slugs = await getAllSlugs()
//     return slugs.map(({ slug }) => ({ slug }))
//   }
//
//   export default async function BlogPostPage({ params }: { params: { slug: string } }) {
//     const post = await getPostBySlug(params.slug)
//     if (!post) notFound()
//     return <BlogArticle post={post} />
//   }
