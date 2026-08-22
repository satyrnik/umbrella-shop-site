import React from "react";
import "../styles/certificates.css";
import { useI18n } from "../i18n";
import FacilityMark from "./FacilityMark";

function CertificateDocument({ compound, lot, ribbon, lines }) {
  return (
    <article className="cert-card">
      <img className="cert-paper-logo" src="/umbrella-logo.png" alt="" aria-hidden="true" />
      <div className="cert-card-topline">
        <span>UMBRELLA ANALYTICAL</span>
        <span>SAMPLE RECORD</span>
      </div>

      <div className="cert-card-ribbon">{ribbon}</div>

      <div className="cert-card-header">
        <div>
          <small>COMPOUND</small>
          <span className="cert-card-label">{compound}</span>
        </div>
        <div>
          <small>BATCH RECORD</small>
          <span className="cert-card-id">{lot}</span>
        </div>
      </div>

      <div className="cert-chart" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="cert-card-body">
        {lines.map((line) => <p key={line}>{line}</p>)}
      </div>

      <div className="cert-card-footer">
        <span className="cert-seal" aria-hidden="true">QC</span>
        <span className="cert-card-link">REPORT FORMAT / PREVIEW</span>
      </div>
    </article>
  );
}

export default function Certificates() {
  const { t } = useI18n();

  return (
    <section className="certificates" id="certificates">
      <FacilityMark variant="archive" />
      <div className="certificates-inner">
        <div className="certificates-left">
          <div className="section-index">04 / DOCUMENT ARCHIVE</div>
          <span className="certificates-kicker">{t("certificates.kicker")}</span>
          <h2 className="certificates-title">{t("certificates.title")}</h2>
          <p className="certificates-subtitle">{t("certificates.subtitle")}</p>

          <ul className="certificates-list">
            {[0, 1, 2, 3].map((index) => (
              <li key={index}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {t(`certificates.list.${index}`)}
              </li>
            ))}
          </ul>

          <div className="certificates-access">
            <span className="certificates-access-light" aria-hidden="true" />
            DOCUMENT FORMAT / PREVIEW
          </div>
        </div>

        <div className="certificates-right">
          <div className="certificates-stack-label">
            <span>DOCUMENT PREVIEW</span>
            <span>2 RECORDS / SAMPLE</span>
          </div>

          <div className="certificates-documents">
            <CertificateDocument
              compound="BPC-157"
              lot="BPC-24-017"
              ribbon={t("certificates.card1.ribbon")}
              lines={[
                t("certificates.card1.p1"),
                t("certificates.card1.p2"),
                t("certificates.card1.p3"),
              ]}
            />

            <CertificateDocument
              compound="Semaglutide"
              lot="SEM-25-004"
              ribbon={t("certificates.card2.ribbon")}
              lines={[
                t("certificates.card2.p1"),
                t("certificates.card2.p2"),
                t("certificates.card2.p3"),
              ]}
            />
          </div>

          <article className="cert-card cert-card--wide">
            <div className="cert-holo-strip" aria-hidden="true" />
            <span className="cert-card-code">GMP / DOCUMENT CONTROL</span>
            <h3 className="cert-card-title">{t("certificates.card3.title")}</h3>
            <p className="cert-card-text">{t("certificates.card3.text")}</p>
            <div className="cert-badges-row">
              {[0, 1, 2].map((index) => (
                <span className="cert-badge" key={index}>
                  {t(`certificates.card3.badges.${index}`)}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
