import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { LocaleProvider } from "@/components/locale-provider";
import { AssistantWidget } from "@/components/marketing/assistant-widget";
import { ContactForm } from "@/components/marketing/contact-form";
import { Roll } from "@/components/marketing/roll";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CLINIC_PROFILE, whatsappLink } from "@/lib/clinic-profile";
import { UI, languageAlternates, localePath, type Locale } from "@/lib/i18n";

const MAP_SRC = "https://www.google.com/maps?q=Khan+Yunis+Gaza+Palestine&z=14&output=embed";

const COPY = {
  en: {
    metaTitle: "Contact",
    metaDescription: "Contact NUV in Khan Yunis, Gaza. Find the clinic, check hours, or send the front desk a message.",
    title: "Contact Us",
    lead: "Generally speaking, we’re always just a phone call away. Or a WhatsApp message, whatever you prefer.",
    faqTitle: "We’ve Got Your Smile and Your Back.",
    faqBody:
      "We’ve got some answers to frequently asked questions, but we’re always more than happy to answer any other questions about our services or your dental health. Don’t be shy about reaching out by phone, WhatsApp, email, or just popping by when you’re in the neighbourhood.",
    readFaqs: "Read FAQs",
    findUs: "Find Us",
    contact: "Contact",
    whatsapp: "WhatsApp",
    address: "Address",
    directions: "Get directions →",
    mapTitle: "Map showing NUV in Khan Yunis, Gaza",
    hours: "Hours",
    hoursList: [
      ["Monday – Wednesday", "09:00 – 18:00"],
      ["Thursday", "09:00 – 19:00"],
      ["Friday", "09:00 – 16:00"],
      ["Saturday", "09:00 – 13:00"],
      ["Sunday", "Closed"],
    ],
    access: "Getting here",
    accessBody: "The entrance is step-free. Call or WhatsApp us before your visit and we’ll guide you to the door.",
    shelfAlt: "A detail of the shelving at the NUV practice",
    comeTitle: "Come See Us",
    comeBody:
      "From preventive and restorative care to cosmetic and endodontic treatment, NUV does it all with the same unhurried, plain-spoken approach.",
  },
  ar: {
    metaTitle: "تواصل معنا",
    metaDescription: "تواصل مع عيادة NUV في خانيونس، غزة. اعرف مكان العيادة وساعات العمل، أو أرسل رسالة لمكتب الاستقبال.",
    title: "تواصل معنا",
    lead: "نحن دائماً على بُعد مكالمة واحدة. أو رسالة واتساب، كما تفضّل.",
    faqTitle: "نهتم بابتسامتك، ونقف إلى جانبك.",
    faqBody:
      "جمعنا إجابات لأكثر الأسئلة شيوعاً، لكننا سعداء دائماً بالرد على أي سؤال آخر عن خدماتنا أو صحة أسنانك. لا تتردد في التواصل معنا بالهاتف أو واتساب أو البريد الإلكتروني، أو مرّ علينا إذا كنت قريباً.",
    readFaqs: "الأسئلة الشائعة",
    findUs: "كيف تصل إلينا",
    contact: "التواصل",
    whatsapp: "واتساب",
    address: "العنوان",
    directions: "← الاتجاهات على الخريطة",
    mapTitle: "خريطة توضح موقع عيادة NUV في خانيونس، غزة",
    hours: "ساعات العمل",
    hoursList: [
      ["الإثنين – الأربعاء", "09:00 – 18:00"],
      ["الخميس", "09:00 – 19:00"],
      ["الجمعة", "09:00 – 16:00"],
      ["السبت", "09:00 – 13:00"],
      ["الأحد", "مغلق"],
    ],
    access: "الوصول إلى العيادة",
    accessBody: "المدخل بدون درج. اتصل بنا أو راسلنا على واتساب قبل زيارتك وسنرشدك حتى الباب.",
    shelfAlt: "تفاصيل الرفوف في عيادة NUV",
    comeTitle: "زورونا",
    comeBody: "من الوقاية والترميم إلى التجميل وعلاج العصب، نقدم في NUV كل ذلك بنفس الأسلوب الهادئ والواضح.",
  },
} as const;

