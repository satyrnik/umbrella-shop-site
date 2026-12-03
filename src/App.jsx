// src/App.jsx
import React, { useEffect, useState } from "react";
import { I18nProvider, useI18n, AVAILABLE_LANGS } from "./i18n";

import Hero from "./components/Hero";
import Products from "./components/Products";
import Quality from "./components/Quality";
import Certificates from "./components/Certificates";
import Verify from "./components/Verify";
import Footer from "./components/Footer";

// стили
import "./styles/header.css";
import "./styles/sections.css";

const LANG_LABEL = {
  en: "EN",
  ru: "RU",
  de: "DE",
  es: "ES",
  fr: "FR",
  it: "IT",
};

const A11Y_LABELS = {
  en: {
    openMenu: "Open navigation",
    closeMenu: "Close navigation",
    chooseLanguage: "Choose language",
  },
  ru: {
    openMenu: "Открыть навигацию",
    closeMenu: "Закрыть навигацию",
    chooseLanguage: "Выбрать язык",
  },
  de: {
    openMenu: "Navigation öffnen",
    closeMenu: "Navigation schließen",
    chooseLanguage: "Sprache auswählen",
  },
  es: {
    openMenu: "Abrir navegación",
    closeMenu: "Cerrar navegación",
    chooseLanguage: "Elegir idioma",
  },
  fr: {
    openMenu: "Ouvrir la navigation",
    closeMenu: "Fermer la navigation",
    chooseLanguage: "Choisir la langue",
  },
  it: {
    openMenu: "Apri navigazione",
    closeMenu: "Chiudi navigazione",
    chooseLanguage: "Scegli lingua",
  },
};

