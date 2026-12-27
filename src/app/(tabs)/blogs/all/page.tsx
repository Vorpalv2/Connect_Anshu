import Archive from "@/components/clientComp/AllBlogsComponent";
import { getAllPostsList } from "@/sanity/queries/blogqueries";

export const revalidate = 60;

export const metadata = {
  title: "Blogs - Anshu Anand",
};

export default async function AllBlogsPost() {
  const allBlogs = await getAllPostsList();
  // console.log(allBlogs)
  return (
    <>
      <Archive AllBlogs={allBlogs} />
      {/*<PostGrid allBlogs={allBlogs} />*/}
    </>
  );
}
