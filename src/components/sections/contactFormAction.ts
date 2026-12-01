"use server";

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
    return { values, errors: {}, success: true };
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
    return { values, errors, success: false };
  }

  return { values, errors: {}, success: true };
}
