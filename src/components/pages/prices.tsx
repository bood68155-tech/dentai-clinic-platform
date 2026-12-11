import type { Metadata } from "next";

import { LocaleProvider } from "@/components/locale-provider";
import { AssistantWidget } from "@/components/marketing/assistant-widget";
import { Roll } from "@/components/marketing/roll";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { OFFERS, PRICE_CURRENCY, PRICES } from "@/lib/clinic-content";
import { CLINIC_PROFILE, whatsappLink } from "@/lib/clinic-profile";
import { UI, languageAlternates, type Locale } from "@/lib/i18n";

const COPY = {
  en: {
    metaTitle: "Prices & Offers",
    metaDescription: "Guide prices and current offers for dental treatment at NUV in Khan Yunis, Gaza.",
    eyebrow: "Prices",
    title: "Clear prices, before you sit down.",
    lead: "Every mouth is different, so the final figure comes in your written plan after the check-up. These are starting prices to help you plan.",
    listTitle: "Guide prices",
    from: "From",
    onAssessment: "Depends on the case",
    footnote: "Prices are in shekels and are a starting point. Your exact price is in your written plan, and it doesn’t change without your agreement.",
    offersTitle: "Current offers",
    askTitle: "Want an exact price?",
    askBody: "Send us a message with what you need and we’ll reply with a price range.",
    askWhatsapp: "Ask on WhatsApp",
    whatsappText: "Hello NUV, I'd like to ask about the price of:",
    call: "Or call",
  },
  ar: {
    metaTitle: "الأسعار والعروض",
    metaDescription: "أسعار تقريبية وعروض حالية لعلاج الأسنان في عيادة NUV بخانيونس، غزة.",
    eyebrow: "الأسعار",
    title: "أسعار واضحة، قبل ما تقعد على الكرسي.",
    lead: "كل فم مختلف، لذلك السعر النهائي يكون في خطتك المكتوبة بعد الكشف. هذه أسعار تبدأ منها لتساعدك على التخطيط.",
    listTitle: "أسعار تقريبية",
    from: "يبدأ من",
    onAssessment: "حسب الحالة",
    footnote: "الأسعار بالشيكل وهي نقطة بداية. سعرك الدقيق يكون في خطتك المكتوبة، ولا يتغير بدون موافقتك.",
    offersTitle: "العروض الحالية",
    askTitle: "بدك سعر دقيق؟",
    askBody: "ابعتلنا رسالة بشو بتحتاج، ومنرد عليك بالسعر التقريبي.",
    askWhatsapp: "اسأل على واتساب",
    whatsappText: "مرحباً NUV، بدي أسأل عن سعر:",
    call: "أو اتصل على",
  },
} as const;

export function pricesMetadata(lang: Locale): Metadata {
  const t = COPY[lang];
  return { title: t.metaTitle, description: t.metaDescription, alternates: languageAlternates("/prices") };
}

export function PricesPage({ lang }: { lang: Locale }) {
  const t = COPY[lang];
  const ui = UI[lang];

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

        {OFFERS.length > 0 ? (
          <section className="section gold">
            <div className="container xtra">
              <h2 className="h2 mb-8">{t.offersTitle}</h2>
              <div className="results-grid">
                {OFFERS.map((offer) => (
                  <div key={offer.title.en} className="offer-card">
                    <h3 className="h3">{offer.title[lang]}</h3>
                    <p className="paragraph-md mt-2">{offer.body[lang]}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="section border-t">
          <div className="container xtra">
            <div className="row">
              <div className="col col-4">
                <h2 className="h2">{t.listTitle}</h2>
              </div>
              <div className="col col-8">
                <ul className="price-list">
                  {PRICES.map((item) => (
                    <li key={item.service.en} className="price-row">
                      <span>
                        <span className="h3 block">{item.service[lang]}</span>
                        {item.note ? <span className="paragraph-sm opacity-60">{item.note[lang]}</span> : null}
                      </span>
                      <span className="price-row__value">
                        {item.from === null ? (
                          <span className="opacity-60">{t.onAssessment}</span>
                        ) : (
                          <>
                            <span className="paragraph-sm opacity-60">{t.from} </span>
                            <span dir="ltr">
                              {item.from} {PRICE_CURRENCY}
                            </span>
                          </>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="paragraph-sm mt-6 max-w-[56ch] opacity-75">{t.footnote}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section green">
          <div className="container xtra">
            <div className="row">
              <div className="col col-4">
                <h2 className="h2">{t.askTitle}</h2>
              </div>
              <div className="col col-8">
                <p className="paragraph-lg max-w-[42ch]">{t.askBody}</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4">
                  <a href={whatsappLink(t.whatsappText)} target="_blank" rel="noreferrer" className="button light">
                    <Roll>{t.askWhatsapp}</Roll>
                  </a>
                  <button type="button" data-book-online className="button light">
                    <Roll>{ui.bookOnline}</Roll>
                  </button>
                  <span className="paragraph-md">
                    {t.call}{" "}
                    <a href={CLINIC_PROFILE.phoneHref} dir="ltr" className="link-underline">
                      {CLINIC_PROFILE.phone}
                    </a>
                  </span>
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
