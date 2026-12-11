import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { LocaleProvider } from "@/components/locale-provider";
import { AssistantWidget } from "@/components/marketing/assistant-widget";
import { Carousel } from "@/components/marketing/carousel";
import { HeroSplit } from "@/components/marketing/hero-split";
import { ArrowIcon, Roll } from "@/components/marketing/roll";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CLINIC_PROFILE } from "@/lib/clinic-profile";
import { UI, languageAlternates, localePath, type Locale } from "@/lib/i18n";
import { TEAM } from "@/components/pages/team-data";

const COPY = {
  en: {
    metaTitle: "About",
    metaDescription:
      "NUV is a Khan Yunis dental practice built around unhurried, considered care. Meet the team and the thinking behind the room.",
    heroAlt: "The NUV reception, with oak shelving and soft daylight",
    heroTitle: "Dentistry that feels unhurried.",
    heroIntro: "A small Khan Yunis practice built around one idea: good dentistry should never feel like a production line.",
    approach: "Our Approach",
    approachLead:
      "We opened in Khan Yunis because we wanted a room that could be quiet. No television on the ceiling, no script at the front desk — just a calm space, good light and enough time to do the work properly.",
    approachBody:
      "That means longer appointments than you may be used to. It means we photograph and scan before we advise. And it means the person who greets you at the door is likely the person who knows your history.",
    loungeAlt: "The NUV lounge, with a leather bench and warm daylight",
    practiceEyebrow: "The practice",
    practiceTitle: "Care that holds up over years, not just appointments.",
    practiceLead:
      "Most of our patients arrive with a story about a dentist they would rather not return to. We hear it, we take it seriously, and then we try to be the opposite of it.",
    practiceBody:
      "Everything in the practice is arranged around that: the appointment length, the way we numb, the fact that we tell you what we are doing before we do it. Considered care is not a slogan here — it is the schedule.",
    principles: [
      { num: "01", title: "Listen before we look.", body: "Every visit starts with what brought you in, what you have been avoiding and what you would like the result to feel like." },
      { num: "02", title: "Explain without jargon.", body: "We show you the scan, name the tooth and lay out the options in plain language, including the option to wait." },
      { num: "03", title: "Finish what we start.", body: "One clinician owns your plan from first assessment to final review, so nothing gets lost between appointments." },
    ],
    answerTitle: "We would rather answer twice than have you guess.",
    answerBody:
      "If you have been putting something off, start with a conversation. No treatment plan is agreed until you have seen the evidence and had the chance to ask why.",
    teamEyebrow: "Our Team",
    teamTitle: "Excellent care takes excellent people.",
    meetEveryone: "Meet everyone",
    teamCarousel: "Our team",
    joinTitle: "Join the Team",
    joinBody:
      "We are always glad to meet hygienists and dentists who care about the slower version of this work. Send a note and tell us what you would like your days to look like.",
    joinSubject: "Joining the NUV team",
    getInTouch: "Get in touch",
  },
  ar: {
    metaTitle: "من نحن",
    metaDescription: "عيادة NUV لطب الأسنان في خانيونس، مبنية على رعاية هادئة ومدروسة. تعرّف على فريقنا وفكرتنا.",
    heroAlt: "استقبال عيادة NUV مع رفوف خشبية وضوء نهار ناعم",
    heroTitle: "طبّ أسنان بلا استعجال.",
    heroIntro: "عيادة صغيرة في خانيونس قامت على فكرة واحدة: علاج الأسنان الجيد لا يجب أن يشبه خط إنتاج.",
    approach: "طريقتنا",
    approachLead:
      "افتتحنا عيادتنا في خانيونس لأننا أردنا مكاناً هادئاً. لا تلفاز في السقف، ولا كلام محفوظ في الاستقبال — فقط مكان مريح، وإضاءة جيدة، ووقت كافٍ لإنجاز العمل كما يجب.",
    approachBody:
      "هذا يعني مواعيد أطول مما اعتدت عليه، ويعني أننا نصوّر ونفحص قبل أن ننصح، ويعني أن من يستقبلك على الباب غالباً هو من يعرف تاريخك الطبي.",
    loungeAlt: "صالة عيادة NUV مع مقعد جلدي وضوء نهار دافئ",
    practiceEyebrow: "العيادة",
    practiceTitle: "رعاية تدوم لسنوات، لا لموعد واحد فقط.",
    practiceLead:
      "معظم مرضانا يأتون ومعهم قصة عن طبيب أسنان لا يريدون العودة إليه. نسمعها، ونأخذها بجدية، ثم نحاول أن نكون عكسها تماماً.",
    practiceBody:
      "كل شيء في العيادة مرتب على هذا الأساس: مدة الموعد، وطريقة التخدير، وأننا نخبرك بما سنفعله قبل أن نفعله. الرعاية المدروسة هنا ليست شعاراً — إنها طريقة عملنا اليومية.",
    principles: [
      { num: "01", title: "نسمع قبل أن نفحص.", body: "كل زيارة تبدأ بسؤالك: ما الذي أتى بك، وما الذي كنت تؤجله، وما النتيجة التي تتمناها." },
      { num: "02", title: "نشرح بلا مصطلحات معقدة.", body: "نريك صورة الأشعة، ونسمّي لك السن، ونعرض الخيارات بلغة بسيطة، ومنها خيار الانتظار." },
      { num: "03", title: "نُكمل ما نبدأ به.", body: "طبيب واحد يتابع خطتك من أول فحص حتى آخر مراجعة، فلا يضيع شيء بين المواعيد." },
    ],
    answerTitle: "نفضّل أن نجيبك مرتين على أن تبقى حائراً.",
    answerBody:
      "إذا كنت تؤجل علاجاً ما، فابدأ بحديث معنا. لا نتفق على أي خطة علاج قبل أن ترى بنفسك ما نراه، وتسأل عن كل شيء.",
    teamEyebrow: "فريقنا",
    teamTitle: "الرعاية الممتازة تحتاج أشخاصاً ممتازين.",
    meetEveryone: "تعرّف على الفريق",
    teamCarousel: "فريقنا",
    joinTitle: "انضم إلى فريقنا",
    joinBody:
      "يسعدنا دائماً التعرف على أطباء أسنان وأخصائيي صحة فم يؤمنون بالعمل بهدوء وإتقان. راسلنا وأخبرنا كيف تحب أن تكون أيام عملك.",
    joinSubject: "الانضمام إلى فريق NUV",
    getInTouch: "راسلنا",
  },
} as const;

