import React from "react";
import "../styles/quality.css";
import { useI18n } from "../i18n";
import FacilityMark from "./FacilityMark";
import ScienceSignature from "./ScienceSignature";

export default function Quality() {
  const { t } = useI18n();

  return (
    <section className="quality" id="quality">
      <FacilityMark variant="quality" />
      <ScienceSignature variant="quality" />
      <div className="quality-inner">
        <div className="quality-left">
          <div className="section-index">03 / PRODUCT INFORMATION</div>
          <span className="quality-kicker">{t("quality.kicker")}</span>
          <h2 className="quality-title">{t("quality.title")}</h2>
          <p className="quality-subtitle">{t("quality.subtitle")}</p>

          <div className="quality-badges">
            <div className="quality-badge">
              <span className="quality-badge-value">ID</span>
              <span>
                <b>{t("quality.badge1.label")}</b>
                <small>{t("quality.badge1.sub")}</small>
              </span>
            </div>

            <div className="quality-badge">
              <span className="quality-badge-value">03</span>
              <span>
                <b>{t("quality.badge2.label")}</b>
                <small>{t("quality.badge2.sub")}</small>
              </span>
            </div>
          </div>
        </div>

        <div className="quality-console">
          <div className="quality-console-head">
            <span>INFORMATION FLOW / PREVIEW</span>
            <span className="quality-console-status"><i aria-hidden="true" /> VISUAL GUIDE</span>
          </div>

          <div className="quality-pipeline" aria-label="Product information flow">
            {t("quality.steps").map((step, index) => (
              <div className="quality-step" key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <b>{step}</b>
              </div>
            ))}
          </div>

          <div className="quality-cards">
            <article className="quality-card">
              <span className="quality-card-code">INFO / 01</span>
              <h3 className="quality-card-title">{t("quality.card1.title")}</h3>
              <p className="quality-card-text">{t("quality.card1.text")}</p>
            </article>

            <article className="quality-card">
              <span className="quality-card-code">INFO / 02</span>
              <h3 className="quality-card-title">{t("quality.card2.title")}</h3>
              <p className="quality-card-text">{t("quality.card2.text")}</p>
            </article>

            <article className="quality-card quality-card--wide">
              <span className="quality-card-code">INFO / 03 — CODE GUIDE</span>
              <h3 className="quality-card-title">{t("quality.card3.title")}</h3>
              <p className="quality-card-text">{t("quality.card3.text")}</p>
              <ul className="quality-list">
                {t("quality.card3.bullets").map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
          <p className="quality-visual-note">CONCEPT VISUAL / NOT A DOCUMENTARY PRODUCTION PHOTO</p>
        </div>
      </div>
    </section>
  );
}
