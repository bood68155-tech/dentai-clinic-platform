import { Roll } from "@/components/marketing/roll";
import { whatsappLink } from "@/lib/clinic-profile";
import { GOOGLE_REVIEWS_URL, TESTIMONIALS } from "@/lib/clinic-content";
import type { Locale } from "@/lib/i18n";

const COPY = {
  en: {
    eyebrow: "Patient reviews",
    title: "In our patients’ words.",
    emptyTitle: "Been to NUV? Tell us how it went.",
    emptyBody: "We’re collecting reviews from our patients. Yours helps the next nervous patient decide.",
    shareWhatsapp: "Share your review on WhatsApp",
    google: "Review us on Google",
    whatsappText: "Hello NUV, here is my review of my visit:",
    stars: (n: number) => `${n} out of 5 stars`,
  },
  ar: {
    eyebrow: "آراء المرضى",
    title: "بكلمات مرضانا.",
    emptyTitle: "زرت NUV؟ احكيلنا عن تجربتك.",
    emptyBody: "نجمع آراء مرضانا. رأيك بيساعد المريض الجاي يقرر وهو مرتاح.",
    shareWhatsapp: "شاركنا رأيك على واتساب",
    google: "قيّمنا على جوجل",
    whatsappText: "مرحباً NUV، هذا رأيي بزيارتي:",
    stars: (n: number) => `${n} من 5 نجوم`,
  },
} as const;

/** Real patient reviews from `clinic-content.ts`, or an invitation to leave one. */
export function Testimonials({ lang }: { lang: Locale }) {
  const t = COPY[lang];

  return (
    <section className="section border-t" aria-labelledby="reviews-title">
      <div className="container xtra">
        <div className="row mb-10">
          <div className="col col-4">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 id="reviews-title" className="h2 mt-4 max-w-[14ch]">
              {TESTIMONIALS.length > 0 ? t.title : t.emptyTitle}
            </h2>
          </div>
          <div className="col col-8">
            {TESTIMONIALS.length === 0 ? (
              <>
                <p className="paragraph-lg max-w-[40ch]">{t.emptyBody}</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4">
                  <a href={whatsappLink(t.whatsappText)} target="_blank" rel="noreferrer" className="button">
                    <Roll>{t.shareWhatsapp}</Roll>
                  </a>
                  {GOOGLE_REVIEWS_URL ? (
                    <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer" className="link-underline paragraph-md">
                      {t.google}
                    </a>
                  ) : null}
                </div>
              </>
            ) : (
              <div className="review-grid">
                {TESTIMONIALS.map((review) => (
                  <figure key={`${review.name}-${review.quote.slice(0, 20)}`} className="review-card">
                    {review.rating ? (
                      <p className="review-stars" aria-label={t.stars(review.rating)}>
                        {"★".repeat(review.rating)}
                        <span className="opacity-25">{"★".repeat(5 - review.rating)}</span>
                      </p>
                    ) : null}
                    <blockquote className="paragraph-md">“{review.quote}”</blockquote>
                    <figcaption className="paragraph-sm mt-4 font-bold">
                      {review.name}
                      {review.source ? <span className="opacity-60"> · {review.source}</span> : null}
                    </figcaption>
                  </figure>
                ))}
                {GOOGLE_REVIEWS_URL ? (
                  <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer" className="link-underline paragraph-md">
                    {t.google}
                  </a>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
