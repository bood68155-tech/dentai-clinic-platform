import type { Metadata } from "next";
import Image from "next/image";

import { LocaleProvider } from "@/components/locale-provider";
import { AssistantWidget } from "@/components/marketing/assistant-widget";
import { Roll } from "@/components/marketing/roll";
import { TEAM } from "@/components/pages/team-data";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { UI, languageAlternates, type Locale } from "@/lib/i18n";

const COPY = {
  en: {
    metaTitle: "Our Team",
    metaDescription: "Meet Dr. Ayman Saleh and Dr. Leila Mohammad, the dentists behind NUV in Khan Yunis, Gaza.",
    eyebrow: "Our Team",
    title: "Excellent care takes excellent people.",
    lead: "Two dentists, one room, and a shared dislike of being rushed.",
    body: "Both doctors chose a smaller practice on purpose. That means fewer patients per day, longer appointments, and clinicians who know your history without opening a file.",
    comeTitle: "Come See Us",
    comeBody: "The best way to meet the team is in the chair. Book a first visit and we will take it slowly.",
  },
  ar: {
    metaTitle: "فريقنا",
    metaDescription: "تعرّف على د. أيمن صالح ود. ليلى محمد، أطباء الأسنان في عيادة NUV بخانيونس، غزة.",
    eyebrow: "فريقنا",
    title: "الرعاية الممتازة تحتاج أشخاصاً ممتازين.",
    lead: "طبيبان، وغرفة واحدة، وكُره مشترك للاستعجال.",
    body: "اختار الطبيبان العمل في عيادة صغيرة عن قصد. هذا يعني عدداً أقل من المرضى يومياً، ومواعيد أطول، وأطباء يعرفون تاريخك دون أن يفتحوا ملفك.",
    comeTitle: "زورونا",
    comeBody: "أفضل طريقة للتعرف على الفريق هي على كرسي العيادة. احجز زيارتك الأولى وسنأخذ الأمور بهدوء.",
  },
} as const;

export function ourTeamMetadata(lang: Locale): Metadata {
  const t = COPY[lang];
  return { title: t.metaTitle, description: t.metaDescription, alternates: languageAlternates("/our-team") };
}

export function OurTeamPage({ lang }: { lang: Locale }) {
  const t = COPY[lang];
  const ui = UI[lang];

  return (
    <LocaleProvider lang={lang}>
      <SiteHeader />

      <main id="main" className="flex-1">
        <section className="section">
          <div className="container top-spacer">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="h1 mt-6 max-w-[20ch]">{t.title}</h1>
          </div>
        </section>

        <section className="section">
          <div className="container xtra">
            <div className="row">
              <div className="col col-4">
                <p className="paragraph-lg max-w-[24ch]">{t.lead}</p>
              </div>
              <div className="col col-8">
                <p className="paragraph-md max-w-[44ch]">{t.body}</p>
              </div>
            </div>

            <div className="row mt-20 gap-y-16">
              {TEAM[lang].map((person) => (
                <div key={person.name} className="col col-6">
                  <article className="team-card">
                    <div className="media ratio-3x4 zoom-media">
                      <Image src={person.src} alt={person.alt} fill sizes="(min-width: 992px) 50vw, 100vw" className="object-cover" />
                    </div>
                    <h2 className="name mt-2">{person.name}</h2>
                    <p className="role">{person.role}</p>
                    <p className="paragraph-md max-w-[40ch]">{person.bio}</p>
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
                <h2 className="h2">{t.comeTitle}</h2>
              </div>
              <div className="col col-8">
                <p className="paragraph-lg max-w-[42ch]">{t.comeBody}</p>
                <button type="button" data-book-online className="button light mt-8">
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
