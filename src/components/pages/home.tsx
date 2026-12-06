import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { LocaleProvider } from "@/components/locale-provider";
import { AssistantWidget } from "@/components/marketing/assistant-widget";
import { Carousel } from "@/components/marketing/carousel";
import { BeforeAfter } from "@/components/marketing/before-after";
import { ArrowIcon, Roll } from "@/components/marketing/roll";
import { Testimonials } from "@/components/marketing/testimonials";
import { WhyScroller } from "@/components/marketing/why-scroller";
import { Wordmark } from "@/components/marketing/wordmark";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CLINIC_PROFILE } from "@/lib/clinic-profile";
import { UI, languageAlternates, localePath, servicesFor, type Locale } from "@/lib/i18n";

const COPY = {
  en: {
    metaTitle: "NUV — Dentistry that feels unhurried",
    metaDescription:
      "NUV is a modern dental clinic in Khan Yunis, Gaza: preventive, restorative, cosmetic and implant dentistry with calm rooms and clear plans.",
    h1Hidden: "NUV dental clinic in Khan Yunis, Gaza. ",
    tagline: ["Considered dentistry —", "crafted for you."],
    heroAlt: "Warm oak, soft light and a quiet reception at the NUV clinic",
    whyTitle: "Why Choose Us",
    whyLabel: "Why choose NUV",
    why: [
      {
        title: "We don't rush the visit to reach the result.",
        body: "Working towards a healthy mouth doesn't mean skipping the steps it takes to get there. We take pride in the room we practise in, and we know a good experience starts with a good first impression.",
      },
      {
        title: "We treat people, not plans or policies.",
        body: "Our priority is the best care possible, not maxing out a benefit plan or only advising what happens to be covered. We'll look at your needs as a whole and explain the options until you're confident in the plan.",
      },
      {
        title: "We know our craft, and consider care part of it.",
        body: "At NUV, a good chair-side manner isn't a nice-to-have. We build relationships with our patients that make them feel safe, and that stand the test of time.",
      },
    ],
    featured: "Featured Services",
    viewAll: "View All",
    smileAlt: "A patient laughing in the NUV chair",
    learnMore: "Learn More",
    carouselLabel: "Featured services",
    aboutEyebrow: "About the practice",
    aboutTitle: "A dentist’s office that doesn’t feel like one.",
    aboutBody:
      "Considered lighting, a chair by the window, and appointments long enough to talk. We built the room we would want to be treated in.",
    aboutAlt: "The NUV lounge, with a leather bench and shelves of books",
    ourStory: "Our Story",
    newEyebrow: "New patients",
    newTitle: "First impressions count. So does the second.",
    newBody:
      "A sixty-minute first visit, a written plan you can read at home, and no pressure to decide anything in the chair.",
    newAlt: "A couple relaxing together after a visit",
    expect: "What to Expect",
    comeTitle: "Come See Us",
    comeBody:
      "From preventive and restorative care to cosmetic and endodontic treatment, NUV does it all to the same dialled-up degree of comfort and professionalism.",
    socialLabel: "Inside the practice",
    socialAlt: (n: number, total: number) => `NUV on Instagram — photo ${n} of ${total}`,
  },
  ar: {
    metaTitle: "NUV — عيادة أسنان في خانيونس",
    metaDescription:
      "عيادة NUV لطب الأسنان في خانيونس، غزة: وقاية وترميم وتجميل وزراعة أسنان، في مكان هادئ وبخطة علاج واضحة.",
    h1Hidden: "عيادة NUV لطب الأسنان في خانيونس، غزة. ",
    tagline: ["طبّ أسنان مدروس —", "مصمَّم من أجلك."],
    heroAlt: "خشب دافئ وإضاءة ناعمة واستقبال هادئ في عيادة NUV",
    whyTitle: "لماذا NUV؟",
    whyLabel: "لماذا تختار NUV",
    why: [
      {
        title: "لا نستعجل الزيارة لنصل إلى النتيجة.",
        body: "الوصول إلى فم صحي لا يعني تخطّي الخطوات اللازمة. نهتم بالمكان الذي نعالجك فيه، ونعرف أن التجربة الجيدة تبدأ من الانطباع الأول.",
      },
      {
        title: "نعالج الإنسان، لا الأوراق والتأمينات.",
        body: "أولويتنا أفضل علاج ممكن، لا ما يغطيه التأمين فقط. ننظر إلى احتياجاتك كاملة ونشرح لك الخيارات حتى تكون مطمئناً للخطة.",
      },
      {
        title: "نتقن عملنا، والاهتمام بك جزء منه.",
        body: "في NUV، حسن التعامل مع المريض ليس أمراً ثانوياً. نبني مع مرضانا علاقة تُشعرهم بالأمان وتدوم مع الأيام.",
      },
    ],
    featured: "أبرز خدماتنا",
    viewAll: "كل الخدمات",
    smileAlt: "مريض يضحك على كرسي العيادة في NUV",
    learnMore: "اعرف أكثر",
    carouselLabel: "أبرز الخدمات",
    aboutEyebrow: "عن العيادة",
    aboutTitle: "عيادة أسنان لا تشبه عيادات الأسنان.",
    aboutBody:
      "إضاءة مريحة، وكرسي بجانب النافذة، ومواعيد كافية للحديث. صمّمنا المكان الذي نحب نحن أن نتعالج فيه.",
    aboutAlt: "صالة الانتظار في NUV مع مقعد جلدي ورفوف كتب",
    ourStory: "قصتنا",
    newEyebrow: "المرضى الجدد",
    newTitle: "الانطباع الأول مهم، والثاني أيضاً.",
    newBody: "زيارة أولى مدتها ستون دقيقة، وخطة علاج مكتوبة تقرؤها في البيت، ولا ضغط عليك لتقرر أي شيء وأنت على الكرسي.",
    newAlt: "زوجان يرتاحان معاً بعد الزيارة",
    expect: "ماذا تتوقع",
    comeTitle: "زورونا",
    comeBody:
      "من الوقاية والترميم إلى التجميل وعلاج العصب، نقدم في NUV كل ذلك بنفس المستوى العالي من الراحة والاحترافية.",
    socialLabel: "من داخل العيادة",
    socialAlt: (n: number, total: number) => `NUV على إنستغرام — صورة ${n} من ${total}`,
  },
} as const;

