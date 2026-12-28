"use client";
import { useState } from "react";
import { products, getMessages, type Locale, type Brand } from "@/content";

export function ProductDirectory({
  locale,
  preview = false,
  brand = "cloudnausor",
}: {
  locale: Locale;
  preview?: boolean;
  brand?: Brand;
}) {
  void brand;
  const t = getMessages(locale);
  const [filter, setFilter] = useState("all");
  const filters = [
    ["all", t.filterAll],
    ["ai", t.filterAI],
    ["business", t.filterBusiness],
    ["marketplace", t.filterMarketplace],
  ];
  return (
    <div className="product-directory">
      {!preview && (
        <div className="product-filters" aria-label={t.portfolio}>
          {filters.map(([value, label]) => (
            <button
              key={value}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div className={preview ? "product-list preview" : "product-list"}>
        {products
          .filter((item) => filter === "all" || item.group === filter)
          .slice(0, preview ? 4 : undefined)
          .map((product, index) => (
            <article className="product-row" key={product.name}>
              <div
                className={`product-symbol symbol-${index % 4}`}
                aria-hidden="true"
              >
                {["✳", "≋", "◉", "⌘"][index % 4]}
              </div>
              <div className="product-name">
                <span className="eyebrow">{product.category}</span>
                <h3>{product.name}</h3>
                {product.status === "In development" && (
                  <span className="development">{t.development}</span>
                )}
              </div>
              <p>{product.description}</p>
              <div className="product-links">
                <a
                  className="text-link"
                  href={`/${locale}/contact?interest=products&product=${encodeURIComponent(product.name)}`}
                >
                  {t.productRequest}
                  <span className="sr-only">: {product.name}</span>
                </a>
              </div>
            </article>
          ))}
      </div>
    </div>
  );
}
