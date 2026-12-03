import React, { useState } from "react";
import "../styles/verify.css";
import { useI18n } from "../i18n";
import {
  CODE_PATTERN,
  SAMPLE_CODE,
  normalizeProductCode,
  verifyProductCode,
} from "../services/verification";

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

  const handleSubmit = async (event) => {
    event.preventDefault();
    const normalized = normalizeProductCode(code);

    if (!normalized) {
      setStatus("empty");
      setMessage(t("verify.empty"));
      return;
    }

    if (normalized === SAMPLE_CODE) {
      setStatus("sample");
      setMessage(t("verify.sample"));
      return;
    }

    if (!CODE_PATTERN.test(normalized)) {
      setStatus("invalid");
      setMessage(t("verify.invalid"));
      return;
    }

    setStatus("loading");
    setMessage("");

    const result = await verifyProductCode(normalized, {
      endpoint: import.meta.env.VITE_VERIFICATION_API_URL?.trim(),
    });

    setStatus(result.status);
    setMessage(t(`verify.${result.status}`));
  };

  const isError = ["empty", "invalid", "unknown", "error"].includes(status);
  const isInfo = ["sample", "unavailable"].includes(status);

  return (
    <section id="verify" className="verify section-anim">
      <div className="verify-inner">
        <div className="verify-scanner" aria-hidden="true">
          <div className="verify-scanner-head">
            <span>CODE LOCATION GUIDE</span>
            <span>BOX / LABEL</span>
          </div>
          <div className="verify-scanner-chamber verify-scanner-chamber--guide">
            <img
              className="verify-code-guide-image"
              src="/img/products/preview-product-3.webp"
              alt=""
              width="1254"
              height="1254"
            />
            <span className="verify-code-locator">
              <span>CODE / SCRATCH AREA</span>
            </span>
            <div className="verify-scanner-beam" />
            <span className="frame-corner frame-corner--tl" />
            <span className="frame-corner frame-corner--tr" />
            <span className="frame-corner frame-corner--bl" />
            <span className="frame-corner frame-corner--br" />
          </div>
          <div className="verify-scanner-data">
            <span><i /> CODE LOCATION</span>
            <span>SCRATCH PANEL</span>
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
                  : isError
                    ? " verify-input-shell--bad"
                    : isInfo
                      ? " verify-input-shell--info"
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
                aria-invalid={isError}
                aria-busy={status === "loading"}
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck="false"
                maxLength="32"
              />
              <span className="verify-input-cursor" aria-hidden="true" />
            </div>

            <button type="submit" className="verify-button" disabled={status === "loading"}>
              <span>{status === "loading" ? t("verify.checking") : t("verify.button")}</span>
              <span aria-hidden="true">↗</span>
            </button>
          </form>

          {message && (
            <div
              id="verify-result"
              role={isError ? "alert" : "status"}
              aria-live="polite"
              className={`verify-result ${
                status === "ok"
                  ? "verify-result-ok"
                  : isError
                    ? "verify-result-bad"
                    : isInfo
                      ? "verify-result-info"
                      : ""
              }`}
            >
              <span className="verify-result-icon" aria-hidden="true">
                {status === "ok" ? "✓" : isInfo ? "i" : "!"}
              </span>
              <div className="verify-result-copy">
                <strong>
                  {status === "ok"
                    ? t("verify.resultOkTitle")
                    : status === "sample"
                      ? t("verify.resultSampleTitle")
                      : status === "unavailable"
                        ? t("verify.resultInfoTitle")
                        : status === "error"
                          ? t("verify.resultServerTitle")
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
