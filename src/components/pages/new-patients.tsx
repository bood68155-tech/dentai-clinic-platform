import type { Metadata } from "next";
import Image from "next/image";

import { LocaleProvider } from "@/components/locale-provider";
import { AssistantWidget } from "@/components/marketing/assistant-widget";
import { HeroSplit } from "@/components/marketing/hero-split";
import { Roll } from "@/components/marketing/roll";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CLINIC_PROFILE } from "@/lib/clinic-profile";
import { UI, languageAlternates, type Locale } from "@/lib/i18n";

const COPY = {
  en: {
    metaTitle: "New Patients",
    metaDescription: "What to expect at your first visit to NUV in Khan Yunis — assessment, photographs, and a plan you can read at home.",
    heroAlt: "A couple smiling together at home",
    heroTitle: "First impressions count.",
    heroIntro: "So does the second, and the tenth. Here is exactly what happens from the moment you book.",
    expect: "What to Expect",
    expectBody: "No surprises, no upsell, no being talked over. Three steps, each with a clear purpose.",
    steps: [
      {
        num: "01",
        title: "Before you arrive",
        body: "Bring a photo ID, any previous X-rays and a list of medicines you take. If you are anxious, tell us when booking — the note reaches the dentist, not just the front desk.",
      },
      {
        num: "02",
        title: "The first visit",
        body: "Sixty minutes. We talk first, then photograph, scan and examine. You leave with findings in plain language and no obligation to book anything on the day.",
      },
      {
        num: "03",
        title: "The plan",
        body: "Within two working days you receive a written plan with options, staged costs and an honest recommendation. Questions are answered by phone, WhatsApp or at a second short visit.",
      },
    ],
    meadowAlt: "A walk through the meadow in knitted socks",
    faqEyebrow: "Questions",
    faqTitle: "Answers, before you ask.",
    faqUnsure: "Still unsure about something? Call",
    faqUnsureEnd: "and a person will pick up.",
    faq: [
      {
        q: "Do you work with insurance?",
        a: "Call or WhatsApp us with your insurance details before the visit and we will tell you clearly what is covered and what is not, so there are no surprises on the day.",
      },
      {
        q: "I have not seen a dentist in years. Will I be judged?",
        a: "No. We ask what has been difficult, not why you stayed away. The first appointment is an assessment and a conversation; there is no lecture and no pressure to fix everything at once.",
      },
      {
        q: "What does a first visit cost?",
        a: "The first-visit fee is given to you before you book, and it does not change on the day. Any treatment is priced separately in your written plan.",
      },
      {
        q: "Can I bring my child?",
        a: "Yes. Children are welcome from age three. Let us know when booking so we can allow the extra time.",
      },
      {
        q: "What if I need urgent care?",
        a: "Call the front desk and we will make room the same day where we can. For a serious emergency, call an ambulance on 101 or go to the nearest hospital.",
      },
    ],
    meetTitle: "We’d love to meet you.",
    meetBody: "Same-week appointments are usually available. Bring your questions.",
  },
  ar: {
    metaTitle: "المرضى الجدد",
    metaDescription: "ماذا تتوقع في زيارتك الأولى لعيادة NUV في خانيونس — فحص وصور وخطة علاج تقرؤها في البيت.",
    heroAlt: "زوجان يبتسمان معاً في البيت",
    heroTitle: "الانطباع الأول مهم.",
    heroIntro: "والثاني والعاشر كذلك. إليك بالضبط ما يحدث من لحظة الحجز.",
    expect: "ماذا تتوقع",
    expectBody: "بلا مفاجآت، وبلا إضافات غير ضرورية، وبلا أن يتكلم أحد فوقك. ثلاث خطوات، ولكل خطوة هدف واضح.",
    steps: [
      {
        num: "01",
        title: "قبل وصولك",
        body: "أحضر هويتك، وأي صور أشعة سابقة، وقائمة بالأدوية التي تتناولها. إذا كنت قلقاً، أخبرنا عند الحجز — ملاحظتك تصل إلى الطبيب، لا إلى الاستقبال فقط.",
      },
      {
        num: "02",
        title: "الزيارة الأولى",
        body: "ستون دقيقة. نتحدث أولاً، ثم نصوّر ونفحص. تخرج وأنت تفهم وضع أسنانك بلغة بسيطة، دون أي التزام بحجز علاج في نفس اليوم.",
      },
      {
        num: "03",
        title: "خطة العلاج",
        body: "خلال يومَي عمل تصلك خطة مكتوبة فيها الخيارات والتكلفة على مراحل وتوصيتنا الصريحة. نجيب عن أسئلتك بالهاتف أو واتساب أو في زيارة قصيرة ثانية.",
      },
    ],
    meadowAlt: "نزهة في حقل بجوارب صوفية",
    faqEyebrow: "أسئلة",
    faqTitle: "إجابات قبل أن تسأل.",
    faqUnsure: "عندك سؤال آخر؟ اتصل على",
    faqUnsureEnd: "وسيرد عليك شخص حقيقي.",
    faq: [
      {
        q: "هل تتعاملون مع التأمين الصحي؟",
        a: "اتصل بنا أو راسلنا على واتساب بتفاصيل تأمينك قبل الزيارة، وسنخبرك بوضوح بما يغطيه وما لا يغطيه، حتى لا تتفاجأ يوم الموعد.",
      },
      {
        q: "لم أزر طبيب أسنان منذ سنوات. هل سيلومني أحد؟",
        a: "أبداً. نسألك عمّا كان صعباً عليك، لا عن سبب غيابك. الموعد الأول فحص وحديث فقط؛ لا محاضرات ولا ضغط لإصلاح كل شيء مرة واحدة.",
      },
      {
        q: "كم تكلفة الزيارة الأولى؟",
        a: "نخبرك بتكلفة الزيارة الأولى قبل الحجز، ولا تتغير يوم الموعد. أي علاج يُسعَّر بشكل منفصل في خطتك المكتوبة.",
      },
      {
        q: "هل أستطيع إحضار طفلي؟",
        a: "طبعاً. نستقبل الأطفال من عمر ثلاث سنوات. أخبرنا عند الحجز لنخصص وقتاً إضافياً.",
      },
      {
        q: "ماذا لو احتجت علاجاً طارئاً؟",
        a: "اتصل بالاستقبال وسنحاول إيجاد موعد لك في نفس اليوم. وفي الحالات الطارئة الخطيرة، اتصل بالإسعاف على 101 أو توجّه لأقرب مستشفى.",
      },
    ],
    meetTitle: "يسعدنا أن نتعرف عليك.",
    meetBody: "عادةً تتوفر مواعيد خلال نفس الأسبوع. أحضر معك أسئلتك.",
  },
} as const;

