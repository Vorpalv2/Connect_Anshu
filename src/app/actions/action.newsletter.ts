"use server"

import NewsletterEmail from "@/components/Resend/NewsletterTemplate";
import { Resend } from "resend"

export default async function ActionNewsletter(formdata:FormData) {

  const resend = new Resend(process.env.RESEND_API_KEY);
  const email = formdata.get("email") as string;



  try {
    const data = await resend.emails.send({
      from: "Newsletter Form <onboarding@resend.dev>", // Or your custom verified domain
      to: "contact@anshuanand.in",
      // replyTo: `${ email }`, // Pressing reply in Gmail will automatically hit the sender
      subject: `⚡ New Subscriber from ${email}`,
      react: NewsletterEmail({
        email: email,
      }),
    });

    return { success: true, data };
  } catch (error) {
    return { success: false, error };
  }
}
