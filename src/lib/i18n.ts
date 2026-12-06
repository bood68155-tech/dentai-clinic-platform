import { CLINIC_PROFILE } from "@/lib/clinic-profile";

/**
 * Two-language support for the public site (English + Arabic).
 *
 * English pages live at their usual paths (`/about`), Arabic pages at the same
 * path under `/ar` (`/ar/about`). Both are prerendered, so each language keeps
 * its own URL for sharing and for search engines. The clinic platform
 * (`/clinic`, `/account`, `/login`) stays in English.
 */

export type Locale = "en" | "ar";

export const LOCALES: Locale[] = ["en", "ar"];

export function isRtl(lang: Locale): boolean {
  return lang === "ar";
}

/** `/about` → `/ar/about` for Arabic; unchanged for English. Hash links pass through. */
export function localePath(lang: Locale, path: string): string {
  if (lang === "en" || path.startsWith("#") || /^[a-z]+:/i.test(path)) return path;
  if (path === "/") return "/ar";
  return `/ar${path}`;
}

/** Strip the `/ar` prefix to get the English path for the same page. */
export function stripLocale(pathname: string): string {
  if (pathname === "/ar") return "/";
  if (pathname.startsWith("/ar/")) return pathname.slice(3);
  return pathname;
}

/** Same page in the other language. */
export function switchLocalePath(pathname: string, to: Locale): string {
  return localePath(to, stripLocale(pathname));
}

/** Metadata alternates so search engines pair the two versions of a page. */
export function languageAlternates(path: string) {
  return {
    canonical: path,
    languages: {
      en: path,
      ar: localePath("ar", path),
    },
  };
}

