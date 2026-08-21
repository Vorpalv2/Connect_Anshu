'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CommandPalette, {
  filterItems,
  getItemIndex,
  useHandleOpenCommandPalette,
} from "react-cmdk";
import "react-cmdk/dist/cmdk.css";
import { getAllSlugs} from "@/sanity/queries/blogqueries";

// Persists across component mounts within the same session
let cachedSlugs: string[] | null = null;

export default function CMDPaletteModal() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [page, setPage] = useState<"root" | "blogs">("root");
  const [slugs, setSlugs] = useState<string[]>(cachedSlugs || []);
  const [search, setSearch] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (cachedSlugs) return;

    const fetchSlugs = async () => {
      try {
        const allSlugs = await getAllSlugs();
        const extracted = allSlugs?.map((item) => item.slug) ?? [];
        cachedSlugs = extracted;
        setSlugs(extracted);
      } catch (error) {
        console.error("Failed to fetch CMDK slugs:", error);
      }
    };

    fetchSlugs();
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
            onClick: () => navigateTo("/studio/structure/blogPost"),
          },
        ],
      },
      {
        heading: "Recent Posts",
        id: "recent-posts",
        items: slugs.map((slug, index) => ({
          id: `post-${index}`,
          children: slug,
          onClick: () => navigateTo(`/blogs/${slug}`),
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
