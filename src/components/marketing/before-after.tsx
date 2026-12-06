"use client";

import Image from "next/image";
import { useId, useState } from "react";

import { useLocale } from "@/components/locale-provider";
import { RESULTS, type ResultCase } from "@/lib/clinic-content";

const COPY = {
  en: {
    eyebrow: "Before & after",
    title: "Real results.",
    body: "Drag the handle to compare. Every photo is shared with the patient’s permission.",
    emptyTitle: "Real results, coming soon.",
    emptyBody: "We’ll share before-and-after photos of real NUV patients here, only with their permission.",
    before: "Before",
    after: "After",
    slider: (name: string) => `Compare before and after: ${name}`,
  },
  ar: {
    eyebrow: "قبل وبعد",
    title: "نتائج حقيقية.",
    body: "اسحب المؤشر للمقارنة. كل الصور منشورة بموافقة المريض.",
    emptyTitle: "نتائج حقيقية، قريباً.",
    emptyBody: "سننشر هنا صور قبل وبعد لمرضى حقيقيين في NUV، وفقط بموافقتهم.",
    before: "قبل",
    after: "بعد",
    slider: (name: string) => `قارن قبل وبعد: ${name}`,
  },
} as const;

/** Before/after gallery from `clinic-content.ts`, each case a drag-to-compare slider. */
export function BeforeAfter() {
  const lang = useLocale();
  const t = COPY[lang];

  return (
    <section className="section green" aria-labelledby="results-title">
      <div className="container xtra">
        <div className="row mb-10">
          <div className="col col-4">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 id="results-title" className="h2 mt-4">
              {RESULTS.length > 0 ? t.title : t.emptyTitle}
            </h2>
          </div>
          <div className="col col-8">
            <p className="paragraph-lg max-w-[40ch]">{RESULTS.length > 0 ? t.body : t.emptyBody}</p>
          </div>
        </div>

        {RESULTS.length > 0 ? (
          <div className="results-grid">
            {RESULTS.map((item) => (
              <CompareSlider key={item.id} item={item} />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function CompareSlider({ item }: { item: ResultCase }) {
  const lang = useLocale();
  const t = COPY[lang];
  const [position, setPosition] = useState(50);
  const id = useId();
  const name = item.treatment[lang];

  return (
    <figure className="compare">
      {/* Always laid out left-to-right so "before" stays on the left in both languages. */}
      <div className="compare__frame" dir="ltr">
        <Image src={item.after} alt={`${t.after}: ${name}`} fill sizes="(min-width: 992px) 45vw, 100vw" className="object-cover" />
        <div className="compare__before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <Image src={item.before} alt={`${t.before}: ${name}`} fill sizes="(min-width: 992px) 45vw, 100vw" className="object-cover" />
        </div>
        <div className="compare__handle" style={{ left: `${position}%` }} aria-hidden="true" />
        <span className="compare__tag compare__tag--before">{t.before}</span>
        <span className="compare__tag compare__tag--after">{t.after}</span>
        <label htmlFor={id} className="sr-only">
          {t.slider(name)}
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="compare__range"
        />
      </div>
      <figcaption className="paragraph-sm mt-3">
        <b>{name}</b>
        {item.note ? <span className="opacity-70"> · {item.note[lang]}</span> : null}
      </figcaption>
    </figure>
  );
}
