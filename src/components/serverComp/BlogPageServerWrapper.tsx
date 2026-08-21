import { getPostsList } from "@/sanity/queries/blogqueries";
import PostGrid from "./PostGrid";

export default async function BlogPageServerWrapper() {
  const allBlogs = await getPostsList();

  return (
    <PostGrid allBlogs={allBlogs} />
  );
}
