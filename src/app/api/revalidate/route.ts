import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

/**
 * On-demand revalidation webhook for Sanity.
 * Configure a Sanity webhook to POST to /api/revalidate with header:
 *   x-revalidate-secret: <SANITY_REVALIDATE_SECRET>
 * and projection:
 *   { "slug": slug.current }
 */
export async function POST(req: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  const provided =
    req.headers.get("x-revalidate-secret") ||
    new URL(req.url).searchParams.get("secret");

  if (!secret || provided !== secret) {
    return NextResponse.json({ error: "Invalid secret" }, { status: 401 });
  }

  let slug: string | undefined;
  try {
    const body = (await req.json()) as {
      slug?: string | { current?: string };
    };
    slug =
      typeof body?.slug === "string" ? body.slug : body?.slug?.current;
  } catch {
    // Empty body is fine — we still revalidate listing pages
  }

  revalidatePath("/blogs");
  revalidatePath("/blogs/all");
  revalidatePath("/sitemap.xml");

  if (slug) {
    revalidatePath(`/blogs/${slug}`);
  }

  return NextResponse.json({
    revalidated: true,
    paths: ["/blogs", "/blogs/all", "/sitemap.xml", ...(slug ? [`/blogs/${slug}`] : [])],
  });
}
