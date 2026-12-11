import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { LocaleProvider } from "@/components/locale-provider";
import { AssistantWidget } from "@/components/marketing/assistant-widget";
import { HeroSplit } from "@/components/marketing/hero-split";
import { ArrowIcon, Roll } from "@/components/marketing/roll";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CLINIC_PROFILE } from "@/lib/clinic-profile";
import { UI, languageAlternates, localePath, servicesFor, type Locale } from "@/lib/i18n";

const COPY = {
  en: {
    metaTitle: "Services",
    metaDescription: "Preventive, restorative, cosmetic, endodontic and implant dentistry at NUV in Khan Yunis, Gaza.",
    heroAlt: "A patient smiling at the NUV practice",
    heroTitle: "Everything your mouth needs, under one calm roof.",
    heroIntro: "General, cosmetic and specialist dentistry delivered by one team, on one plan, without the hand-offs.",
    whatEyebrow: "01 — What we do",
    whatTitle: "A full-service practice.",
    whatBody:
      "From a six-month clean to a full-arch rebuild, the same standards apply: diagnose properly, explain clearly, and only then pick up an instrument.",
    bookThis: "Book this",
    moreEyebrow: "02 — More services",
    moreTitle: "The rest of the list.",
    moreBody: "Not sure which of these you need? That is what the first visit is for — we will tell you honestly if the answer is “none of them yet”.",
    blanketAlt: "A folded blanket on a chair in the NUV lounge",
    howEyebrow: "03 — Why choose us",
    howTitle: "How a visit actually runs.",
    howBody: "Three appointments, three clear jobs. Nothing is added to the plan without you knowing why.",
    details: [
      { code: "01", title: "First visit", body: "A full assessment, photographs and a conversation about what you want from your mouth. No treatment is started on the day unless it is urgent." },
      { code: "02", title: "The plan", body: "A written plan with options, timescales and costs, sent to you after the appointment so you can read it without anyone waiting." },
      { code: "03", title: "The work", body: "Appointments long enough to finish what we start, with the same clinician throughout and a review once everything has settled." },
    ],
    comeTitle: "Come See Us",
    comeBody:
      "Book a first visit and we will take it from there — assessment, photographs, and a plan you can read at home before deciding anything.",
  },
  ar: {
    metaTitle: "الخدمات",
    metaDescription: "الوقاية والترميم والتجميل وعلاج العصب وزراعة الأسنان في عيادة NUV بخانيونس، غزة.",
    heroAlt: "مريض يبتسم في عيادة NUV",
    heroTitle: "كل ما تحتاجه أسنانك، تحت سقف واحد هادئ.",
    heroIntro: "طب أسنان عام وتجميلي وتخصصي يقدمه فريق واحد، ضمن خطة واحدة، دون تحويلك من مكان لآخر.",
    whatEyebrow: "01 — ماذا نقدم",
    whatTitle: "عيادة متكاملة الخدمات.",
    whatBody: "من تنظيف دوري كل ستة أشهر إلى إعادة بناء الفك كاملاً، المعايير نفسها: تشخيص دقيق، وشرح واضح، وبعدها فقط نبدأ العلاج.",
    bookThis: "احجز هذه الخدمة",
    moreEyebrow: "02 — خدمات أخرى",
    moreTitle: "باقي الخدمات.",
    moreBody: "مش متأكد شو اللي بتحتاجه؟ لهذا وُجدت الزيارة الأولى — وسنخبرك بصراحة إذا كان الجواب «ولا شيء منها حالياً».",
    blanketAlt: "بطانية مطوية على كرسي في صالة عيادة NUV",
    howEyebrow: "03 — لماذا نحن",
    howTitle: "كيف تسير الزيارة فعلاً.",
    howBody: "ثلاثة مواعيد، ولكل موعد مهمة واضحة. لا يُضاف شيء إلى خطتك دون أن تعرف السبب.",
    details: [
      { code: "01", title: "الزيارة الأولى", body: "فحص شامل وصور وحديث عمّا تريده لأسنانك. لا نبدأ أي علاج في نفس اليوم إلا إذا كان طارئاً." },
      { code: "02", title: "خطة العلاج", body: "خطة مكتوبة فيها الخيارات والمدة والتكلفة، نرسلها لك بعد الموعد لتقرأها براحتك دون أن ينتظرك أحد." },
      { code: "03", title: "العلاج", body: "مواعيد كافية لإنهاء ما نبدأ به، مع نفس الطبيب طوال الوقت، ومراجعة بعد أن تستقر النتيجة." },
    ],
    comeTitle: "زورونا",
    comeBody: "احجز زيارتك الأولى ونتابع من هناك — فحص وصور وخطة تقرؤها في البيت قبل أن تقرر أي شيء.",
  },
} as const;