export function contactMetadata(lang: Locale): Metadata {
  const t = COPY[lang];
  return { title: t.metaTitle, description: t.metaDescription, alternates: languageAlternates("/contact") };
}

export function ContactPage({ lang }: { lang: Locale }) {
  const t = COPY[lang];
  const ui = UI[lang];

  return (
    <LocaleProvider lang={lang}>
      <SiteHeader />

      <main id="main" className="flex-1">
        <section className="section">
          <div className="container top-spacer">
            <h1 className="h1">{t.title}</h1>
          </div>
        </section>

        <section className="section border-t">
          <div className="container xtra">
            <div className="row">
              <div className="col col-4">
                <p className="paragraph-lg max-w-[24ch]">{t.lead}</p>
              </div>
              <div className="col col-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        <section className="section green">
          <div className="container xtra">
            <div className="row">
              <div className="col col-4">
                <h2 className="h2 max-w-[16ch]">{t.faqTitle}</h2>
              </div>
              <div className="col col-8">
                <p className="paragraph-lg max-w-[44ch]">{t.faqBody}</p>
                <Link href={`${localePath(lang, "/new-patients")}#faq`} className="button light mt-8">
                  <Roll>{t.readFaqs}</Roll>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container xtra">
            <div className="row">
              <div className="col col-4">
                <h2 className="h2 mb-12">{t.findUs}</h2>

                <div>
                  <h3 className="h3">{t.contact}</h3>
                  <div className="rule" />
                  <ul className="paragraph-md space-y-1">
                    <li>
                      <a href={CLINIC_PROFILE.phoneHref} dir="ltr" className="link-underline">
                        {CLINIC_PROFILE.phone}
                      </a>
                    </li>
                    <li>
                      <a href={whatsappLink(ui.whatsapp.greeting)} target="_blank" rel="noreferrer" className="link-underline">
                        {t.whatsapp}
                      </a>
                    </li>
                    <li>
                      <a href={`mailto:${CLINIC_PROFILE.email}`} className="link-underline">
                        {CLINIC_PROFILE.email}
                      </a>
                    </li>
                    <li>
                      <a href={CLINIC_PROFILE.instagram} target="_blank" rel="noopener noreferrer" dir="ltr" className="link-underline">
                        {CLINIC_PROFILE.instagramHandle}
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="mt-10">
                  <h3 className="h3">{t.address}</h3>
                  <div className="rule" />
                  <address className="paragraph-md not-italic leading-[1.35]">
                    {ui.footer.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <a href={CLINIC_PROFILE.mapsHref} target="_blank" rel="noreferrer" className="link-underline paragraph-md mt-3 inline-block">
                    {t.directions}
                  </a>
                </div>
              </div>

              <div className="col col-8">
                <div className="media ratio-4x3">
                  <iframe
                    src={MAP_SRC}
                    title={t.mapTitle}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </div>

                <div className="row mt-8">
                  <div className="col col-6">
                    <h3 className="h3">{t.hours}</h3>
                    <div className="rule" />
                    <ul className="paragraph-md leading-[1.5]">
                      {t.hoursList.map(([days, time]) => (
                        <li key={days}>
                          {days}: <span dir="ltr">{time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col col-6">
                    <h3 className="h3">{t.access}</h3>
                    <div className="rule" />
                    <p className="paragraph-md mb-0">{t.accessBody}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="media anamorphic zoom-media">
          <Image src="/images/shelf-detail.webp" alt={t.shelfAlt} fill sizes="100vw" className="object-cover" />
        </section>

        <section className="section">
          <div className="container xtra">
            <div className="row">
              <div className="col col-4">
                <h2 className="h2">{t.comeTitle}</h2>
              </div>
              <div className="col col-8">
                <p className="paragraph-lg max-w-[42ch]">{t.comeBody}</p>
                <button type="button" data-book-online className="button mt-8">
                  <Roll>{ui.bookOnline}</Roll>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <AssistantWidget />
    </LocaleProvider>
  );
}
