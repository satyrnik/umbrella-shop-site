import React, { useState } from "react";
import "../styles/verify.css";
import { VALID_CODES } from "../data/codes";
import { useI18n } from "../i18n";

export default function Verify() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const { t } = useI18n();

  const handleCodeChange = (event) => {
    setCode(event.target.value);
    setStatus("idle");
    setMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const normalized = code.trim().toUpperCase();

    if (!normalized) {
      setStatus("idle");
      setMessage("");
      return;
    }

    if (VALID_CODES.includes(normalized)) {
      setStatus("ok");
      setMessage(t("verify.ok"));
    } else {
      setStatus("bad");
      setMessage(t("verify.bad"));
    }
  };

  return (
    <section id="verify" className="verify section-anim">
      <div className="verify-inner">
        <div className="verify-scanner" aria-hidden="true">
          <div className="verify-scanner-head">
            <span>BATCH SCANNER</span>
            <span>OPTICAL / ID</span>
          </div>
          <div className="verify-scanner-chamber">
            <img src="/umbrella-logo.png" alt="" width="180" height="180" />
            <div className="verify-scanner-beam" />
            <span className="frame-corner frame-corner--tl" />
            <span className="frame-corner frame-corner--tr" />
            <span className="frame-corner frame-corner--bl" />
            <span className="frame-corner frame-corner--br" />
          </div>
          <div className="verify-scanner-data">
            <span><i /> LOCAL CODE INDEX</span>
            <span>READ-ONLY CHECK</span>
          </div>
        </div>

        <div className="verify-terminal">
          <div className="section-index">05 / PRODUCT CODE CHECK</div>
          <span className="verify-kicker">CONTROLLED CODE DIRECTORY</span>
          <h2 className="verify-title">{t("verify.title")}</h2>
          <p className="verify-subtitle">{t("verify.subtitle")}</p>

          <form className="verify-form" onSubmit={handleSubmit}>
            <label className="verify-label" htmlFor="product-authenticity-code">
              PRODUCT IDENTIFICATION CODE
            </label>
            <div
              className={`verify-input-shell${
                status === "ok"
                  ? " verify-input-shell--ok"
                  : status === "bad"
                    ? " verify-input-shell--bad"
                    : ""
              }`}
            >
              <span className="verify-input-prefix" aria-hidden="true">ID</span>
              <input
                id="product-authenticity-code"
                name="productCode"
                type="text"
                className="verify-input"
                placeholder={t("verify.placeholder")}
                value={code}
                onChange={handleCodeChange}
                aria-describedby="verify-hint"
                aria-invalid={status === "bad"}
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck="false"
                maxLength="32"
              />
              <span className="verify-input-cursor" aria-hidden="true" />
            </div>

            <button type="submit" className="verify-button">
              <span>{t("verify.button")}</span>
              <span aria-hidden="true">↗</span>
            </button>
          </form>

          {message && (
            <div
              id="verify-result"
              role={status === "bad" ? "alert" : "status"}
              aria-live="polite"
              className={`verify-result ${
                status === "ok"
                  ? "verify-result-ok"
                  : status === "bad"
                    ? "verify-result-bad"
                    : ""
              }`}
            >
              <span className="verify-result-icon" aria-hidden="true">
                {status === "ok" ? "✓" : "!"}
              </span>
              <div className="verify-result-copy">
                <strong>
                  {status === "ok"
                    ? t("verify.resultOkTitle")
                    : t("verify.resultBadTitle")}
                </strong>
                <p>{message}</p>
              </div>
            </div>
          )}

          <p id="verify-hint" className="verify-hint">{t("verify.hint")}</p>
        </div>
      </div>
    </section>
  );
}
