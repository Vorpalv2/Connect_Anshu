'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CommandPalette, {
  filterItems,
  getItemIndex,
  useHandleOpenCommandPalette,
} from "react-cmdk";
import "react-cmdk/dist/cmdk.css";
import { getAllSlugsAndTitle } from "@/sanity/queries/blogqueries";

type PostSummary = { slug: string; title: string };

// Persists across component mounts within the same session
let cachedPosts: PostSummary[] | null = null;

export default function CMDPaletteModal() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [page] = useState<"root" | "blogs">("root");
  const [posts, setPosts] = useState<PostSummary[]>(cachedPosts || []);
  const [search, setSearch] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (cachedPosts) return;

    const fetchPosts = async () => {
      try {
        const allPosts = await getAllSlugsAndTitle();
        const extracted = (allPosts ?? []).filter((item) => item?.slug);
        cachedPosts = extracted;
        setPosts(extracted);
      } catch (error) {
        console.error("Failed to fetch CMDK posts:", error);
      }
    };

    fetchPosts();
  }, []);

  // Helper for fast client-side navigation + palette closing
  const navigateTo = (path: string) => {
    setIsOpen(false);
    setSearch("");
    router.push(path);
  };

  const filteredItems = filterItems(
    [
      {
        heading: "Home",
        id: "home",
        items: [
          {
            id: "me",
            children: "Me",
            icon: "HomeIcon",
            onClick: () => navigateTo("/"),
          },
          {
            id: "blogs",
            children: "Blogs",
            icon: "NewspaperIcon",
            onClick: () => navigateTo("/blogs"),
          },
          {
            id: "contact",
            children: "Contact",
            icon: "InformationCircleIcon",
            onClick: () => navigateTo("/contact"),
          },
        ],
      },
      {
        heading: "Blog Actions",
        id: "blog-actions",
        items: [
          {
            id: "create-post",
            children: "Create New Post",
            icon: "PlusIcon",
            onClick: () => {
              setIsOpen(false);
              setSearch("");
              window.open("/studio/structure/blogPost", "_blank", "noopener,noreferrer");
            },
          },
        ],
      },
      {
        heading: "Recent Posts",
        id: "recent-posts",
        items: posts.map((post, index) => ({
          id: `post-${index}`,
          children: post.title || post.slug,
          onClick: () => navigateTo(`/blogs/${post.slug}`),
        })),
      },
    ],
    search
  );

  useHandleOpenCommandPalette(setIsOpen);

  return (
    <CommandPalette
      onChangeSearch={setSearch}
      onChangeOpen={setIsOpen}
      search={search}
      isOpen={isOpen}
      page={page}
    >
      <CommandPalette.Page id="root">
        {filteredItems.length ? (
          filteredItems.map((list) => (
            <CommandPalette.List key={list.id} heading={list.heading}>
              {list.items.map(({ id, ...rest }) => (
                <CommandPalette.ListItem
                  key={id}
                  index={getItemIndex(filteredItems, id)}
                  {...rest}
                />
              ))}
            </CommandPalette.List>
          ))
        ) : (
          <CommandPalette.FreeSearchAction />
        )}
      </CommandPalette.Page>
      <CommandPalette.Page id="blogs">
        <></>
      </CommandPalette.Page>
    </CommandPalette>
  );
}
