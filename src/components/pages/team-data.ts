/** The dentists, in both languages. Used on About and Our Team. */
export const TEAM = {
  en: [
    {
      name: "Dr. Ayman Saleh",
      role: "Lead Dentist / Implantologist",
      src: "/images/team-ayman.webp",
      alt: "Dr. Ayman Saleh, lead dentist and implantologist at NUV",
      short:
        "Twenty years of family practice and implant work, with a soft spot for nervous first visits and a firmly unhurried chair.",
      bio: "Leads the practice and has spent twenty years restoring smiles, with a particular focus on implants and full-mouth rehabilitation. He still takes the emergency calls himself and has a soft spot for nervous first visits.",
    },
    {
      name: "Dr. Leila Mohammad",
      role: "Orthodontist / Dentist",
      src: "/images/team-leila.webp",
      alt: "Dr. Leila Mohammad, orthodontist and dentist at NUV",
      short:
        "Plans alignment around the whole face, from clear aligners to fixed braces, and shows you the same scans she works from.",
      bio: "Plans alignment cases around the whole face rather than the arch alone, from clear aligners to fixed braces. She shows you the same scans she works from and is honest about how long a result will take.",
    },
  ],
  ar: [
    {
      name: "د. أيمن صالح",
      role: "طبيب الأسنان الرئيسي / أخصائي زراعة",
      src: "/images/team-ayman.webp",
      alt: "د. أيمن صالح، طبيب الأسنان الرئيسي وأخصائي الزراعة في NUV",
      short: "عشرون عاماً في طب أسنان العائلة والزراعة، مع اهتمام خاص بالزيارات الأولى للمرضى القلقين، وكرسي لا يعرف الاستعجال.",
      bio: "يدير العيادة، وقضى عشرين عاماً في إعادة الابتسامات، مع تركيز خاص على الزراعة وإعادة تأهيل الفم بالكامل. ما زال يرد على اتصالات الطوارئ بنفسه، ويهتم بشكل خاص بالمرضى القلقين في زيارتهم الأولى.",
    },
    {
      name: "د. ليلى محمد",
      role: "أخصائية تقويم / طبيبة أسنان",
      src: "/images/team-leila.webp",
      alt: "د. ليلى محمد، أخصائية التقويم وطبيبة الأسنان في NUV",
      short: "تخطط للتقويم بما يناسب الوجه كاملاً، من التقويم الشفاف إلى التقويم الثابت، وتريك الصور نفسها التي تعمل عليها.",
      bio: "تخطط لحالات التقويم بالنظر إلى الوجه كاملاً لا إلى الأسنان وحدها، من التقويم الشفاف إلى التقويم الثابت. تريك الصور نفسها التي تعمل عليها، وتكون صريحة معك حول المدة التي تحتاجها النتيجة.",
    },
  ],
} as const;
