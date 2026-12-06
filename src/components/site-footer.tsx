"use client";

import Link from "next/link";
import { useState } from "react";

import { useLocale, useUi } from "@/components/locale-provider";
import { WhatsAppButton } from "@/components/marketing/whatsapp-button";
import { Wordmark } from "@/components/marketing/wordmark";
import { CLINIC_PROFILE, whatsappLink } from "@/lib/clinic-profile";
import { localePath } from "@/lib/i18n";

const COPYRIGHT_YEAR = 2026;

/**
 * The reference's closing green plate: full-viewport, an edge-to-edge wordmark
 * with a script line riding its top edge, the same six nav cells, a four-column
 * meta row and a full-bleed legal bar.
 */
export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const lang = useLocale();
  const ui = useUi();
  const f = ui.footer;

  return (
    <footer className="section footer">
      <div className="container">
        <div className="footer-head">
          <Link href={localePath(lang, "/")} className="footer-wordmark" aria-label={ui.homeLabel}>
            <span className="footer-script">{f.script}</span>
            <Wordmark />
          </Link>

          <div className="footer-nav row flush">
            {ui.nav.map((item) => (
              <div key={item.href} className="col nav-cell">
                <Link href={localePath(lang, item.href)} className="nav-link">
                  {item.label}
                </Link>
              </div>
            ))}
            <div className="col nav-cell">
              <Link href={localePath(lang, "/our-team")} className="nav-link">
                {ui.ourTeam}
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-grid">
          <div>
            <h3 className="h3">{f.contact}</h3>
            <div className="rule" />
            <ul className="paragraph-sm paragraph-short space-y-1">
              <li>
                <a href={CLINIC_PROFILE.phoneHref} dir="ltr">{CLINIC_PROFILE.phone}</a>
              </li>
              <li>
                <a href={whatsappLink(ui.whatsapp.greeting)} target="_blank" rel="noreferrer">
                  {f.whatsapp}
                </a>
              </li>
              <li>
                <a href={`mailto:${CLINIC_PROFILE.email}`}>{CLINIC_PROFILE.email}</a>
              </li>
              <li>
                <a href={CLINIC_PROFILE.instagram} target="_blank" rel="noreferrer" dir="ltr">
                  {CLINIC_PROFILE.instagramHandle}
                </a>
              </li>
            </ul>
            <ul className="mt-4 flex gap-1">
              <li>
                <a
                  href={CLINIC_PROFILE.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={f.instagramLabel}
                  className="block w-6"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="h3">{f.address}</h3>
            <div className="rule" />
            <p className="paragraph-sm paragraph-short">
              {f.addressLines[0]}
              <br />
              {f.addressLines[1]}
            </p>
            <p className="paragraph-sm paragraph-short mt-2">
              <a href={CLINIC_PROFILE.mapsHref} target="_blank" rel="noreferrer">
                {f.directions}
              </a>
            </p>
            <p className="paragraph-sm paragraph-short mt-3">
              {f.ledBy}
            </p>
          </div>

          <div>
            <h3 className="h3">{f.hours}</h3>
            <div className="rule" />
            <p className="paragraph-sm paragraph-short">
              {f.hoursLines.map((line, index) => (
                <span key={line}>
                  {index > 0 ? <br /> : null}
                  {line}
                </span>
              ))}
            </p>
          </div>

          <div>
            <h3 className="h3">{f.newsletter}</h3>
            <div className="rule" />
            <p className="paragraph-sm paragraph-short mb-3">
              {f.newsletterBody}
            </p>
            {subscribed ? (
              <p className="paragraph-md form-success">{f.subscribed}</p>
            ) : (
              <form
                className="flex flex-col items-start gap-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!email.includes("@")) return;
                  setSubscribed(true);
                }}
              >
                <label className="sr-only" htmlFor="footer-email">
                  {f.emailLabel}
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={f.emailLabel}
                  className="newsletter-input"
                />
                <button type="submit" className="button">
                  {f.subscribe}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="container full footer-bottom">
        <div className="container">
          <div className="row flush">
            <div className="col col-2">
              <p className="paragraph-sm paragraph-short mb-0">© NUV {COPYRIGHT_YEAR}</p>
            </div>
            <div className="col col-6">
              <Link href={localePath(lang, "/privacy")} className="paragraph-sm paragraph-short mb-0 no-underline">
                {f.privacy}
              </Link>
            </div>
            <div className="col col-4 text-end">
              <span className="paragraph-sm paragraph-short mb-0">
                {f.madeIn}
              </span>
            </div>
          </div>
        </div>
      </div>
      <WhatsAppButton />
    </footer>
  );
}
