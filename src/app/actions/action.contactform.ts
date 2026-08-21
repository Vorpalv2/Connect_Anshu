"use server"

import ContactEmail from "@/components/Resend/ContactEmail"
import { Resend } from "resend"

export default async function ActionContactForm(formdata:FormData) {

  const resend = new Resend(process.env.RESEND_API_KEY);


  const name = formdata.get("name") as string;
  const email = formdata.get("email") as string;
  const message = formdata.get("message") as string;



  try {
    const data = await resend.emails.send({
      from: "Contact Form <onboarding@resend.dev>", // Or your custom verified domain
      to: "contact@anshuanand.in",
      replyTo: `${ email }`, // Pressing reply in Gmail will automatically hit the sender
      subject: `⚡ New Message from ${name}`,
      react: ContactEmail({
        name: name,
        email: email,
        message: message,
      }),
    });

    return { success: true, data };
  } catch (error) {
    return { success: false, error };
  }
}
