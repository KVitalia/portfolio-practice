"use server";

import { Resend } from "resend";

export type ContactFormValues = {
  name: string;
  email: string;
  message: string;
};

export type ContactFormErrors = Partial<ContactFormValues>;

export type ContactFormState = {
  values: ContactFormValues;
  errors: ContactFormErrors;
  success: boolean;
  sendError: boolean;
};

const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MESSAGE_MAX_LENGTH = 1000;

export async function submitContactForm(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const honeypot = String(formData.get("topic-reference") ?? "").trim();

  const values: ContactFormValues = { name, email, message };

  if (honeypot) {
    return { values, errors: {}, success: true, sendError: false };
  }

  const errors: ContactFormErrors = {};

  if (!name) {
    errors.name = "Enter your name";
  }

  if (!email) {
    errors.email = "Enter your email";
  } else if (!EMAIL_FORMAT.test(email)) {
    errors.email = "Email needs an @ and a domain, like name@example.com";
  }

  if (!message) {
    errors.message = "Enter your message";
  } else if (message.length > MESSAGE_MAX_LENGTH) {
    errors.message = "Message can't go over 1000 characters";
  }

  if (Object.keys(errors).length > 0) {
    return { values, errors, success: false, sendError: false };
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);

    const { error } = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: "vital24@gmail.com",
      replyTo: email,
      subject: `Request from the site from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
    });

    if (error) {
      console.error("Failed to send contact form email:", error);
      return { values, errors: {}, success: false, sendError: true };
    }
  } catch (error) {
    console.error("Failed to send contact form email:", error);
    return { values, errors: {}, success: false, sendError: true };
  }

  return { values, errors: {}, success: true, sendError: false };
}
