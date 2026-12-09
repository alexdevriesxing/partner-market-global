"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { getNittouRelayLocaleContent } from "@/lib/nittou-relay-i18n";

interface FeaturedNittouRelayHeroProps {
  locale: string;
}

const trackEvent = (eventName: string, params: Record<string, string>) => {
  if (typeof window !== "undefined") {
    const w = window as unknown as {
      gtag?: (...args: unknown[]) => void;
      dataLayer?: Record<string, unknown>[];
    };
    if (typeof w.gtag === "function") {
      w.gtag("event", eventName, params);
    } else if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({ event: eventName, ...params });
    }
  }
};

export function FeaturedNittouRelayHero({ locale }: FeaturedNittouRelayHeroProps) {
  const t = getNittouRelayLocaleContent(locale);
  const oppUrl = `/${locale}/opportunities/japanese-drink-powders-nittou-relay-distribution-oem`;
  const inquireUrl = `${oppUrl}#inquire`;
  const portfolioUrl = `${oppUrl}#portfolio`;
  const privateLabelUrl = `${oppUrl}#private-label`;

  const highlights = [
    {
      title: "JAPANESE HERITAGE",
      detail: "Hiroshima, Japan — founded in 1937.",
      accent: "#6b4423"
    },
    {
      title: "DISTINCTIVE BEVERAGE PORTFOLIO",
      detail: "Hojicha · Sakura · Matcha · Amazake · Yuzu · Ginger",
      accent: "#4a6741"
    },
    {
      title: "FLEXIBLE COMMERCIAL MODELS",
      detail: "Retail distribution · Foodservice · OEM · Private Label",
      accent: "#c73e2c"
    },
    {
      title: "GLOBAL EXPANSION",
      detail: "Europe · North America · Middle East · Asia",
      accent: "#b57c1e"
    }
  ];

  const flavorChips = [
    { label: "Hojicha Latte (OEM)", bg: "#f3ebe1", color: "#5c3a1e", border: "#d8c3ab" },
    { label: "Sakura Latte (OEM)", bg: "#fdf0f2", color: "#9d4456", border: "#eec8d0" },
    { label: "Matcha Kuzuyu", bg: "#eef4ec", color: "#36522e", border: "#c3d8bd" },
    { label: "Yuzu Lemon", bg: "#fdf7e3", color: "#8c6111", border: "#ecd99b" },
    { label: "Amazake", bg: "#f8f4ec", color: "#5c4d3c", border: "#dfd4c3" },
    { label: "Kombu-cha (Kelp Tea)", bg: "#edf2ee", color: "#2d4c3e", border: "#bfd1c5" },
    { label: "Dessert Lattes", bg: "#f9eff0", color: "#7f3542", border: "#e6c3c8" }
  ];

  return (
    <section
      className="featured-hero-nittou"
      dir={locale === "ar" ? "rtl" : undefined}
      aria-label="Lead Featured Opportunity: Nittou Relay Japanese Drink Powders"
    >
      <div className="nittou-hero-inner">
        <motion.div
          className="nittou-hero-content"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="nittou-top-badge-row">
            <span className="nittou-eyebrow">
              {t.heroEyebrow}
            </span>
            <span className="nittou-badge-vermilion">{t.heroBadge}</span>
            <span className="nittou-badge-origin">NITTOU RELAY · HIROSHIMA EST. 1937</span>
          </div>

          <h1 className="nittou-title">
            {t.heroHeadline}
          </h1>

          <p className="nittou-subheading">
            {t.heroSubheadline}
          </p>

          <div className="nittou-intro-copy">
            <p>{t.heroIntro1}</p>
            <p>{t.heroIntro2}</p>
            <p>{t.heroIntro3}</p>
          </div>

          <div className="nittou-highlights-grid">
            {highlights.map((item) => (
              <div key={item.title} className="nittou-highlight-card">
                <span className="nittou-highlight-title" style={{ color: item.accent }}>
                  {item.title}
                </span>
                <span className="nittou-highlight-detail">{item.detail}</span>
              </div>
            ))}
          </div>

          <div className="nittou-chips-wrap">
            {flavorChips.map((chip) => (
              <span
                key={chip.label}
                className="nittou-chip"
                style={{
                  backgroundColor: chip.bg,
                  color: chip.color,
                  borderColor: chip.border
                }}
              >
                {chip.label}
              </span>
            ))}
          </div>

          <div className="nittou-actions">
            <Link
              href={oppUrl}
              className="btn-nittou-primary"
              onClick={() =>
                trackEvent("featured_opportunity_click", {
                  opportunity_id: "nittou-relay-japanese-drink-powders",
                  cta_location: "homepage_hero_primary"
                })
              }
            >
              {t.ctaExplore}
            </Link>
            <Link
              href={inquireUrl}
              className="btn-nittou-secondary"
              onClick={() =>
                trackEvent("commercial_inquiry_start", {
                  opportunity_id: "nittou-relay-japanese-drink-powders",
                  cta_location: "homepage_hero_secondary"
                })
              }
            >
              {t.ctaInquire}
            </Link>
          </div>

          <div className="nittou-tertiary-links">
            <Link href={portfolioUrl} className="nittou-text-link">
              View 4-Group Beverage Portfolio →
            </Link>
            <Link href={privateLabelUrl} className="nittou-text-link">
              Private Label &amp; OEM Requirements →
            </Link>
          </div>

          <p className="nittou-introducer-note">
            {t.introducerNote}
          </p>
        </motion.div>

        <motion.div
          className="nittou-hero-media"
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href={oppUrl}
            className="nittou-image-card"
            aria-label="Explore Nittou Relay Japanese Drink Powders commercial opportunity"
            onClick={() =>
              trackEvent("featured_opportunity_click", {
                opportunity_id: "nittou-relay-japanese-drink-powders",
                cta_location: "homepage_hero_image"
              })
            }
          >
            <picture>
              <source
                srcSet="/images/opportunities/nittou-relay/nittou-relay-japanese-cafe-beverages-hero-768.webp 768w, /images/opportunities/nittou-relay/nittou-relay-japanese-cafe-beverages-hero-1200.webp 1200w, /images/opportunities/nittou-relay/nittou-relay-japanese-cafe-beverages-hero.webp 1920w"
                sizes="(max-width: 900px) 100vw, 46vw"
                type="image/webp"
              />
              <img
                src="/images/opportunities/nittou-relay/nittou-relay-japanese-cafe-beverages-hero.webp"
                alt="Nittou Relay Japanese café beverage portfolio including hojicha latte, sakura latte, matcha, yuzu citrus drink and traditional amazake"
                width={1920}
                height={1080}
                fetchPriority="high"
                decoding="async"
                className="nittou-hero-img"
              />
            </picture>
            <div className="nittou-image-caption">
              <span>Illustrative Japanese café beverage presentation</span>
              <strong>Nittou Food Industry Co., Ltd. · Hiroshima</strong>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
