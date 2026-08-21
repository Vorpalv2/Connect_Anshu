import BlogArticle from "@/components/clientComp/BlogArticle";
import NotFound from "@/components/clientComp/notfound";
import View from "@/components/serverComp/ViewCount";
import { getPostBySlug, getTitleBySlug } from "@/sanity/queries/blogqueries";
import { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { slug } = await params;
  const post = await getTitleBySlug(slug);
  console.log(post);

  return {
    title: post?.title ?? "Blog",
  };
};

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return <NotFound />;
  return <BlogArticle post={post} slug={slug} />;
}