const SOCIAL = [
  "/images/instagram-1.webp",
  "/images/instagram-2.webp",
  "/images/instagram-3.webp",
  "/images/instagram-4.webp",
  "/images/instagram-5.webp",
  "/images/instagram-6.webp",
];

export function homeMetadata(lang: Locale): Metadata {
  const t = COPY[lang];
  return {
    title: { absolute: t.metaTitle },
    description: t.metaDescription,
    alternates: languageAlternates("/"),
    openGraph: { title: t.metaTitle, description: t.metaDescription, type: "website", locale: lang === "ar" ? "ar_PS" : "en_GB" },
  };
}

export function HomePage({ lang }: { lang: Locale }) {
  const t = COPY[lang];
  const ui = UI[lang];
  const featured = servicesFor(lang).slice(0, 4);

  return (
    <LocaleProvider lang={lang}>
      <section className="section">
        <div className="container brand-hero">
          <Link href={localePath(lang, "/")} aria-label={ui.homeLabel} className="brand-wordmark" dir="ltr">
            <Wordmark />
          </Link>
          <h1 className="brand-tagline">
            <span className="sr-only">{t.h1Hidden}</span>
            {t.tagline[0]}
            <br />
            {t.tagline[1]}
          </h1>
        </div>
      </section>

      <SiteHeader />

      <main id="main" className="flex-1">
        <section className="section p-0">
          <div className="media anamorphic zoom-media">
            <Image src="/images/reception.webp" alt={t.heroAlt} fill priority sizes="100vw" className="object-cover" />
          </div>
        </section>

        <WhyScroller items={[...t.why]} title={t.whyTitle} label={t.whyLabel} />

        <section className="section">
          <div className="container">
            <div className="row">
              <div className="col col-4">
                <h2 className="h2 mb-4">{t.featured}</h2>
                <Link href={localePath(lang, "/services")} className="button">
                  <Roll>{t.viewAll}</Roll>
                </Link>
              </div>
              <div className="col col-8">
                <div className="media ratio-16x9 mb-6 zoom-media">
                  <Image
                    src="/images/portrait-smile.webp"
                    alt={t.smileAlt}
                    fill
                    sizes="(min-width: 992px) 66vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-10">
              <Carousel label={t.carouselLabel}>
                {featured.map((service) => (
                  <article key={service.code} className="service-card">
                    <div className="service-card__num">{service.code}</div>
                    <div className="service-card__body">
                      <h3 className="h3">{service.title}</h3>
                      <p className="paragraph-sm max-w-[32ch]">{service.body}</p>
                      <Link href={localePath(lang, "/services")} className="link-arrow">
                        {t.learnMore}
                        <span className="btn-icon">
                          <ArrowIcon />
                        </span>
                      </Link>
                    </div>
                  </article>
                ))}
              </Carousel>
            </div>
          </div>
        </section>

        <section className="section gold">
          <div className="split">
            <div className="split__media">
              <Image src="/images/lounge.webp" alt={t.aboutAlt} fill sizes="(min-width: 992px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="split__panel">
              <p className="eyebrow">{t.aboutEyebrow}</p>
              <h2 className="h2 mt-4 max-w-[15ch]">{t.aboutTitle}</h2>
              <p className="paragraph-md mt-6 max-w-[38ch]">{t.aboutBody}</p>
              <Link href={localePath(lang, "/about")} className="button mt-8">
                <Roll>{t.ourStory}</Roll>
              </Link>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="split">
            <div className="split__panel">
              <p className="eyebrow">{t.newEyebrow}</p>
              <h2 className="h2 mt-4 max-w-[15ch]">{t.newTitle}</h2>
              <p className="paragraph-md mt-6 max-w-[38ch]">{t.newBody}</p>
              <Link href={localePath(lang, "/new-patients")} className="button mt-8">
                <Roll>{t.expect}</Roll>
              </Link>
            </div>
            <div className="split__media">
              <Image src="/images/couple.webp" alt={t.newAlt} fill sizes="(min-width: 992px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </section>

        <BeforeAfter />

        <Testimonials lang={lang} />

        <section className="section border-t">
          <div className="container xtra">
            <div className="row end">
              <div className="col col-8">
                <h2 className="h1 max-w-[16ch]">{t.comeTitle}</h2>
              </div>
              <div className="col col-4 flex flex-col items-start gap-6">
                <p className="paragraph-md">{t.comeBody}</p>
                <button type="button" data-book-online className="button">
                  <Roll>{ui.bookOnline}</Roll>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="social-strip" aria-label={t.socialLabel}>
          {SOCIAL.map((src, index) => (
            <a key={src} href={CLINIC_PROFILE.instagram} target="_blank" rel="noreferrer" className="block">
              <div className="media zoom-media">
                <Image
                  src={src}
                  alt={t.socialAlt(index + 1, SOCIAL.length)}
                  fill
                  sizes="(min-width: 768px) 16vw, 33vw"
                  className="object-cover"
                />
              </div>
            </a>
          ))}
        </section>
      </main>

      <SiteFooter />
      <AssistantWidget />
    </LocaleProvider>
  );
}
