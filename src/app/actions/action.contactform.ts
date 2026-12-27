"use server";

import { headers } from "next/headers";
import ContactEmail from "@/components/Resend/ContactEmail";
import { Resend } from "resend";
import { checkRateLimit, extractClientIp } from "@/upstash/ratelimit";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function ActionContactForm(formdata: FormData) {
  const ip = extractClientIp(await headers());
  const rate = await checkRateLimit(ip, {
    prefix: "contact",
    limit: 5,
    windowSeconds: 600,
  });

  if (!rate.allowed) {
    return {
      success: false,
      error: "Too many submissions. Please try again in a few minutes.",
    };
  }

  const name = String(formdata.get("name") ?? "").trim();
  const email = String(formdata.get("email") ?? "").trim();
  const message = String(formdata.get("message") ?? "").trim();

  if (!name || name.length > 120) {
    return { success: false, error: "Please enter a valid name." };
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return { success: false, error: "Please enter a valid email address." };
  }
  if (!message || message.length > 5000) {
    return {
      success: false,
      error: "Please enter a message (under 5000 characters).",
    };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const from =
    process.env.RESEND_FROM_EMAIL || "Contact Form <onboarding@resend.dev>";

  try {
    const data = await resend.emails.send({
      from,
      to: "connect@anshuanand.com",
      replyTo: email,
      subject: `⚡ New Message from ${name}`,
      react: ContactEmail({
        name,
        email,
        message,
      }),
    });

    return { success: true, data };
  } catch (error) {
    return { success: false, error };
  }
}
