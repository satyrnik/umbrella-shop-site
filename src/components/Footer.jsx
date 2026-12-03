import React from "react";
import "../styles/footer.css";
import { useI18n } from "../i18n";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="footer" id="about">
      <div className="footer-statusbar">
        <span><i aria-hidden="true" /> UMBRELLA SITE ONLINE</span>
        <span>PRODUCT INFORMATION / CONTACT CHANNEL</span>
      </div>

      <div className="footer-inner">
        <div className="footer-brand">
          <img
            src="/umbrella-logo.png"
            alt="Umbrella Pharmaceuticals logo"
            className="footer-logo"
            width="58"
            height="58"
          />

          <div className="footer-brand-text">
            <div className="footer-title">
              <span className="footer-title-red">UMBRELLA</span>
              <span className="footer-pharma">PHARMACEUTICALS</span>
            </div>
            <p className="footer-slogan">{t("footer.slogan")}</p>
            <span className="footer-facility-id">BRAND ID / UA-01</span>
          </div>
        </div>

        <div className="footer-column footer-contacts">
          <h3><span>01</span>{t("footer.contacts.title")}</h3>
          <ul>
            <li><i aria-hidden="true" /><a href="mailto:info@umbrella-shop.com">info@umbrella-shop.com</a></li>
            <li><i aria-hidden="true" /><a href="https://t.me/umbrella_support">@umbrella_support</a></li>
            <li><i aria-hidden="true" /><a href="tel:+380000000000">+38 (000) 000-00-00</a></li>
          </ul>
        </div>

        <div className="footer-column footer-socials">
          <h3><span>02</span>{t("footer.social.title")}</h3>
          <ul>
            <li>
              <a href="#" aria-label="Instagram">
                <span className="icon"><img src="/icons/inst.svg" alt="" aria-hidden="true" /></span>
                Instagram
              </a>
            </li>
            <li>
              <a href="https://t.me/umbrella_support" aria-label="Telegram">
                <span className="icon"><img src="/icons/tg.svg" alt="" aria-hidden="true" /></span>
                Telegram
              </a>
            </li>
            <li>
              <a href="#" aria-label="YouTube">
                <span className="icon"><img src="/icons/yt.svg" alt="" aria-hidden="true" /></span>
                YouTube
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>{t("footer.bottom")}</p>
        <span>SITE REVISION / 2026</span>
      </div>
    </footer>
  );
}
