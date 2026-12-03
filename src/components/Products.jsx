import React from "react";
import "../styles/products.css";
import { useI18n } from "../i18n";

const PRODUCT_PROTOCOLS = ["U-01", "U-02", "U-03"];

export default function Products() {
  const { t } = useI18n();

  const productBlocks = [
    {
      id: "set1",
      label: t("products.sets.set1.label"),
      name: t("products.sets.set1.name"),
      subtitle: t("products.sets.set1.subtitle"),
      image: "/img/products/preview-product-2.webp",
      imageWidth: 1254,
      imageHeight: 1254,
      description: t("products.sets.set1.description"),
      bullets: t("products.sets.set1.bullets"),
    },
    {
      id: "set2",
      label: t("products.sets.set2.label"),
      name: t("products.sets.set2.name"),
      subtitle: t("products.sets.set2.subtitle"),
      image: "/img/products/preview-product-3.webp",
      imageWidth: 1254,
      imageHeight: 1254,
      description: t("products.sets.set2.description"),
      bullets: t("products.sets.set2.bullets"),
    },
    {
      id: "set3",
      label: t("products.sets.set3.label"),
      name: t("products.sets.set3.name"),
      subtitle: t("products.sets.set3.subtitle"),
      image: "/img/products/preview-hero.webp",
      imageWidth: 1254,
      imageHeight: 1254,
      description: t("products.sets.set3.description"),
      bullets: t("products.sets.set3.bullets"),
    },
  ];

  return (
    <section id="products" className="products section-anim">
      <div className="products-sector-rail" aria-hidden="true">
        <span>SECTOR 02</span>
        <span>PACKAGING DETAILS</span>
      </div>

      <div className="products-inner">
        <div className="products-head">
          <div className="products-head-index">02 / PRODUCT DOSSIERS</div>
          <span className="products-tag">{t("products.tag")}</span>
          <h2 className="products-title">{t("products.title")}</h2>
          <p className="products-text">{t("products.text")}</p>
        </div>

        <div className="products-list">
          {productBlocks.map((block, index) => {
            const protocol = PRODUCT_PROTOCOLS[index];
            const meta = t(`products.sets.${block.id}.meta`);

            return (
              <article
                key={block.id}
                className={`products-row${index % 2 === 1 ? " products-row--reverse" : ""}`}
              >
                <div className="products-photo-col">
                  <div className="products-photo-card">
                    <div className="products-photo-head">
                      <span>{protocol}</span>
                      <span className="products-photo-badge">{block.label}</span>
                    </div>
                    <img
                      src={block.image}
                      alt={block.name}
                      className="products-photo"
                      width={block.imageWidth}
                      height={block.imageHeight}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="frame-corner frame-corner--tl" aria-hidden="true" />
                    <span className="frame-corner frame-corner--tr" aria-hidden="true" />
                    <span className="frame-corner frame-corner--bl" aria-hidden="true" />
                    <span className="frame-corner frame-corner--br" aria-hidden="true" />
                  </div>
                </div>

                <div className="products-text-col">
                  <div className="product-dossier-head">
                    <span>VIEW {protocol}</span>
                    <span className="product-status"><i aria-hidden="true" />{meta.status}</span>
                  </div>

                  <h3 className="product-name">{block.name}</h3>
                  <p className="product-subtitle">{block.subtitle}</p>

                  <div className="product-meta-grid" aria-label="Product dossier metadata">
                    <span><small>{t("products.meta.view")}</small>{meta.view}</span>
                    <span><small>{t("products.meta.focus")}</small>{meta.focus}</span>
                  </div>

                  <p className="product-description">{block.description}</p>

                  <ul className="product-bullets">
                    {block.bullets?.map((item, i) => (
                      <li key={i}><span>{String(i + 1).padStart(2, "0")}</span>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
