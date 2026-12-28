"use client";
import { useState } from "react";
import Link from "next/link";
import {
  products,
  productLinks,
  getMessages,
  type Locale,
  type Brand,
} from "@/content";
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
  const t = getMessages(locale),
    [filter, setFilter] = useState("all");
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
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div className="cn-directory-grid">
        {products
          .filter((item) => filter === "all" || item.group === filter)
          .slice(0, preview ? 4 : undefined)
          .map((product) => (
            <article className="cn-directory-row" key={product.name}>
              <div>
                <h3>{product.name}</h3>
                <p className="cn-product-kind">{product.category}</p>
              </div>
              <div>
                <p>{product.description}</p>
                {product.status === "In development" && (
                  <span className="state state-open">{t.development}</span>
                )}
              </div>
              <div className="product-links">
                {productLinks[product.name] && (
                  <a
                    className="text-link"
                    href={productLinks[product.name]}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit product website
                    <span className="sr-only">
                      : {product.name} (opens in a new tab)
                    </span>
                  </a>
                )}
                <Link
                  className="text-link"
                  href={`/${locale}/contact?interest=products&product=${encodeURIComponent(product.name)}`}
                >
                  {t.productRequest}
                  <span className="sr-only">: {product.name}</span>
                </Link>
              </div>
            </article>
          ))}
      </div>
    </div>
  );
}
