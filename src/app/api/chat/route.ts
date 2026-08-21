import { google } from "@ai-sdk/google";
import { convertToModelMessages, createUIMessageStreamResponse, streamText,toUIMessageStream } from "ai";
import { client } from "@/sanity/lib/client";
import { gateway } from 'ai';


export async function POST(req: Request) {
  const { messages, pathname } = await req.json();
  console.log(pathname,"PN")

  let pageContent = "";

  // 1. Check route pattern and extract the slug
  if (pathname && pathname.startsWith("/blogs/")) {
    const slug = pathname.replace("/blogs/", "").trim();

    if (slug) {
      // 2. Fetch body text directly from Sanity using GROQ
      // GROQ's `pt::text()` converts PortableText blocks to plain text automatically
      const post = await client.fetch(
        `*[_type == "blogPost" && slug.current == $slug][0]{
          title,
          "plainText": array::join(content[defined(text)].text, "\n\n")
        }`,
        { slug }
      );

      if (post?.plainText) {
        pageContent = `
Current Article Title: "${post.title}"
Article Body:
"""
${post.plainText.slice(0, 6000)} {/* Truncate to prevent excessive token usage */}
"""`;
      }
    }
  }

  // 3. Inject page content into System Prompt
  const result = streamText({
    model: gateway("meta/llama-3.1-8b"),
    system: `You are an AI assistant for Aakash's personal blog.
Answer questions naturally and concisely.

${pageContent ? `Context about what the user is reading:\n${pageContent}` : "The user is browsing general pages."}`,
    messages:await convertToModelMessages(messages),
  });
  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });

}