export function aboutMetadata(lang: Locale): Metadata {
  const t = COPY[lang];
  return { title: t.metaTitle, description: t.metaDescription, alternates: languageAlternates("/about") };
}

export function AboutPage({ lang }: { lang: Locale }) {
  const t = COPY[lang];
  const ui = UI[lang];
  const people = TEAM[lang];

  return (
    <LocaleProvider lang={lang}>
      <SiteHeader />

      <main id="main" className="flex-1">
        <HeroSplit tone="green" priority src="/images/reception-close.webp" alt={t.heroAlt} title={t.heroTitle} intro={t.heroIntro} />

        <section className="section">
          <div className="container xtra">
            <div className="row">
              <div className="col col-4">
                <h2 className="h2">{t.approach}</h2>
              </div>
              <div className="col col-8">
                <div className="two-up">
                  <p className="paragraph-lg">{t.approachLead}</p>
                  <p className="paragraph-md">{t.approachBody}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="media anamorphic zoom-media">
          <Image src="/images/lounge.webp" alt={t.loungeAlt} fill sizes="100vw" className="object-cover" />
        </section>

        <section className="section">
          <div className="container xtra">
            <div className="row">
              <div className="col col-4">
                <p className="eyebrow">{t.practiceEyebrow}</p>
                <h2 className="h2 mt-4 max-w-[16ch]">{t.practiceTitle}</h2>
              </div>
              <div className="col col-8">
                <p className="paragraph-lg max-w-[46ch]">{t.practiceLead}</p>
                <p className="paragraph-md mt-6 max-w-[48ch]">{t.practiceBody}</p>
              </div>
            </div>

            <div className="num-grid mt-24">
              {t.principles.map((item) => (
                <div key={item.num} className="num-block">
                  <span className="num-block__num">{item.num}</span>
                  <h3 className="h3">{item.title}</h3>
                  <p className="paragraph-md">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section green">
          <div className="container xtra">
            <div className="row">
              <div className="col col-4">
                <h2 className="h2 max-w-[14ch]">{t.answerTitle}</h2>
              </div>
              <div className="col col-8">
                <p className="paragraph-lg max-w-[42ch]">{t.answerBody}</p>
                <button type="button" data-book-online className="button light mt-8">
                  <Roll>{ui.bookOnline}</Roll>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container xtra">
            <div className="row end mb-10">
              <div className="col col-8">
                <p className="eyebrow">{t.teamEyebrow}</p>
                <h2 className="h2 mt-4">{t.teamTitle}</h2>
              </div>
              <div className="col col-4 flex justify-end">
                <Link href={localePath(lang, "/our-team")} className="link-arrow">
                  {t.meetEveryone}
                  <span className="btn-icon">
                    <ArrowIcon />
                  </span>
                </Link>
              </div>
            </div>

            <Carousel label={t.teamCarousel}>
              {people.map((person) => (
                <article key={person.name} className="team-card">
                  <div className="media ratio-3x4 zoom-media">
                    <Image src={person.src} alt={person.alt} fill sizes="(min-width: 992px) 50vw, 90vw" className="object-cover" />
                  </div>
                  <h3 className="name">{person.name}</h3>
                  <p className="role">{person.role}</p>
                  <p className="paragraph-sm">{person.short}</p>
                </article>
              ))}
            </Carousel>
          </div>
        </section>

        <section className="section gold">
          <div className="container xtra">
            <div className="row">
              <div className="col col-4">
                <h2 className="h2">{t.joinTitle}</h2>
              </div>
              <div className="col col-8">
                <p className="paragraph-lg max-w-[42ch]">{t.joinBody}</p>
                <a href={`mailto:${CLINIC_PROFILE.email}?subject=${encodeURIComponent(t.joinSubject)}`} className="button mt-8">
                  <Roll>{t.getInTouch}</Roll>
                </a>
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
