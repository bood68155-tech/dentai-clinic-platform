"use server";

import type { ContactState } from "@/lib/form-state";

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/**
 * The public contact form.
 *
 * Mirrors the reference form's fields — first name, last name, email, phone,
 * how you heard about us, subject and message — and validates every one of
 * them on the server so the page never acknowledges a message it would not
 * have accepted. There is no mail provider in this deployment yet, so the
 * submission is written to the function log; swap the `console.info` for the
 * front-desk inbox or CRM call when one exists.
 */
const MESSAGES = {
  en: {
    required: "Required",
    email: "Enter a valid email address",
    phone: "Enter a valid phone number",
    tooLong: "Keep it under 5000 characters",
    incomplete: "Please complete the required fields.",
    success: "Thank you! Your message has been received.",
  },
  ar: {
    required: "مطلوب",
    email: "أدخل بريداً إلكترونياً صحيحاً",
    phone: "أدخل رقم جوال صحيحاً",
    tooLong: "اجعل الرسالة أقل من 5000 حرف",
    incomplete: "يرجى إكمال الحقول المطلوبة.",
    success: "شكراً لك! استلمنا رسالتك.",
  },
} as const;

export async function sendContactMessageAction(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const firstName = text(formData, "firstName");
  const lastName = text(formData, "lastName");
  const email = text(formData, "email");
  const phone = text(formData, "phone");
  const hear = text(formData, "hear");
  const subject = text(formData, "subject");
  const message = text(formData, "message");
  const m = MESSAGES[text(formData, "locale") === "ar" ? "ar" : "en"];

  const errors: Record<string, string> = {};
  if (!firstName) errors.firstName = m.required;
  if (!lastName) errors.lastName = m.required;
  if (!email) {
    errors.email = m.required;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = m.email;
  }
  if (phone && phone.replace(/\D/g, "").length < 7) {
    errors.phone = m.phone;
  }
  if (!subject) errors.subject = m.required;
  if (!message) {
    errors.message = m.required;
  } else if (message.length > 5000) {
    errors.message = m.tooLong;
  }

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: m.incomplete, errors };
  }

  console.info("contact message", {
    name: `${firstName} ${lastName}`.trim(),
    email,
    phone,
    hear,
    subject,
    message,
  });

  return {
    status: "success",
    message: m.success,
  };
}
