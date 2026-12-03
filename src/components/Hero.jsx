import React from "react";
import "../styles/hero.css";
import { useI18n } from "../i18n";
import FacilityMark from "./FacilityMark";
import ScienceSignature from "./ScienceSignature";

export default function Hero() {
  const { t } = useI18n();

  return (
    <section id="hero" className="hero section-anim">
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <FacilityMark variant="hero" />
      <ScienceSignature variant="hero" />

      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-pill">
            <span className="hero-pill-dot" aria-hidden="true" />
            {t("hero.tag")}
          </div>

          <h1 className="hero-title">
            <span className="hero-title-main">
              {t("hero.titleMain")}
              <span className="hero-red">Umbrella</span>
              {t("hero.titleTail")}
            </span>
          </h1>

          <p className="hero-text">{t("hero.text")}</p>

          <div className="hero-actions">
            <a href="#products" className="hero-cta-main">
              <span>{t("hero.ctaPrimary")}</span>
              <span className="hero-cta-arrow" aria-hidden="true">↗</span>
            </a>

            <a href="#about" className="hero-cta-ghost">
              {t("hero.ctaSecondary")}
            </a>
          </div>

          <p className="hero-note">
            <span className="hero-note-code">CARE</span>
            {t("hero.note")}
          </p>
        </div>

        <aside className="hero-specimen" aria-label="Umbrella product specimen">
          <div className="hero-specimen-head">
            <span>PACKAGING VIEW / U-01</span>
            <span className="hero-specimen-status">FRONT</span>
          </div>

          <div className="hero-specimen-visual">
            <div className="hero-specimen-aura" aria-hidden="true" />
            <img
              src="/img/products/preview-product-1.webp"
              alt="Umbrella Pharmaceuticals packaging with three vials"
              width="1254"
              height="1254"
              decoding="async"
              fetchPriority="high"
            />
            <span className="frame-corner frame-corner--tl" aria-hidden="true" />
            <span className="frame-corner frame-corner--tr" aria-hidden="true" />
            <span className="frame-corner frame-corner--bl" aria-hidden="true" />
            <span className="frame-corner frame-corner--br" aria-hidden="true" />
          </div>

          <div className="hero-specimen-data">
            <span><b>01</b> FRONT VIEW</span>
            <span><b>03</b> VIALS SHOWN</span>
            <span><b>VISUAL</b> PACKAGE</span>
          </div>
        </aside>
      </div>

      <div className="hero-sector" aria-hidden="true">
        <span>CONCEPT VISUAL / PRODUCT PRESENTATION</span>
        <span>SECTION 01 / BRAND INTERFACE</span>
      </div>
    </section>
  );
}
