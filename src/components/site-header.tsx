"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { useLocale, useUi } from "@/components/locale-provider";
import { BookOnline } from "@/components/marketing/book-online";
import { Roll } from "@/components/marketing/roll";
import { localePath, switchLocalePath } from "@/lib/i18n";

/** Both languages side by side (عربي | EN); the current one is highlighted. */
export function LanguageSwitch({ className }: { className?: string }) {
  const lang = useLocale();
  const pathname = usePathname() ?? "/";
  const options: { code: "ar" | "en"; label: string; title: string }[] = [
    { code: "ar", label: "عربي", title: "اقرأ الموقع بالعربية" },
    { code: "en", label: "EN", title: "Read this site in English" },
  ];
  return (
    <span className={`lang-switch ${className ?? ""}`.trim()} role="group" aria-label="Language / اللغة">
      {options.map((option, index) => (
        <span key={option.code} className="contents">
          {index > 0 ? <span className="lang-switch__sep" aria-hidden="true">|</span> : null}
          {option.code === lang ? (
            <span className="lang-switch__item is-active" lang={option.code} aria-current="true">
              {option.label}
            </span>
          ) : (
            <Link
              href={switchLocalePath(pathname, option.code)}
              hrefLang={option.code}
              lang={option.code}
              title={option.title}
              className="lang-switch__item"
            >
              {option.label}
            </Link>
          )}
        </span>
      ))}
    </span>
  );
}

/**
 * Reference navigation: no logo on desktop, six equal two-column cells with the
 * gold Book Online last, and a single hairline under the bar. On small screens
 * it collapses to Menu / Book Online.
 */
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const lang = useLocale();
  const ui = useUi();

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <a href="#main" className="skip-link">
        {ui.skip}
      </a>

      <header className="nav">
        <div className="container">
          <nav aria-label="Primary" className="nav-desktop row flush">
            {ui.nav.map((item) => (
              <div key={item.href} className="col nav-cell">
                <Link href={localePath(lang, item.href)} className="nav-link">
                  {item.label}
                </Link>
              </div>
            ))}
            <div className="col nav-cell nav-cell-split">
              <button type="button" data-book-online className="nav-link gold">
                {ui.bookOnline}
              </button>
              <LanguageSwitch />
            </div>
          </nav>

          <div className="nav-mobile callout-bar">
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              {ui.menu}
            </button>
            <div className="flex items-center gap-4">
              <LanguageSwitch />
              <button type="button" data-book-online className="button">
                <Roll>{ui.bookOnline}</Roll>
              </button>
            </div>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className="mobile-panel" role="dialog" aria-modal="true" aria-label={ui.menu}>
          <div className="mobile-panel__top">
            <button type="button" className="menu-toggle" onClick={() => setMenuOpen(false)}>
              {ui.close}
            </button>
            <button type="button" data-book-online className="button" onClick={() => setMenuOpen(false)}>
              <Roll>{ui.bookOnline}</Roll>
            </button>
          </div>
          <nav className="flex flex-col" aria-label="Mobile">
            {ui.nav.map((item) => (
              <Link key={item.href} href={localePath(lang, item.href)} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-2">
            <Link href="/book" onClick={() => setMenuOpen(false)}>
              {ui.mobileExtra.appointment}
            </Link>
            <Link href="/login" onClick={() => setMenuOpen(false)}>
              {ui.mobileExtra.signIn}
            </Link>
            <Link href="/clinic" onClick={() => setMenuOpen(false)}>
              {ui.mobileExtra.platform}
            </Link>
            <LanguageSwitch />
          </div>
        </div>
      ) : null}

      <BookOnline />
    </>
  );
}
