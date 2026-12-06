import type { Metadata } from "next";

import { LocaleProvider } from "@/components/locale-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CLINIC_PROFILE } from "@/lib/clinic-profile";
import { languageAlternates, type Locale } from "@/lib/i18n";

const COPY = {
  en: {
    metaTitle: "Privacy Policy",
    metaDescription: "How NUV handles the information you share with the practice.",
    eyebrow: "Legal",
    title: "Privacy Policy",
    lead: "A short version, in plain English: we collect what we need to care for you, and nothing else.",
    updated: "Last updated — December 2026",
    sections: [
      {
        title: "What we collect",
        body: "When you send the contact form or book online we receive the name, email address, phone number and message you choose to give us. If you become a patient, your clinical records are kept separately in our practice management system.",
      },
      {
        title: "How we use it",
        body: "We use your details to answer your enquiry, arrange and confirm appointments, and send the occasional practice update if you ask for it. We do not sell or rent your information, and we do not pass it to advertisers.",
      },
      {
        title: "Who can see it",
        body: "Only the NUV team and the service providers who host our website and email. Where a specialist or laboratory is involved in your care, we share only what is clinically necessary and tell you first.",
      },
      {
        title: "Keeping it",
        body: "Enquiries that do not become appointments are deleted after twelve months. Clinical records are retained for the period required by local law and professional guidance.",
      },
      {
        title: "Your choices",
        body: `You can ask to see, correct or delete the information we hold about you at any time by emailing ${CLINIC_PROFILE.email}. You can also simply reply to any message from us and ask us to stop.`,
      },
    ],
    questions: "Questions about any of this? Write to",
    questionsEnd: "and a person will answer.",
  },
  ar: {
    metaTitle: "سياسة الخصوصية",
    metaDescription: "كيف تتعامل عيادة NUV مع المعلومات التي تشاركها معنا.",
    eyebrow: "قانوني",
    title: "سياسة الخصوصية",
    lead: "باختصار وبلغة بسيطة: نجمع فقط ما نحتاجه لرعايتك، ولا شيء غير ذلك.",
    updated: "آخر تحديث — ديسمبر 2026",
    sections: [
      {
        title: "ما الذي نجمعه",
        body: "عندما ترسل نموذج التواصل أو تحجز عبر الموقع، نستلم الاسم والبريد الإلكتروني ورقم الجوال والرسالة التي تختار مشاركتها. وإذا أصبحت مريضاً لدينا، تُحفظ سجلاتك الطبية بشكل منفصل في نظام إدارة العيادة.",
      },
      {
        title: "كيف نستخدمه",
        body: "نستخدم بياناتك للرد على استفسارك، وترتيب المواعيد وتأكيدها، وإرسال أخبار العيادة إذا طلبت ذلك. لا نبيع معلوماتك ولا نؤجرها، ولا نشاركها مع المعلنين.",
      },
      {
        title: "من يستطيع رؤيته",
        body: "فريق NUV فقط، والجهات التي تستضيف موقعنا وبريدنا الإلكتروني. وإذا شارك أخصائي أو مختبر في علاجك، نشارك فقط ما هو ضروري طبياً، ونخبرك بذلك مسبقاً.",
      },
      {
        title: "مدة الاحتفاظ",
        body: "الاستفسارات التي لا تتحول إلى مواعيد تُحذف بعد اثني عشر شهراً. أما السجلات الطبية فتُحفظ للمدة التي يتطلبها القانون المحلي والإرشادات المهنية.",
      },
      {
        title: "حقوقك",
        body: `يمكنك في أي وقت أن تطلب الاطلاع على معلوماتك أو تصحيحها أو حذفها، بمراسلتنا على ${CLINIC_PROFILE.email}. ويمكنك أيضاً الرد على أي رسالة منا وطلب التوقف عن مراسلتك.`,
      },
    ],
    questions: "عندك سؤال عن أي من هذا؟ راسلنا على",
    questionsEnd: "وسيرد عليك شخص حقيقي.",
  },
} as const;

export function privacyMetadata(lang: Locale): Metadata {
  const t = COPY[lang];
  return { title: t.metaTitle, description: t.metaDescription, alternates: languageAlternates("/privacy") };
}

export function PrivacyPage({ lang }: { lang: Locale }) {
  const t = COPY[lang];

  return (
    <LocaleProvider lang={lang}>
      <SiteHeader />

      <main id="main" className="flex-1">
        <section className="section">
          <div className="container top-spacer">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="h1 mt-6">{t.title}</h1>
            <p className="paragraph-lg mt-8 max-w-[40ch]">{t.lead}</p>
          </div>
        </section>

        <section className="section border-t">
          <div className="container xtra">
            <div className="row">
              <div className="col col-4">
                <p className="paragraph-sm">{t.updated}</p>
              </div>
              <div className="col col-8">
                {t.sections.map((section) => (
                  <div key={section.title} className="border-t border-[color:var(--ref-border)] py-8 last:border-b">
                    <h2 className="h3">{section.title}</h2>
                    <p className="paragraph-md mt-3 max-w-[52ch]">{section.body}</p>
                  </div>
                ))}
                <p className="paragraph-md mt-8 max-w-[52ch]">
                  {t.questions}{" "}
                  <a href={`mailto:${CLINIC_PROFILE.email}`} className="link-underline">
                    {CLINIC_PROFILE.email}
                  </a>{" "}
                  {t.questionsEnd}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </LocaleProvider>
  );
}
