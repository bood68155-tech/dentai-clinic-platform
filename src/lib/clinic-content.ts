/**
 * ─────────────────────────────────────────────────────────────────────────
 *  Content the clinic fills in itself: reviews, before/after cases, prices
 *  and offers. Edit the lists below; the site picks the changes up on the
 *  next deploy. Every section shows a sensible message while its list is
 *  empty, so nothing looks broken before the real content arrives.
 *
 *  Only add REAL reviews and REAL patient photos, with the patient's consent.
 * ─────────────────────────────────────────────────────────────────────────
 */

type Bilingual = { en: string; ar: string };

/* ── Patient reviews ──────────────────────────────────────────────────────
 * Copy real reviews (Google, Facebook, WhatsApp) with the patient's OK.
 * `quote` is shown as written, in whatever language the patient used.
 *
 * Example:
 *   { name: "Mohammed A.", quote: "…", rating: 5, source: "Google" },
 */
export type Testimonial = {
  name: string;
  quote: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  source?: string;
};

export const TESTIMONIALS: Testimonial[] = [];

/** Link to the clinic's Google reviews ("Write a review" link from Google Business Profile). Leave "" if none yet. */
export const GOOGLE_REVIEWS_URL = "";

/* ── Before & after ───────────────────────────────────────────────────────
 * Put the photos in /public/images/results/ (same size and angle for both),
 * then add an entry. Example:
 *   {
 *     id: "whitening-1",
 *     treatment: { en: "Whitening", ar: "تبييض" },
 *     before: "/images/results/whitening-1-before.webp",
 *     after: "/images/results/whitening-1-after.webp",
 *     note: { en: "Two sessions", ar: "جلستان" },
 *   },
 */
export type ResultCase = {
  id: string;
  treatment: Bilingual;
  before: string;
  after: string;
  note?: Bilingual;
};

export const RESULTS: ResultCase[] = [];

/* ── Prices ───────────────────────────────────────────────────────────────
 * `from` is the starting price in shekels (₪). Leave it null to show
 * "Depends on the case" instead of a number.
 */
export type PriceItem = {
  service: Bilingual;
  from: number | null;
  note?: Bilingual;
};

export const PRICE_CURRENCY = "₪";

export const PRICES: PriceItem[] = [
  { service: { en: "Check-up & consultation", ar: "كشف واستشارة" }, from: null },
  { service: { en: "Scale & polish (cleaning)", ar: "تنظيف الجير والتلميع" }, from: null },
  { service: { en: "Tooth-coloured filling", ar: "حشوة تجميلية بلون السن" }, from: null },
  { service: { en: "Root canal treatment", ar: "علاج العصب" }, from: null, note: { en: "Per tooth", ar: "للسن الواحد" } },
  { service: { en: "Simple extraction", ar: "خلع عادي" }, from: null },
  { service: { en: "Surgical extraction (e.g. wisdom tooth)", ar: "خلع جراحي (مثل ضرس العقل)" }, from: null },
  { service: { en: "Crown", ar: "تاج (تلبيسة)" }, from: null, note: { en: "Per tooth", ar: "للسن الواحد" } },
  { service: { en: "Dental implant", ar: "زراعة سن" }, from: null, note: { en: "Implant and crown", ar: "الزرعة مع التاج" } },
  { service: { en: "Teeth whitening", ar: "تبييض الأسنان" }, from: null },
  { service: { en: "Braces / aligners", ar: "تقويم الأسنان" }, from: null, note: { en: "After assessment", ar: "بعد التقييم" } },
  { service: { en: "Children's check-up", ar: "كشف الأطفال" }, from: null },
];

/* ── Offers ───────────────────────────────────────────────────────────────
 * Current offers; remove them when they end. Example:
 *   {
 *     title: { en: "Free check-up with every cleaning", ar: "كشف مجاني مع كل تنظيف" },
 *     body:  { en: "Until the end of the month.", ar: "حتى نهاية الشهر." },
 *   },
 */
export type Offer = { title: Bilingual; body: Bilingual };

export const OFFERS: Offer[] = [];
