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
            <span className="hero-note-code">RUO</span>
            {t("hero.note")}
          </p>
        </div>

        <aside className="hero-specimen" aria-label="Umbrella product specimen">
          <div className="hero-specimen-head">
            <span>DNA SERIES / U-01</span>
            <span className="hero-specimen-status">CONTROLLED</span>
          </div>

          <div className="hero-specimen-visual">
            <div className="hero-specimen-aura" aria-hidden="true" />
            <img
              src="/img/products/umbrella-set-1.jpg"
              alt="Umbrella Core Stack"
              width="1228"
              height="1280"
              decoding="async"
            />
            <span className="frame-corner frame-corner--tl" aria-hidden="true" />
            <span className="frame-corner frame-corner--tr" aria-hidden="true" />
            <span className="frame-corner frame-corner--bl" aria-hidden="true" />
            <span className="frame-corner frame-corner--br" aria-hidden="true" />
          </div>

          <div className="hero-specimen-data">
            <span><b>01</b> CORE STACK</span>
            <span><b>99%+</b> QC TARGET</span>
            <span><b>LIVE</b> BATCH SYSTEM</span>
          </div>
        </aside>
      </div>

      <div className="hero-sector" aria-hidden="true">
        <span>UMBRELLA RESEARCH FACILITY</span>
        <span>SECTOR 01 / ACCESS GRANTED</span>
      </div>
    </section>
  );
}