export function newPatientsMetadata(lang: Locale): Metadata {
  const t = COPY[lang];
  return { title: t.metaTitle, description: t.metaDescription, alternates: languageAlternates("/new-patients") };
}

export function NewPatientsPage({ lang }: { lang: Locale }) {
  const t = COPY[lang];
  const ui = UI[lang];

  return (
    <LocaleProvider lang={lang}>
      <SiteHeader />

      <main id="main" className="flex-1">
        <HeroSplit tone="green" priority src="/images/couple.webp" alt={t.heroAlt} title={t.heroTitle} intro={t.heroIntro} />

        <section className="section">
          <div className="container xtra">
            <div className="row mb-20">
              <div className="col col-4">
                <h2 className="h2">{t.expect}</h2>
              </div>
              <div className="col col-8">
                <p className="paragraph-lg max-w-[44ch]">{t.expectBody}</p>
              </div>
            </div>

            <div className="num-grid">
              {t.steps.map((step) => (
                <div key={step.num} className="num-block">
                  <span className="num-block__num">{step.num}</span>
                  <h3 className="h3">{step.title}</h3>
                  <p className="paragraph-md">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="media anamorphic zoom-media">
          <Image src="/images/meadow.webp" alt={t.meadowAlt} fill sizes="100vw" className="object-cover" />
        </section>

        <section className="section" id="faq">
          <div className="container xtra">
            <div className="row">
              <div className="col col-4">
                <p className="eyebrow">{t.faqEyebrow}</p>
                <h2 className="h2 mt-4">{t.faqTitle}</h2>
                <p className="paragraph-md mt-6 max-w-[26ch]">
                  {t.faqUnsure}{" "}
                  <a href={CLINIC_PROFILE.phoneHref} dir="ltr" className="link-underline">
                    {CLINIC_PROFILE.phone}
                  </a>{" "}
                  {t.faqUnsureEnd}
                </p>
              </div>
              <div className="col col-8">
                <div className="faq-list">
                  {t.faq.map((item) => (
                    <details key={item.q} className="faq-item">
                      <summary>
                        <span className="q">{item.q}</span>
                        <span className="faq-plus" aria-hidden="true" />
                      </summary>
                      <p className="a paragraph-md">{item.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section gold">
          <div className="container xtra">
            <div className="row">
              <div className="col col-8">
                <h2 className="h1 max-w-[18ch]">{t.meetTitle}</h2>
              </div>
              <div className="col col-4 flex flex-col items-start justify-end gap-6">
                <p className="paragraph-md">{t.meetBody}</p>
                <button type="button" data-book-online className="button">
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
