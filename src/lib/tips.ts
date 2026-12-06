/**
 * Dental care tips (bilingual). General guidance only — each article ends by
 * pointing readers to the clinic for advice about their own teeth.
 * To add one: copy an entry, give it a new `slug`, and fill both languages.
 */

type Block =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; text: string };

export type TipArticle = {
  slug: string;
  readMinutes: number;
  en: { title: string; summary: string; body: Block[] };
  ar: { title: string; summary: string; body: Block[] };
};

export const TIPS: TipArticle[] = [
  {
    slug: "after-tooth-extraction",
    readMinutes: 3,
    en: {
      title: "After a tooth extraction: the first few days",
      summary: "What to do (and avoid) so the socket heals well and you stay comfortable.",
      body: [
        { type: "p", text: "A blood clot forms in the socket after an extraction. Protecting that clot is the most important part of healing." },
        { type: "h2", text: "The first 24 hours" },
        {
          type: "list",
          items: [
            "Bite gently on the gauze for 30–45 minutes, and replace it if bleeding continues.",
            "Don’t rinse, spit forcefully or drink through a straw — suction can dislodge the clot.",
            "Don’t smoke. Smoking slows healing and raises the risk of a painful dry socket.",
            "Eat soft, lukewarm food and chew on the other side.",
            "A cold pack on the cheek, 15–20 minutes at a time, helps with swelling.",
          ],
        },
        { type: "h2", text: "From the second day" },
        {
          type: "list",
          items: [
            "Rinse gently with warm salt water (half a teaspoon in a glass) after meals.",
            "Keep brushing your other teeth, carefully around the area.",
            "Take pain relief only as your dentist advised.",
          ],
        },
        {
          type: "callout",
          text: "Call the clinic if bleeding doesn’t stop with pressure, swelling or pain gets worse after day three, or you have a fever.",
        },
      ],
    },
    ar: {
      title: "بعد خلع السن: الأيام الأولى",
      summary: "ماذا تفعل (وماذا تتجنب) حتى يلتئم مكان الخلع جيداً وتبقى مرتاحاً.",
      body: [
        { type: "p", text: "بعد الخلع تتكوّن جلطة دموية في مكان السن. المحافظة على هذه الجلطة هي أهم جزء في الشفاء." },
        { type: "h2", text: "أول 24 ساعة" },
        {
          type: "list",
          items: [
            "اضغط بلطف على قطعة الشاش لمدة 30–45 دقيقة، وبدّلها إذا استمر النزيف.",
            "لا تمضمض ولا تبصق بقوة ولا تشرب بالشفاطة (المصاصة) — الشفط قد يحرّك الجلطة.",
            "لا تدخّن. التدخين يؤخر الشفاء ويزيد خطر التهاب مكان الخلع (السنخ الجاف) المؤلم.",
            "كُل طعاماً طرياً وفاتراً، وامضغ على الجهة الأخرى.",
            "كمادة باردة على الخد، 15–20 دقيقة كل مرة، تخفف الانتفاخ.",
          ],
        },
        { type: "h2", text: "من اليوم الثاني" },
        {
          type: "list",
          items: [
            "مضمض بلطف بماء دافئ وملح (نصف ملعقة صغيرة في كوب) بعد الأكل.",
            "استمر في تنظيف باقي أسنانك، وانتبه حول مكان الخلع.",
            "خذ المسكّن فقط كما وصفه لك الطبيب.",
          ],
        },
        {
          type: "callout",
          text: "اتصل بالعيادة إذا لم يتوقف النزيف مع الضغط، أو زاد الانتفاخ أو الألم بعد اليوم الثالث، أو ظهرت عندك حرارة.",
        },
      ],
    },
  },
  {
    slug: "daily-brushing-routine",
    readMinutes: 2,
    en: {
      title: "A daily routine that actually protects your teeth",
      summary: "Two minutes, twice a day — and the small details that make it count.",
      body: [
        {
          type: "list",
          items: [
            "Brush twice a day for two minutes with a fluoride toothpaste.",
            "Use a soft brush at a slight angle to the gumline, with small gentle circles. Hard scrubbing wears enamel and gums.",
            "Spit out the toothpaste after brushing, but don’t rinse straight away — the fluoride keeps working.",
            "Clean between your teeth once a day with floss or small interdental brushes.",
            "Change your toothbrush every three months, or sooner if the bristles splay.",
            "Keep sugary snacks and fizzy drinks to mealtimes rather than sipping all day.",
          ],
        },
        { type: "callout", text: "Bleeding gums when you brush usually mean inflammation, not brushing too much. Keep cleaning gently and book a check-up." },
      ],
    },
    ar: {
      title: "روتين يومي يحمي أسنانك فعلاً",
      summary: "دقيقتان، مرتين في اليوم — مع تفاصيل صغيرة تصنع الفرق.",
      body: [
        {
          type: "list",
          items: [
            "نظّف أسنانك مرتين يومياً لمدة دقيقتين بمعجون يحتوي على الفلورايد.",
            "استخدم فرشاة ناعمة بزاوية مائلة قليلاً نحو اللثة، بحركات دائرية صغيرة ولطيفة. الفرك القوي يؤذي المينا واللثة.",
            "ابصق المعجون بعد التنظيف، لكن لا تمضمض بالماء مباشرة — حتى يستمر الفلورايد في حماية أسنانك.",
            "نظّف بين الأسنان مرة يومياً بالخيط أو بفرشاة ما بين الأسنان.",
            "غيّر فرشاتك كل ثلاثة أشهر، أو قبل ذلك إذا انفرشت شعيراتها.",
            "خلّي الحلويات والمشروبات الغازية مع الوجبات، بدل ما تكون على مدار اليوم.",
          ],
        },
        { type: "callout", text: "نزيف اللثة أثناء التنظيف غالباً علامة التهاب، وليس بسبب كثرة التنظيف. استمر بالتنظيف بلطف واحجز موعد فحص." },
      ],
    },
  },
  {
    slug: "childrens-teeth",
    readMinutes: 3,
    en: {
      title: "Children’s teeth: from the first tooth",
      summary: "When to start brushing, when to visit the dentist, and habits worth building early.",
      body: [
        {
          type: "list",
          items: [
            "Start cleaning as soon as the first tooth appears, with a smear of fluoride toothpaste (the size of a grain of rice).",
            "From age three, use a pea-sized amount, and brush for your child until they can do it well themselves — usually around age seven or eight.",
            "Don’t put a baby to sleep with a bottle of milk or juice; it bathes the teeth in sugar overnight.",
            "Plan the first dental visit by the first birthday or when the first teeth come in, then regular check-ups.",
            "Baby teeth matter: they hold space for adult teeth and help with eating and speech.",
          ],
        },
        { type: "callout", text: "Talk about the dentist in a positive, calm way. Avoid using a visit as a threat — it builds fear that lasts." },
      ],
    },
    ar: {
      title: "أسنان الأطفال: من أول سن",
      summary: "متى تبدأ بالتنظيف، ومتى تزور طبيب الأسنان، وعادات تستحق أن تبدأ مبكراً.",
      body: [
        {
          type: "list",
          items: [
            "ابدأ التنظيف بمجرد ظهور أول سن، بكمية صغيرة جداً من معجون الفلورايد (بحجم حبة الأرز).",
            "من عمر ثلاث سنوات استخدم كمية بحجم حبة البازيلاء، ونظّف أسنان طفلك بنفسك حتى يتقنها — غالباً حتى عمر سبع أو ثماني سنوات.",
            "لا تجعل طفلك ينام ورضّاعة الحليب أو العصير في فمه؛ فهذا يغمر أسنانه بالسكر طوال الليل.",
            "خطّط لأول زيارة لطبيب الأسنان عند عمر سنة أو عند ظهور الأسنان الأولى، ثم فحوصات منتظمة.",
            "الأسنان اللبنية مهمة: تحفظ المكان للأسنان الدائمة وتساعد في الأكل والنطق.",
          ],
        },
        { type: "callout", text: "احكِ عن طبيب الأسنان بطريقة إيجابية وهادئة. لا تستخدم زيارة الطبيب للتخويف — فهذا يزرع خوفاً يدوم." },
      ],
    },
  },
  {
    slug: "teeth-whitening",
    readMinutes: 2,
    en: {
      title: "Teeth whitening: what to know first",
      summary: "What whitening can and can’t do, and how to keep the result.",
      body: [
        {
          type: "list",
          items: [
            "Whitening works on natural teeth. It doesn’t change the colour of fillings, crowns or veneers.",
            "A check-up comes first: decay or gum problems should be treated before whitening.",
            "Temporary sensitivity is common and usually settles within a few days.",
            "Avoid strongly coloured food and drinks (coffee, tea, cola) for the first 48 hours.",
            "Be careful with whitening products bought online — some are too strong or too abrasive.",
          ],
        },
        { type: "callout", text: "Results vary from person to person. We’ll tell you honestly at the check-up what shade is realistic for your teeth." },
      ],
    },
    ar: {
      title: "تبييض الأسنان: ما يجب أن تعرفه أولاً",
      summary: "ما الذي يستطيع التبييض فعله وما لا يستطيعه، وكيف تحافظ على النتيجة.",
      body: [
        {
          type: "list",
          items: [
            "التبييض يعمل على الأسنان الطبيعية فقط، ولا يغيّر لون الحشوات أو التيجان أو الفينير.",
            "الفحص يأتي أولاً: يجب علاج التسوس ومشاكل اللثة قبل التبييض.",
            "الحساسية المؤقتة شائعة، وغالباً تختفي خلال أيام قليلة.",
            "تجنّب الأطعمة والمشروبات الملوّنة (القهوة، الشاي، الكولا) أول 48 ساعة.",
            "انتبه من منتجات التبييض المشتراة من الإنترنت — بعضها قوي جداً أو خشن ويؤذي الأسنان.",
          ],
        },
        { type: "callout", text: "النتائج تختلف من شخص لآخر. سنخبرك بصراحة في الفحص ما هي الدرجة الواقعية لأسنانك." },
      ],
    },
  },
  {
    slug: "toothache-when-to-call",
    readMinutes: 2,
    en: {
      title: "Toothache: when to call straight away",
      summary: "How to tell a toothache that can wait a day from one that can’t.",
      body: [
        { type: "h2", text: "Call the clinic the same day if you have" },
        {
          type: "list",
          items: [
            "Swelling in the face, jaw or under the tongue.",
            "Pain with a fever, or a bad taste and pus around a tooth.",
            "A knocked-out adult tooth — hold it by the crown, keep it in milk, and come in immediately.",
            "A broken tooth with sharp pain.",
          ],
        },
        { type: "h2", text: "Until your appointment" },
        {
          type: "list",
          items: ["Rinse with warm salt water.", "Use pain relief as directed on the packet.", "Don’t put aspirin or anything else directly on the gum — it burns the tissue."],
        },
        {
          type: "callout",
          text: "Swelling that makes it hard to breathe or swallow is an emergency: call an ambulance on 101 or go to the nearest hospital.",
        },
      ],
    },
    ar: {
      title: "ألم الأسنان: متى تتصل فوراً",
      summary: "كيف تفرّق بين ألم يمكن أن ينتظر يوماً، وألم لا يحتمل التأجيل.",
      body: [
        { type: "h2", text: "اتصل بالعيادة في نفس اليوم إذا كان عندك" },
        {
          type: "list",
          items: [
            "انتفاخ في الوجه أو الفك أو تحت اللسان.",
            "ألم مع حرارة، أو طعم سيئ وصديد حول السن.",
            "سن دائم خرج من مكانه — امسكه من التاج، ضعه في الحليب، وتعال فوراً.",
            "سن مكسور مع ألم حاد.",
          ],
        },
        { type: "h2", text: "حتى موعدك" },
        {
          type: "list",
          items: ["مضمض بماء دافئ وملح.", "خذ المسكّن حسب التعليمات على العلبة.", "لا تضع الأسبرين أو أي شيء آخر مباشرة على اللثة — فهو يحرق الأنسجة."],
        },
        {
          type: "callout",
          text: "الانتفاخ الذي يصعّب التنفس أو البلع حالة طارئة: اتصل بالإسعاف على 101 أو توجّه لأقرب مستشفى.",
        },
      ],
    },
  },
];

export function findTip(slug: string): TipArticle | undefined {
  return TIPS.find((tip) => tip.slug === slug);
}
