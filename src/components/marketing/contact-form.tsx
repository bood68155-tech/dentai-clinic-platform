"use client";

import { useActionState, useState } from "react";

import { sendContactMessageAction } from "@/app/contact/actions";
import { useLocale } from "@/components/locale-provider";
import { Roll } from "@/components/marketing/roll";
import { whatsappLink } from "@/lib/clinic-profile";
import { initialContactState } from "@/lib/form-state";

const COPY = {
  en: {
    firstName: "First Name*",
    lastName: "Last Name*",
    email: "Email*",
    phone: "Phone",
    hear: "How did you hear about us?",
    selectOne: "Select one...",
    heard: ["Search engine", "Social media", "Word of mouth", "Advertisement", "Walk in", "Other"],
    subject: "Subject*",
    message: "Message*",
    messagePlaceholder: "Start typing your message...",
    sending: "Sending...",
    submit: "Submit",
    whatsappNote: "For the fastest reply, send the same message to the front desk on WhatsApp:",
    whatsappButton: "Send on WhatsApp",
    whatsappIntro: "Hello NUV, I sent a message through the website:",
  },
  ar: {
    firstName: "الاسم الأول*",
    lastName: "اسم العائلة*",
    email: "البريد الإلكتروني*",
    phone: "رقم الجوال",
    hear: "كيف عرفت عنا؟",
    selectOne: "اختر واحداً...",
    heard: ["محرك بحث", "مواقع التواصل الاجتماعي", "من صديق أو قريب", "إعلان", "مررت بالعيادة", "غير ذلك"],
    subject: "الموضوع*",
    message: "الرسالة*",
    messagePlaceholder: "اكتب رسالتك هنا...",
    sending: "جارٍ الإرسال...",
    submit: "إرسال",
    whatsappNote: "لأسرع رد، أرسل نفس الرسالة لمكتب الاستقبال على واتساب:",
    whatsappButton: "أرسل على واتساب",
    whatsappIntro: "مرحباً NUV، أرسلت رسالة عبر الموقع:",
  },
} as const;

/**
 * The reference contact form in full: paired name and contact rows, a
 * full-width "how did you hear about us" select, subject, and a ruled message
 * box. Labels sit at the left edge of each row and the value fills the rest,
 * with a single hairline under every row.
 */
export function ContactForm() {
  const lang = useLocale();
  const t = COPY[lang];
  const [draft, setDraft] = useState<{ name: string; subject: string; message: string } | null>(null);
  const [state, formAction, pending] = useActionState(
    sendContactMessageAction,
    initialContactState,
  );

  if (state.status === "success") {
    const text = draft
      ? `${t.whatsappIntro}\n${draft.name}\n${draft.subject}\n\n${draft.message}`
      : t.whatsappIntro;
    return (
      <div className="flex min-h-[20rem] flex-col items-start gap-5 border-t border-[color:var(--ref-border)] pt-6">
        <p className="paragraph-lg text-[color:var(--ref-gold)]">{state.message}</p>
        <p className="paragraph-md max-w-[40ch]">{t.whatsappNote}</p>
        <a href={whatsappLink(text)} target="_blank" rel="noreferrer" className="button">
          <Roll>{t.whatsappButton}</Roll>
        </a>
      </div>
    );
  }

  const error = (name: string) =>
    state.errors?.[name] ? <span className="input-error">{state.errors[name]}</span> : null;

  return (
    <form
      action={formAction}
      noValidate
      className="form-contact"
      onSubmit={(event) => {
        const data = new FormData(event.currentTarget);
        const value = (key: string) => String(data.get(key) ?? "").trim();
        setDraft({
          name: `${value("firstName")} ${value("lastName")}`.trim(),
          subject: value("subject"),
          message: value("message"),
        });
      }}
    >
      <input type="hidden" name="locale" value={lang} />
      <div className="input-group cell-divide">
        <label htmlFor="firstName" className="input-label">
          {t.firstName}
        </label>
        <input
          id="firstName"
          name="firstName"
          type="text"
          required
          maxLength={256}
          autoComplete="given-name"
          className="input-form"
          aria-invalid={state.errors?.firstName ? true : undefined}
        />
        {error("firstName")}
      </div>

      <div className="input-group">
        <label htmlFor="lastName" className="input-label">
          {t.lastName}
        </label>
        <input
          id="lastName"
          name="lastName"
          type="text"
          required
          maxLength={256}
          autoComplete="family-name"
          className="input-form"
          aria-invalid={state.errors?.lastName ? true : undefined}
        />
        {error("lastName")}
      </div>

      <div className="input-group cell-divide">
        <label htmlFor="email" className="input-label">
          {t.email}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          dir="ltr"
          required
          maxLength={256}
          autoComplete="email"
          className="input-form"
          aria-invalid={state.errors?.email ? true : undefined}
        />
        {error("email")}
      </div>

      <div className="input-group">
        <label htmlFor="phone" className="input-label">
          {t.phone}
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          dir="ltr"
          maxLength={256}
          autoComplete="tel"
          className="input-form"
          aria-invalid={state.errors?.phone ? true : undefined}
        />
        {error("phone")}
      </div>

      <div className="input-group col-span-full">
        <label htmlFor="hear" className="input-label">
          {t.hear}
        </label>
        <select id="hear" name="hear" defaultValue="" className="input">
          <option value="">{t.selectOne}</option>
          {t.heard.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="input-group col-span-full">
        <label htmlFor="subject" className="input-label">
          {t.subject}
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          maxLength={256}
          className="input-form"
          aria-invalid={state.errors?.subject ? true : undefined}
        />
        {error("subject")}
      </div>

      <div className="input-group textarea col-span-full">
        <label htmlFor="message" className="input-label">
          {t.message}
        </label>
        <textarea
          id="message"
          name="message"
          required
          maxLength={5000}
          placeholder={t.messagePlaceholder}
          className="input-form-message"
          aria-invalid={state.errors?.message ? true : undefined}
        />
        {error("message")}
      </div>

      {state.errors && Object.keys(state.errors).length > 0 ? (
        <p role="alert" className="form-error-box col-span-full">
          {state.message}
        </p>
      ) : null}

      <div className="col-span-full mt-8">
        <button type="submit" disabled={pending} className="button">
          <Roll>{pending ? t.sending : t.submit}</Roll>
        </button>
      </div>
    </form>
  );
}