/** Shared copy used by the header, footer, booking dialog and widgets. */
export const UI = {
  en: {
    nav: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Prices", href: "/prices" },
      { label: "New Patients", href: "/new-patients" },
      { label: "Dental Tips", href: "/tips" },
      { label: "Contact", href: "/contact" },
    ],
    ourTeam: "Our Team",
    bookOnline: "Book Online",
    menu: "Menu",
    close: "Close",
    skip: "Skip to Main Content",
    mobileExtra: { appointment: "Appointment", signIn: "Patient sign in", platform: "Clinic platform" },
    homeLabel: "NUV home",
    footer: {
      script: "Dentistry — Not Routine",
      contact: "Contact",
      whatsapp: "WhatsApp us",
      address: "Address",
      addressLines: ["Khan Yunis", "Gaza, Palestine"],
      directions: "Get directions →",
      ledBy: "Led by Ayman Saleh",
      hours: "Hours",
      hoursLines: ["Mon to Wed: 9 am – 6 pm", "Thu: 9 am – 7 pm", "Fri: 9 am – 4 pm · Sat: 9 am – 1 pm", "Sun: Closed"],
      newsletter: "Newsletter",
      newsletterBody: "Want to know about the goings on around the clinic? Get the NUV news.",
      emailLabel: "Email Address",
      subscribe: "Subscribe",
      subscribed: "Thank you! Your submission has been received!",
      privacy: "Privacy Policy",
      madeIn: "Designed with care in Khan Yunis, Gaza",
      instagramLabel: "NUV on Instagram",
    },
    whatsapp: { label: "WhatsApp", aria: "Message NUV on WhatsApp", greeting: "Hello, I'd like to book an appointment at NUV" },
    booking: {
      closeLabel: "Close booking",
      frontDesk: "The front desk",
      city: "Khan Yunis",
      title: "Book an appointment",
      intro:
        "Choose a time, then tell us who to expect. We confirm every request by phone or email the same working day — no payment needed to hold a slot.",
      visit: "Visit",
      visitValue: (min: number) => `${min} min · In clinic`,
      where: "Where",
      whereValue: "Khan Yunis, Gaza",
      now: "Right now",
      nowSuffix: "Gaza",
      preferCall: "Prefer to talk? Call",
      confirmed: "Confirmed",
      received: "Request received.",
      thanks: (name: string) => `Thank you, ${name}. We have pencilled you in for:`,
      when: "When",
      visitLabel: "Visit",
      followUp:
        "The front desk will call to confirm the time and talk through anything we should know before your visit.",
      done: "Done",
      changeTime: "← Change time",
      yourDetails: "Your details",
      slotMeta: (min: number) => `${min} min · In clinic · Gaza time`,
      firstName: "First name",
      lastName: "Last name",
      email: "Email",
      phone: "Phone",
      notes: "What brings you in?",
      placeholders: {
        firstName: "Ahmad",
        lastName: "Abu Shamala",
        email: "ahmad@example.com",
        phone: "+970 59X XXX XXX",
        notes: "A sentence is plenty.",
      },
      sending: "Sending…",
      request: "Request appointment",
      selectDate: "Select a date",
      prevMonth: "Previous month",
      nextMonth: "Next month",
      prevArrow: "←",
      nextArrow: "→",
      unavailable: "unavailable",
      availableTimes: "Available times",
      minutes: (min: number) => `${min} min`,
      noTimes: "No times left on this day. Try the next one.",
      weekdayInitials: ["M", "T", "W", "T", "F", "S", "S"],
    },
    carousel: { prev: "Previous slide", next: "Next slide", goTo: (n: number) => `Go to slide ${n}` },
  },
  ar: {
    nav: [
      { label: "الرئيسية", href: "/" },
      { label: "من نحن", href: "/about" },
      { label: "الخدمات", href: "/services" },
      { label: "الأسعار", href: "/prices" },
      { label: "المرضى الجدد", href: "/new-patients" },
      { label: "نصائح", href: "/tips" },
      { label: "تواصل معنا", href: "/contact" },
    ],
    ourTeam: "فريقنا",
    bookOnline: "احجز موعدك",
    menu: "القائمة",
    close: "إغلاق",
    skip: "انتقل إلى المحتوى",
    mobileExtra: { appointment: "طلب موعد", signIn: "دخول المرضى", platform: "منصة العيادة" },
    homeLabel: "الصفحة الرئيسية لعيادة NUV",
    footer: {
      script: "طبّ أسنان — بلا روتين",
      contact: "تواصل معنا",
      whatsapp: "راسلنا على واتساب",
      address: "العنوان",
      addressLines: ["خانيونس", "غزة، فلسطين"],
      directions: "← الاتجاهات على الخريطة",
      ledBy: "بإشراف د. أيمن صالح",
      hours: "ساعات العمل",
      hoursLines: [
        "الإثنين – الأربعاء: 9 صباحاً – 6 مساءً",
        "الخميس: 9 صباحاً – 7 مساءً",
        "الجمعة: 9 صباحاً – 4 مساءً · السبت: 9 صباحاً – 1 ظهراً",
        "الأحد: مغلق",
      ],
      newsletter: "النشرة البريدية",
      newsletterBody: "بدك تعرف آخر أخبار العيادة وعروضها؟ اشترك في نشرة NUV.",
      emailLabel: "البريد الإلكتروني",
      subscribe: "اشترك",
      subscribed: "شكراً لك! تم استلام اشتراكك.",
      privacy: "سياسة الخصوصية",
      madeIn: "صُمّم بعناية في خانيونس، غزة",
      instagramLabel: "NUV على إنستغرام",
    },
    whatsapp: { label: "واتساب", aria: "راسل عيادة NUV على واتساب", greeting: "مرحباً، بدي أحجز موعد في عيادة NUV" },
    booking: {
      closeLabel: "إغلاق نافذة الحجز",
      frontDesk: "مكتب الاستقبال",
      city: "خانيونس",
      title: "احجز موعدك",
      intro:
        "اختر الوقت المناسب لك، ثم أخبرنا بمن سيحضر. نؤكد كل طلب بالهاتف أو البريد الإلكتروني في نفس يوم العمل — ولا حاجة لأي دفعة لحجز الموعد.",
      visit: "مدة الزيارة",
      visitValue: (min: number) => `${min} دقيقة · في العيادة`,
      where: "المكان",
      whereValue: "خانيونس، غزة",
      now: "الساعة الآن",
      nowSuffix: "بتوقيت غزة",
      preferCall: "تفضّل الحديث معنا؟ اتصل على",
      confirmed: "تم الإرسال",
      received: "استلمنا طلبك.",
      thanks: (name: string) => `شكراً لك يا ${name}. حجزنا لك مبدئياً:`,
      when: "الموعد",
      visitLabel: "نوع الزيارة",
      followUp: "سيتصل بك مكتب الاستقبال لتأكيد الموعد ومعرفة أي شيء يجب أن نعرفه قبل زيارتك.",
      done: "تم",
      changeTime: "→ تغيير الموعد",
      yourDetails: "بياناتك",
      slotMeta: (min: number) => `${min} دقيقة · في العيادة · بتوقيت غزة`,
      firstName: "الاسم الأول",
      lastName: "اسم العائلة",
      email: "البريد الإلكتروني",
      phone: "رقم الجوال",
      notes: "ما سبب زيارتك؟",
      placeholders: {
        firstName: "أحمد",
        lastName: "أبو شمالة",
        email: "ahmad@example.com",
        phone: "+970 59X XXX XXX",
        notes: "جملة واحدة تكفي.",
      },
      sending: "جارٍ الإرسال…",
      request: "أرسل طلب الحجز",
      selectDate: "اختر اليوم",
      prevMonth: "الشهر السابق",
      nextMonth: "الشهر التالي",
      prevArrow: "→",
      nextArrow: "←",
      unavailable: "غير متاح",
      availableTimes: "المواعيد المتاحة",
      minutes: (min: number) => `${min} دقيقة`,
      noTimes: "لا توجد مواعيد متبقية في هذا اليوم. جرّب اليوم التالي.",
      weekdayInitials: ["ن", "ث", "ر", "خ", "ج", "س", "ح"],
    },
    carousel: { prev: "الشريحة السابقة", next: "الشريحة التالية", goTo: (n: number) => `انتقل إلى الشريحة ${n}` },
  },
} as const;