function AppInner() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const { t, lang, setLang } = useI18n();
  const a11y = A11Y_LABELS[lang] || A11Y_LABELS.en;

  useEffect(() => {
    // тут только реальные секции страницы
    const ids = ["hero", "products", "quality", "certificates", "verify"];

    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const links = Array.from(document.querySelectorAll(".nav .nav-link"));

    sections.forEach((section) => {
      section.classList.add("section-anim");
    });

    const setActive = (id) => {
      if (!id) return;
      links.forEach((a) => a.classList.remove("active"));
      const link = links.find((a) => a.getAttribute("href") === `#${id}`);
      if (link) link.classList.add("active");
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("section-visible");
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -20% 0px",
      }
    );

    sections.forEach((s) => io.observe(s));

    const headerEl = document.getElementById("site-header");

    let scrollFrame = 0;

    const updateScrollState = () => {
      if (headerEl) {
        if (window.scrollY > 10) {
          headerEl.classList.add("header-scrolled");
        } else {
          headerEl.classList.remove("header-scrolled");
        }
      }

      const headerOffset = headerEl ? headerEl.offsetHeight : 0;
      const activationLine = headerOffset + Math.min(window.innerHeight * 0.28, 220);
      let currentId = sections[0]?.id ?? null;

      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= activationLine && rect.bottom > activationLine) {
          currentId = sec.id;
        }
      });

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        currentId = sections.at(-1)?.id ?? currentId;
      }

      if (currentId) {
        setActive(currentId);
      }
    };

    const handleScroll = () => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = 0;
        updateScrollState();
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    updateScrollState();

    let hashScrollFrame;
    const initialHash = window.location.hash.replace("#", "");
    if (initialHash) {
      const target = document.getElementById(initialHash);
      if (target) {
        target.classList.add("section-visible");
        setActive(initialHash);
        hashScrollFrame = window.requestAnimationFrame(() => {
          const headerHeight = headerEl?.offsetHeight ?? 0;
          window.scrollTo({ top: Math.max(0, target.offsetTop - headerHeight) });
        });
      }
    }

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (scrollFrame) {
        window.cancelAnimationFrame(scrollFrame);
      }
      if (hashScrollFrame) {
        window.cancelAnimationFrame(hashScrollFrame);
      }
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setLangOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const handleNavClick = (event) => {
    const href = event.currentTarget.getAttribute("href");
    if (!href?.startsWith("#")) return;

    event.preventDefault();

    const target = document.getElementById(href.slice(1));
    target?.classList.add("section-visible");

    setMenuOpen(false);
    setLangOpen(false);

    window.history.pushState(null, "", href);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (!target) return;

        const headerHeight = document.getElementById("site-header")?.offsetHeight ?? 0;
        const targetTop = target.offsetTop - headerHeight;
        window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
      });
    });
  };

  const handleLangSelect = (code) => {
    setLang(code);
    setLangOpen(false);
  };

  return (
    <>
      <header
        id="site-header"
        className={`header ${menuOpen ? "header--menu-open" : ""}`}
      >
        <div className="header-inner">
          {/* ЛОГОТИП */}
          <a
            href="#hero"
            className="logo"
            aria-label="Umbrella Pharmaceuticals"
            onClick={handleNavClick}
          >
            <img
              src="/umbrella-logo.png"
              alt="Umbrella Pharmaceuticals logo"
              className="logo-img"
              width="64"
              height="64"
            />
            <span className="logo-copy">
              <span className="logo-title">
                <span className="logo-red">UMBRELLA</span>
              </span>
              <span className="logo-meta">Pharmaceuticals</span>
            </span>
          </a>

          {/* ЯЗЫКОВОЙ СВИЧЕР ДЛЯ МОБИЛКИ — внутри раскрытого меню */}
          {menuOpen && (
            <div className="nav-lang-floating-mobile">
              <button
                type="button"
                className="lang-btn-main lang-btn-main--mobile"
                aria-label={a11y.chooseLanguage}
                aria-expanded={langOpen}
                aria-controls="mobile-language-menu"
                aria-haspopup="menu"
                onClick={() => setLangOpen((v) => !v)}
              >
                <span className="lang-flag">
                  <img
                    src={`/img/flags/${lang}.svg`}
                    alt={LANG_LABEL[lang] || lang.toUpperCase()}
                  />
                </span>
                <span className="lang-label">
                  {LANG_LABEL[lang] || lang.toUpperCase()}
                </span>
                <span className="lang-caret">▾</span>
              </button>

              {langOpen && (
                <div
                  id="mobile-language-menu"
                  className="lang-dropdown lang-dropdown--mobile"
                  role="menu"
                >
                  {AVAILABLE_LANGS.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      className={
                        l.code === lang
                          ? "lang-option lang-option--active"
                          : "lang-option"
                      }
                      role="menuitemradio"
                      aria-checked={l.code === lang}
                      onClick={() => handleLangSelect(l.code)}
                    >
                      <span className="lang-option-flag">
                        <img
                          src={`/img/flags/${l.code}.svg`}
                          alt={LANG_LABEL[l.code] || l.label}
                        />
                      </span>
                      <span className="lang-option-label">
                        {LANG_LABEL[l.code] || l.label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* НАВИГАЦИЯ */}
          <nav
            id="primary-navigation"
            className={`nav ${menuOpen ? "nav--open" : ""}`}
            aria-label="Primary navigation"
          >
            <a href="#hero" className="nav-link" data-index="01" onClick={handleNavClick}>
              {t("nav.main") ?? "Main"}
            </a>
            <a href="#products" className="nav-link" data-index="02" onClick={handleNavClick}>
              {t("nav.products") ?? "Products"}
            </a>
            <a href="#quality" className="nav-link" data-index="03" onClick={handleNavClick}>
              {t("nav.quality") ?? "Quality"}
            </a>
            <a
              href="#certificates"
              className="nav-link"
              data-index="04"
              onClick={handleNavClick}
            >
              {t("nav.certificates") ?? "Certificates"}
            </a>
            <a href="#verify" className="nav-link" data-index="05" onClick={handleNavClick}>
              {t("nav.verify") ?? "Verify"}
            </a>
          </nav>

          {/* БУРГЕР */}
          <button
            type="button"
            className={`nav-toggle ${menuOpen ? "nav-toggle--open" : ""}`}
            aria-label={menuOpen ? a11y.closeMenu : a11y.openMenu}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => {
              setMenuOpen((v) => !v);
              setLangOpen(false);
            }}
          >
            <span className="nav-toggle-line" />
            <span className="nav-toggle-line" />
            <span className="nav-toggle-line" />
          </button>

          {/* ДЕСКТОПНЫЙ ЯЗЫКОВОЙ СВИЧЕР (право хедера) */}
          <div className="header-lang-floating">
            <button
              type="button"
              className="lang-btn-main"
              aria-label={a11y.chooseLanguage}
              aria-expanded={langOpen}
              aria-controls="desktop-language-menu"
              aria-haspopup="menu"
              onClick={() => setLangOpen((v) => !v)}
            >
              <span className="lang-flag">
                <img
                  src={`/img/flags/${lang}.svg`}
                  alt={LANG_LABEL[lang] || lang.toUpperCase()}
                />
              </span>
              <span className="lang-label">
                {LANG_LABEL[lang] || lang.toUpperCase()}
              </span>
              <span className="lang-caret">▾</span>
            </button>

            {langOpen && (
              <div
                id="desktop-language-menu"
                className="lang-dropdown"
                role="menu"
              >
                {AVAILABLE_LANGS.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    className={
                      l.code === lang
                        ? "lang-option lang-option--active"
                        : "lang-option"
                    }
                    role="menuitemradio"
                    aria-checked={l.code === lang}
                    onClick={() => handleLangSelect(l.code)}
                  >
                    <span className="lang-option-flag">
                      <img
                        src={`/img/flags/${l.code}.svg`}
                        alt={LANG_LABEL[l.code] || l.label}
                      />
                    </span>
                    <span className="lang-option-label">
                      {LANG_LABEL[l.code] || l.label}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <Products />
        <Quality />
        <Certificates />
        <Verify />
      </main>

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <AppInner />
    </I18nProvider>
  );
}
