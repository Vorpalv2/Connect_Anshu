"use server"

import { headers } from "next/headers";
import NewsletterEmail from "@/components/Resend/NewsletterTemplate";
import { Resend } from "resend";
import { checkRateLimit, extractClientIp } from "@/upstash/ratelimit";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function ActionNewsletter(formdata: FormData) {
  const ip = extractClientIp(await headers());
  const rate = await checkRateLimit(ip, {
    prefix: "newsletter",
    limit: 5,
    windowSeconds: 600,
  });

  if (!rate.allowed) {
    return {
      success: false,
      error: "Too many requests. Please try again in a few minutes.",
    };
  }

  const email = String(formdata.get("email") ?? "").trim();

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return { success: false, error: "Please enter a valid email address." };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const from =
    process.env.RESEND_FROM_EMAIL || "Newsletter Form <onboarding@resend.dev>";

  try {
    const data = await resend.emails.send({
      from,
      to: "connect@anshuanand.com",
      subject: `⚡ New Subscriber from ${email}`,
      react: NewsletterEmail({
        email,
      }),
    });

    return { success: true, data };
  } catch (error) {
    return { success: false, error };
  }
}