export type UiCopy = (typeof UI)[Locale];

/** Locale-aware date formatting tag for Intl. */
export function intlLocale(lang: Locale): string {
  return lang === "ar" ? "ar-PS-u-nu-latn" : "en-GB";
}

/** The six services, in both languages (same order and codes as CLINIC_PROFILE.services). */
export function servicesFor(lang: Locale) {
  return lang === "ar" ? SERVICES_AR : CLINIC_PROFILE.services;
}

export const SERVICES_AR = [
  {
    code: "01",
    title: "الوقاية والتنظيف",
    body: "فحص دوري كل ستة أشهر، وتنظيف موجّه وعلاج بالفلورايد يُبقي المشاكل الصغيرة صغيرة.",
  },
  {
    code: "02",
    title: "طب الأسنان الترميمي",
    body: "حشوات تجميلية بلون السن، وترميمات وتيجان تُصنع داخل العيادة لإصلاح السن في زيارة واحدة.",
  },
  {
    code: "03",
    title: "علاج العصب",
    body: "علاج قناة الجذر بمساعدة المجهر، مع خطة واضحة ومرحلية لما يحتاجه السن بعد ذلك.",
  },
  {
    code: "04",
    title: "زراعة الأسنان والجراحة",
    body: "زراعة موجّهة وخلع وتطعيم عظمي، بالتنسيق مع تاريخك الطبي.",
  },
  {
    code: "05",
    title: "تجميل الأسنان",
    body: "تبييض وترميم تجميلي وقشور (فينير) مصممة لتناسب وجهك، لا قالباً جاهزاً.",
  },
  {
    code: "06",
    title: "الأطفال والعائلات",
    body: "أول زيارة من عمر ثلاث سنوات، وسدّ الشقوق، وتعامل هادئ يناسب المرضى القلقين.",
  },
] as const;
