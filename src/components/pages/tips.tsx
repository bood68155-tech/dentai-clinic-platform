import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { LocaleProvider } from "@/components/locale-provider";
import { AssistantWidget } from "@/components/marketing/assistant-widget";
import { ArrowIcon, Roll } from "@/components/marketing/roll";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { UI, languageAlternates, localePath, type Locale } from "@/lib/i18n";
import { TIPS, findTip } from "@/lib/tips";

const COPY = {
  en: {
    metaTitle: "Dental Tips",
    metaDescription: "Practical dental care tips from NUV in Khan Yunis: after an extraction, daily brushing, children’s teeth, whitening and toothache.",
    eyebrow: "Dental tips",
    title: "Small habits, healthier teeth.",
    lead: "Short, practical guides from our dentists. General advice only — for your own teeth, ask us at your check-up.",
    minutes: (n: number) => `${n} min read`,
    read: "Read",
    back: "← All tips",
    disclaimer: "This is general information, not a diagnosis. Every mouth is different — if you’re unsure, call us or book a check-up.",
    ctaTitle: "Have a question about your teeth?",
    ctaBody: "Book a check-up, or send us a message and we’ll get back to you.",
  },
  ar: {
    metaTitle: "نصائح للعناية بالأسنان",
    metaDescription: "نصائح عملية للعناية بالأسنان من عيادة NUV في خانيونس: بعد الخلع، التنظيف اليومي، أسنان الأطفال، التبييض، وألم الأسنان.",
    eyebrow: "نصائح للأسنان",
    title: "عادات صغيرة، أسنان أصحّ.",
    lead: "إرشادات قصيرة وعملية من أطبائنا. هذه نصائح عامة — ولأسنانك أنت، اسألنا في موعد الفحص.",
    minutes: (n: number) => (n === 2 ? "قراءة دقيقتين" : `قراءة ${n} دقائق`),
    read: "اقرأ",
    back: "→ كل النصائح",
    disclaimer: "هذه معلومات عامة وليست تشخيصاً. كل فم مختلف — إذا لم تكن متأكداً، اتصل بنا أو احجز موعد فحص.",
    ctaTitle: "عندك سؤال عن أسنانك؟",
    ctaBody: "احجز موعد فحص، أو ابعتلنا رسالة ومنرد عليك.",
  },
} as const;

export function tipsMetadata(lang: Locale): Metadata {
  const t = COPY[lang];
  return { title: t.metaTitle, description: t.metaDescription, alternates: languageAlternates("/tips") };
}

export function TipsPage({ lang }: { lang: Locale }) {
  const t = COPY[lang];

  return (
    <LocaleProvider lang={lang}>
      <SiteHeader />

      <main id="main" className="flex-1">
        <section className="section">
          <div className="container top-spacer">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="h1 mt-6 max-w-[18ch]">{t.title}</h1>
            <p className="paragraph-lg mt-8 max-w-[46ch]">{t.lead}</p>
          </div>
        </section>

        <section className="section">
          <div className="container xtra">
            <div className="tips-grid">
              {TIPS.map((tip) => (
                <Link key={tip.slug} href={localePath(lang, `/tips/${tip.slug}`)} className="tip-card">
                  <p className="paragraph-sm opacity-60">{t.minutes(tip.readMinutes)}</p>
                  <h2 className="h3 mt-2">{tip[lang].title}</h2>
                  <p className="paragraph-md mt-3 max-w-[40ch]">{tip[lang].summary}</p>
                  <span className="link-arrow mt-4">
                    {t.read}
                    <span className="btn-icon">
                      <ArrowIcon />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <AssistantWidget />
    </LocaleProvider>
  );
}

export function tipMetadata(lang: Locale, slug: string): Metadata {
  const tip = findTip(slug);
  if (!tip) return {};
  return {
    title: tip[lang].title,
    description: tip[lang].summary,
    alternates: languageAlternates(`/tips/${slug}`),
    openGraph: { title: tip[lang].title, description: tip[lang].summary, type: "article" },
  };
}

export function TipArticlePage({ lang, slug }: { lang: Locale; slug: string }) {
  const tip = findTip(slug);
  if (!tip) notFound();
  const t = COPY[lang];
  const ui = UI[lang];
  const article = tip[lang];

  return (
    <LocaleProvider lang={lang}>
      <SiteHeader />

      <main id="main" className="flex-1">
        <article>
          <section className="section">
            <div className="container top-spacer">
              <Link href={localePath(lang, "/tips")} className="paragraph-sm link-underline">
                {t.back}
              </Link>
              <h1 className="h1 mt-6 max-w-[20ch]">{article.title}</h1>
              <p className="paragraph-lg mt-6 max-w-[44ch]">{article.summary}</p>
              <p className="paragraph-sm mt-4 opacity-60">{t.minutes(tip.readMinutes)}</p>
            </div>
          </section>

          <section className="section border-t">
            <div className="container xtra">
              <div className="row">
                <div className="col col-4" />
                <div className="col col-8">
                  <div className="article-body max-w-[60ch]">
                    {article.body.map((block, index) => {
                      switch (block.type) {
                        case "h2":
                          return <h2 key={index}>{block.text}</h2>;
                        case "p":
                          return <p key={index}>{block.text}</p>;
                        case "list":
                          return (
                            <ul key={index}>
                              {block.items.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          );
                        case "callout":
                          return (
                            <p key={index} className="callout">
                              {block.text}
                            </p>
                          );
                      }
                    })}
                    <p className="paragraph-sm mt-10 opacity-70">{t.disclaimer}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </article>

        <section className="section green">
          <div className="container xtra">
            <div className="row">
              <div className="col col-4">
                <h2 className="h2">{t.ctaTitle}</h2>
              </div>
              <div className="col col-8">
                <p className="paragraph-lg max-w-[42ch]">{t.ctaBody}</p>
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