export function servicesMetadata(lang: Locale): Metadata {
  const t = COPY[lang];
  return { title: t.metaTitle, description: t.metaDescription, alternates: languageAlternates("/services") };
}

export function ServicesPage({ lang }: { lang: Locale }) {
  const t = COPY[lang];
  const ui = UI[lang];
  const services = servicesFor(lang);
  const main = services.slice(0, 3);
  const more = services.slice(3);

  return (
    <LocaleProvider lang={lang}>
      <SiteHeader />

      <main id="main" className="flex-1">
        <HeroSplit tone="gold" priority src="/images/portrait-smile.webp" alt={t.heroAlt} title={t.heroTitle} intro={t.heroIntro} />

        <section className="section">
          <div className="container xtra">
            <div className="row mb-16">
              <div className="col col-4">
                <p className="eyebrow">{t.whatEyebrow}</p>
                <h2 className="h2 mt-4">{t.whatTitle}</h2>
              </div>
              <div className="col col-8">
                <p className="paragraph-lg max-w-[44ch]">{t.whatBody}</p>
              </div>
            </div>

            <div className="row">
              {main.map((service) => (
                <div key={service.code} className="col col-4">
                  <article className="service-card">
                    <div className="service-card__num">{service.code}</div>
                    <div className="service-card__body">
                      <h3 className="h3">{service.title}</h3>
                      <p className="paragraph-md">{service.body}</p>
                      <button type="button" data-book-online className="link-arrow">
                        {t.bookThis}
                        <span className="btn-icon">
                          <ArrowIcon />
                        </span>
                      </button>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section green">
          <div className="container xtra">
            <div className="row">
              <div className="col col-4">
                <p className="eyebrow">{t.moreEyebrow}</p>
                <h2 className="h2 mt-4">{t.moreTitle}</h2>
              </div>
              <div className="col col-8">
                <ul className="border-t border-[color:var(--ref-border)]">
                  {more.map((service) => (
                    <li key={service.code} className="border-b border-[color:var(--ref-border)]">
                      <Link href={localePath(lang, "/contact")} className="flex items-center justify-between gap-6 py-5 no-underline">
                        <span className="flex items-baseline gap-6">
                          <span className="paragraph-sm opacity-60">{service.code}</span>
                          <span className="h3">{service.title}</span>
                        </span>
                        <span className="btn-icon arrow-fwd !size-5 shrink-0">
                          <ArrowIcon />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="paragraph-md mt-8 max-w-[42ch]">{t.moreBody}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="media ratio-16x9 zoom-media">
          <Image src="/images/blanket.webp" alt={t.blanketAlt} fill sizes="100vw" className="object-cover" />
        </section>

        <section className="section">
          <div className="container xtra">
            <div className="row">
              <div className="col col-4">
                <p className="eyebrow">{t.howEyebrow}</p>
                <h2 className="h2 mt-4">{t.howTitle}</h2>
                <p className="paragraph-md mt-6 max-w-[28ch]">{t.howBody}</p>
              </div>
              <div className="col col-8">
                <div className="flex flex-col">
                  {t.details.map((item) => (
                    <div key={item.code} className="flex gap-6 border-t border-[color:var(--ref-border)] py-6 last:border-b">
                      <span className="paragraph-sm w-10 shrink-0 opacity-60">{item.code}</span>
                      <div>
                        <h3 className="h3">{item.title}</h3>
                        <p className="paragraph-md mt-2 max-w-[42ch]">{item.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section green">
          <div className="container xtra">
            <div className="row">
              <div className="col col-4">
                <h2 className="h2">{t.comeTitle}</h2>
              </div>
              <div className="col col-8">
                <p className="paragraph-lg max-w-[42ch]">{t.comeBody}</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4">
                  <button type="button" data-book-online className="button light">
                    <Roll>{ui.bookOnline}</Roll>
                  </button>
                  <a href={CLINIC_PROFILE.phoneHref} dir="ltr" className="link-arrow text-[color:var(--ref-cream)]">
                    {CLINIC_PROFILE.phone}
                  </a>
                </div>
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
