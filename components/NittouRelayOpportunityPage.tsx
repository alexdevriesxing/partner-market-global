"use client";

import { useState } from "react";
import Link from "next/link";
import { getNittouRelayLocaleContent, NITTOU_FAQS } from "@/lib/nittou-relay-i18n";

interface NittouRelayOpportunityPageProps {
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

type ProductCard = {
  id: string;
  name: string;
  group: "A" | "B" | "C" | "D";
  badge: string;
  image: string;
  imageAlt: string;
  packshot?: string;
  packshotAlt?: string;
  description: string;
  positioning: string;
  supplyFormat: string;
  notice?: string;
};

const PRODUCTS: ProductCard[] = [
  // GROUP A — JAPANESE CAFÉ BEVERAGES
  {
    id: "hojicha-latte",
    name: "Hojicha Latte",
    group: "A",
    badge: "Private Label / OEM Only",
    image: "/images/opportunities/nittou-relay/hojicha-latte-japanese-roasted-tea.webp",
    imageAlt: "Illustrative roasted Japanese Hojicha green tea latte in a ceramic cup",
    description:
      "A Japanese café-style beverage inspired by roasted green tea, known for its distinctive toasted and mellow flavor profile. Potential applications include hot and iced café beverages, dessert menus, private-label drink powders and Japanese-inspired seasonal promotions.",
    positioning: "Café chains, beverage brands, Japanese restaurants and private-label developers.",
    supplyFormat: "Private-label / OEM opportunity; commercial requirements to be confirmed.",
    notice:
      "No manufacturer-branded (NB) product is currently available. Quotations depend on target price and quantity; minimum production lots apply and the buyer must purchase the entire agreed production lot."
  },
  {
    id: "sakura-latte",
    name: "Sakura Latte",
    group: "A",
    badge: "Private Label / OEM Only",
    image: "/images/opportunities/nittou-relay/sakura-latte-japanese-cafe.webp",
    imageAlt: "Illustrative pale pink Japanese Sakura-inspired café latte",
    description:
      "Inspired by Japan's celebrated cherry blossom season, Sakura Latte offers a distinctive concept for Japanese-themed beverage ranges and seasonal café promotions. Suited to spring menus, premium gift concepts, specialty retail and Japanese cultural events.",
    positioning: "Café chains, premium supermarkets, hotels and seasonal private-label collections.",
    supplyFormat: "Private-label / OEM opportunity; commercial requirements to be confirmed.",
    notice:
      "No manufacturer-branded (NB) product is currently available. Quotations depend on target price and quantity; minimum production lots apply and the buyer must purchase the entire agreed production lot. Ingredient composition must be confirmed in the product specification."
  },
  {
    id: "ginger-latte",
    name: "Ginger Latte",
    group: "A",
    badge: "Private Label / OEM Only",
    image: "/images/opportunities/nittou-relay/japanese-ginger-drink.webp",
    imageAlt: "Illustrative warm Japanese ginger latte beverage in ceramic ware",
    description:
      "A Japanese-inspired ginger beverage concept suitable for café menus, seasonal collections and innovative beverage assortments. Provides potential applications in hot beverage programs and other formats subject to formulation and preparation specifications.",
    positioning: "Cafés, specialty beverage brands, foodservice and private-label ranges.",
    supplyFormat: "Private-label / OEM opportunity; commercial requirements to be confirmed.",
    notice:
      "No manufacturer-branded (NB) product is currently available. Quotations depend on target price and quantity; minimum production lots apply and the buyer must purchase the entire agreed production lot."
  },

  // GROUP B — TRADITIONAL JAPANESE DRINKS
  {
    id: "amazake",
    name: "Amazake",
    group: "B",
    badge: "Traditional Powdered Beverage",
    image: "/images/opportunities/nittou-relay/amazake-traditional-japanese-beverage.webp",
    imageAlt: "Illustrative traditional Japanese Amazake beverage in an ivory ceramic cup",
    packshot: "/images/opportunities/nittou-relay/packshots/amazake-packshot.webp",
    packshotAlt: "Official Nittou Relay Amazake retail packshot from supplier presentation",
    description:
      "A traditional Japanese beverage offered in a convenient powdered format. Dissolves in hot or cool water and can also be mixed with milk or used in dessert preparation. Fruit-flavored Amazake concepts may also be discussed with the manufacturer.",
    positioning: "Asian supermarkets, specialty retailers, Japanese cafés, dessert concepts and distributors.",
    supplyFormat: "Powdered retail / commercial format; export terms on request.",
    notice: "Alcohol content, ingredients, sugar content and local product classification must be confirmed before commercial launch."
  },
  {
    id: "matcha-kuzuyu",
    name: "Matcha Kuzuyu",
    group: "B",
    badge: "Uji Matcha Heritage",
    image: "/images/opportunities/nittou-relay/matcha-kuzuyu-traditional-japanese-drink.webp",
    imageAlt: "Illustrative traditional Japanese Matcha Kuzuyu in handcrafted ceramic ware",
    packshot: "/images/opportunities/nittou-relay/packshots/matcha-kuzuyu-packshot.webp",
    packshotAlt: "Official Nittou Relay Matcha Kuzuyu retail packshot from supplier presentation",
    description:
      "A traditional Japanese kuzuyu beverage made with Uji matcha sourced from a long-established tea merchant. The manufacturer's refining and blending expertise is intended to preserve the distinctive character of the tea. Kuzuyu offers a thickened traditional texture distinct from a conventional instant matcha latte.",
    positioning: "Japanese food wholesalers, tea specialists, premium supermarkets and specialty cafés.",
    supplyFormat: "Traditional kuzuyu powdered format; SKU specifications on inquiry."
  },
  {
    id: "kokuto-ginger-drink",
    name: "Kokuto Ginger Drink",
    group: "B",
    badge: "Kochi Ginger & Kokuto",
    image: "/images/opportunities/nittou-relay/japanese-ginger-drink.webp",
    imageAlt: "Illustrative warming Japanese ginger and kokuto cane sugar beverage",
    packshot: "/images/opportunities/nittou-relay/packshots/kokuto-ginger-packshot.webp",
    packshotAlt: "Official Nittou Relay Kokuto Ginger Drink packshot from supplier presentation",
    description:
      "A traditional Japanese beverage made with ground ginger from Kochi Prefecture and kokuto (unrefined cane sugar). Its rich, warming flavor offers potential applications within seasonal beverage programs, traditional Japanese food assortments and specialty retail.",
    positioning: "Asian supermarkets, specialty food distributors and seasonal beverage collections.",
    supplyFormat: "Powdered drink format; export quotation on request."
  },
  {
    id: "18-grain-kuzuyu",
    name: "18-Grain Kuzuyu",
    group: "B",
    badge: "Yoshino Hon-Kuzu",
    image: "/images/opportunities/nittou-relay/traditional-japanese-kuzuyu-kombucha-kelp-tea.webp",
    imageAlt: "Illustrative traditional Japanese kuzuyu and grain beverage composition",
    packshot: "/images/opportunities/nittou-relay/packshots/18-grain-kuzuyu-packshot.webp",
    packshotAlt: "Official Nittou Relay 18-Grain Kuzuyu packshot from supplier presentation",
    description:
      "A traditional Japanese beverage combining 18 Japanese-grown grains with Yoshino hon-kuzu (kudzu starch). The formulation includes germinated non-glutinous brown rice grains, contributing a distinctive texture.",
    positioning: "Specialty Japanese food retailers, premium grocery assortments and traditional beverage collections.",
    supplyFormat: "Powdered kuzuyu format; regulatory & labeling review per market."
  },
  {
    id: "kombu-cha",
    name: "Kombu-cha — Japanese Kelp Tea",
    group: "B",
    badge: "Original Heritage Category",
    image: "/images/opportunities/nittou-relay/traditional-japanese-kuzuyu-kombucha-kelp-tea.webp",
    imageAlt: "Authentic Nittou Relay Kombu-cha kelp tea tins and traditional Japanese tea products",
    description:
      "Nittou Relay's original product category reflects the company's long history as a specialist in Japanese kelp tea, emphasizing kelp sourced from the Rishiri and Rebun islands of Hokkaido. Can be explored both as a traditional savory Japanese beverage and as a versatile culinary seasoning.",
    positioning: "Japanese food wholesalers, premium food retailers, restaurants and food manufacturers.",
    supplyFormat: "Powdered beverage & culinary seasoning; commercial specs on request.",
    notice: "Note: Japanese kombu-cha is savory kelp tea and is NOT the same product as fermented kombucha."
  },

  // GROUP C — FRUIT & JAPANESE DESSERT BEVERAGES
  {
    id: "yuzu-lemon",
    name: "Yuzu Lemon",
    group: "C",
    badge: "Kochi Yuzu & Setouchi Lemon",
    image: "/images/opportunities/nittou-relay/japanese-yuzu-lemon-citrus-beverage.webp",
    imageAlt: "Illustrative refreshing Japanese Yuzu and Lemon iced citrus beverage",
    packshot: "/images/opportunities/nittou-relay/packshots/yuzu-lemon-packshot.webp",
    packshotAlt: "Official Nittou Relay Yuzu Lemon packshot from supplier presentation",
    description:
      "A distinctive Japanese citrus drink combining Yuzu from Kochi Prefecture, lemons from the Setouchi region and a small amount of Japanese seaweed salt. Can be enjoyed hot or iced according to the manufacturer's presentation.",
    positioning: "Supermarkets, specialty beverage distributors, cafés, restaurants and hotels.",
    supplyFormat: "Powdered citrus beverage; export & regulatory specs confirmed per SKU."
  },
  {
    id: "drinkable-dorayaki",
    name: "Drinkable Dorayaki Made with Milk",
    group: "C",
    badge: "Japanese Dessert Beverage",
    image: "/images/opportunities/nittou-relay/japanese-dessert-lattes-dorayaki-momiji.webp",
    imageAlt: "Illustrative Japanese dessert beverages alongside traditional dorayaki",
    packshot: "/images/opportunities/nittou-relay/packshots/drinkable-dorayaki-packshot.webp",
    packshotAlt: "Official Nittou Relay Drinkable Dorayaki packshot from supplier presentation",
    description:
      "Inspired by the traditional Japanese red-bean pancake confection, this distinctive powdered dessert beverage combines dried sweet bean paste and roasted azuki powder. Prepared with milk, it is intended to recreate the comforting sweetness and roasted aromas associated with Japanese dorayaki.",
    positioning: "Japanese dessert cafés, specialty retailers, novelty beverage brands and themed foodservice concepts.",
    supplyFormat: "Milk-prepared powdered dessert drink; MOQ & specs on inquiry."
  },
  {
    id: "momiji-manju-latte",
    name: "Momiji Manju Latte",
    group: "C",
    badge: "Hiroshima Heritage Concept",
    image: "/images/opportunities/nittou-relay/japanese-dessert-lattes-dorayaki-momiji.webp",
    imageAlt: "Illustrative Japanese dessert latte inspired by Hiroshima Momiji Manju",
    packshot: "/images/opportunities/nittou-relay/packshots/momiji-manju-latte-packshot.webp",
    packshotAlt: "Official Nittou Relay Momiji Manju Latte packshot from supplier presentation",
    description:
      "Inspired by Hiroshima's traditional Momiji Manju confectionery, this beverage offers a Japanese dessert-inspired flavor concept with gentle sponge-cake-like sweetness. Can be enjoyed hot or iced, with milk providing a richer beverage experience.",
    positioning: "Premium Japanese food retailers, cafés, hotel operators, Japanese gift collections and dessert concepts.",
    supplyFormat: "Individually portioned powdered latte; export terms on inquiry."
  },

  // GROUP D — COMPLEMENTARY JAPANESE TEA PRODUCTS
  {
    id: "rooibos-tea",
    name: "Rooibos Tea for Water Bottles",
    group: "D",
    badge: "Cold-Water Tea Bag",
    image: "/images/opportunities/nittou-relay/japanese-cold-brew-barley-rooibos-tea.webp",
    imageAlt: "Illustrative cold-brew tea preparation in clear water bottles",
    packshot: "/images/opportunities/nittou-relay/packshots/rooibos-tea-packshot.webp",
    packshotAlt: "Official Nittou Relay Rooibos Tea for Water Bottles packshot",
    description:
      "A convenient tea-bag format combining rooibos and green tea, designed for preparation directly in a water bottle using cold water and refrigeration.",
    positioning: "Importers, supermarkets, convenience retail and Japanese beverage assortments.",
    supplyFormat: "Complementary tea-bag format (distinct from powdered drink range)."
  },
  {
    id: "barley-tea",
    name: "Barley Tea for Water Bottles",
    group: "D",
    badge: "Cold-Water Tea Bag",
    image: "/images/opportunities/nittou-relay/japanese-cold-brew-barley-rooibos-tea.webp",
    imageAlt: "Illustrative Japanese cold-brew barley tea in clear bottles",
    packshot: "/images/opportunities/nittou-relay/packshots/barley-tea-packshot.webp",
    packshotAlt: "Official Nittou Relay Barley Tea for Water Bottles packshot",
    description:
      "A convenient Japanese barley tea format designed for cold-water preparation directly in a bottle.",
    positioning: "Importers, Asian grocers, summer beverage promotions and outdoor retail.",
    supplyFormat: "Complementary tea-bag format (distinct from powdered drink range)."
  }
];

export function NittouRelayOpportunityPage({ locale }: NittouRelayOpportunityPageProps) {
  const t = getNittouRelayLocaleContent(locale);
  const [selectedRegion, setSelectedRegion] = useState<"North America" | "Europe" | "Middle East" | "Asia">("Europe");

  const regions: Record<
    "North America" | "Europe" | "Middle East" | "Asia",
    { markets: string[]; focus: string; note?: string }
  > = {
    "North America": {
      markets: ["United States", "Canada"],
      focus: "Asian grocery chains, Japanese food distributors, café chains, premium supermarkets and beverage manufacturers."
    },
    Europe: {
      markets: [
        "Netherlands",
        "Germany",
        "United Kingdom",
        "France",
        "Belgium",
        "Spain",
        "Italy",
        "Switzerland",
        "Sweden",
        "Denmark",
        "Norway",
        "Poland",
        "Austria"
      ],
      focus: "Japanese food wholesalers, specialty retailers, international FMCG distributors, hospitality and private-label sourcing organizations."
    },
    "Middle East": {
      markets: ["United Arab Emirates", "Saudi Arabia", "Qatar", "Kuwait", "Bahrain", "Oman"],
      focus: "Premium supermarket groups, hospitality operators, beverage distributors and café chains.",
      note: "Halal status must be established individually before making any halal-related commercial representations."
    },
    Asia: {
      markets: [
        "Indonesia",
        "Singapore",
        "Malaysia",
        "Thailand",
        "Vietnam",
        "Philippines",
        "South Korea",
        "Taiwan",
        "Hong Kong",
        "India",
        "China"
      ],
      focus: "Japanese food retail, café culture, beverage innovation, foodservice distribution and private-label manufacturing."
    }
  };

  const renderProductGroup = (
    groupKey: "A" | "B" | "C" | "D",
    title: string,
    subtitle: string,
    groupNotice?: string
  ) => {
    const items = PRODUCTS.filter((p) => p.group === groupKey);
    return (
      <div style={{ marginTop: 28 }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap", gap: 8, borderBottom: "2px solid #e7dfd3", paddingBottom: 10, marginBottom: 16 }}>
          <h3 style={{ margin: 0, fontSize: "1.25rem", color: "#1c1917" }}>{title}</h3>
          <span style={{ fontSize: "0.84rem", color: "#4a6741", fontWeight: 700 }}>{subtitle}</span>
        </div>

        {groupNotice && (
          <div style={{ background: "#fff8eb", border: "1px solid #e5a93c", borderLeft: "4px solid #c73e2c", borderRadius: 10, padding: "14px 16px", marginBottom: 18, fontSize: "0.9rem", color: "#44403c", lineHeight: 1.6 }}>
            <strong style={{ color: "#9a2d1f" }}>Important Commercial Conditions:</strong> {groupNotice}
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 18 }}>
          {items.map((item) => (
            <article
              key={item.id}
              style={{
                background: "#ffffff",
                border: "1px solid #e7dfd3",
                borderRadius: 14,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                boxShadow: "0 4px 14px rgba(41, 32, 22, 0.05)"
              }}
            >
              <div style={{ position: "relative", background: "#f5efe6" }}>
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  width={1200}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  style={{ width: "100%", height: 200, objectFit: "cover", display: "block" }}
                />
                <span style={{ position: "absolute", top: 10, left: 10, background: "rgba(28, 25, 23, 0.84)", color: "#ffffff", fontSize: "0.72rem", fontWeight: 700, padding: "4px 9px", borderRadius: 999 }}>
                  {item.badge}
                </span>
                {item.packshot && (
                  <div style={{ position: "absolute", bottom: 10, right: 10, background: "#ffffff", borderRadius: 8, padding: 4, border: "1px solid #dfd4c3", boxShadow: "0 4px 10px rgba(0,0,0,0.18)", textAlign: "center" }}>
                    <img
                      src={item.packshot}
                      alt={item.packshotAlt || `${item.name} official packshot`}
                      width={58}
                      height={74}
                      loading="lazy"
                      decoding="async"
                      style={{ width: 54, height: 68, objectFit: "contain", display: "block", borderRadius: 4 }}
                    />
                    <span style={{ display: "block", fontSize: "0.58rem", fontWeight: 700, color: "#57534e", marginTop: 2 }}>
                      Official Pack
                    </span>
                  </div>
                )}
              </div>

              <div style={{ padding: 18, display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
                <div style={{ fontSize: "0.7rem", color: "#78716c", fontStyle: "italic" }}>
                  Illustrative beverage presentation{item.packshot ? " · Inset: official manufacturer packshot" : ""}
                </div>
                <h4 style={{ margin: 0, fontSize: "1.1rem", color: "#1c1917" }}>{item.name}</h4>
                <p style={{ margin: 0, fontSize: "0.9rem", lineHeight: 1.6, color: "#44403c" }}>{item.description}</p>
                <div style={{ fontSize: "0.84rem", lineHeight: 1.5, color: "#292524", background: "#faf7f2", padding: "10px 12px", borderRadius: 8, border: "1px solid #eee6da" }}>
                  <div><strong>Commercial positioning:</strong> {item.positioning}</div>
                  <div style={{ marginTop: 4 }}><strong>Supply format:</strong> {item.supplyFormat}</div>
                </div>
                {item.notice && (
                  <p style={{ margin: 0, fontSize: "0.8rem", lineHeight: 1.5, color: "#9a2d1f", background: "#fef2f2", padding: "8px 10px", borderRadius: 8, border: "1px solid #fecaca" }}>
                    {item.notice}
                  </p>
                )}
                <div style={{ marginTop: "auto", paddingTop: 8 }}>
                  <a
                    href="#inquire"
                    className="btn btn-primary full"
                    style={{ background: "#4a6741", borderColor: "#4a6741" }}
                    onClick={() =>
                      trackEvent("product_interest_click", {
                        opportunity_id: "nittou-relay-japanese-drink-powders",
                        product_name: item.name
                      })
                    }
                  >
                    Inquire About {item.name}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }} dir={locale === "ar" ? "rtl" : undefined}>
      {/* AI-READABLE EXECUTIVE SUMMARY (GAIO) */}
      <section
        className="content-card"
        id="ai-summary"
        style={{
          background: "linear-gradient(135deg, #faf7f2 0%, #f3ece1 100%)",
          border: "1px solid #dfd4c3",
          borderLeft: "4px solid #4a6741"
        }}
        aria-labelledby="h-nittou-summary"
      >
        <div style={{ fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: "#6b4423", marginBottom: 6 }}>
          VERIFIED OPPORTUNITY BRIEF · JAPAN INDUSTRIAL PROMOTION INC. (JIP JAPAN)
        </div>
        <h2 id="h-nittou-summary" style={{ marginTop: 0 }}>{t.summaryHeading}</h2>
        <p style={{ lineHeight: 1.72, fontSize: "1rem", color: "#1c1917", marginBottom: 14 }}>
          {t.summaryBody}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <a
            href="#inquire"
            className="btn btn-primary"
            style={{ background: "#4a6741", borderColor: "#4a6741" }}
            onClick={() =>
              trackEvent("commercial_inquiry_start", {
                opportunity_id: "nittou-relay-japanese-drink-powders",
                cta_location: "summary_inquire"
              })
            }
          >
            Request a Commercial Introduction
          </a>
          <a
            href="#inquire"
            className="btn btn-line"
            onClick={() =>
              trackEvent("manufacturer_presentation_request", {
                opportunity_id: "nittou-relay-japanese-drink-powders"
              })
            }
          >
            {t.presentationCta}
          </a>
        </div>
        <p style={{ fontSize: "0.82rem", color: "#57534e", marginTop: 12, marginBottom: 0 }}>
          Published: 9 December 2026 · Last updated: 9 December 2026 · Source attribution: Nittou Food Industry Co., Ltd. (日東食品工業株式会社) &amp; Japan Industrial Promotion Inc.
        </p>
      </section>

      {/* INTRODUCTION & WHY JAPANESE BEVERAGE POWDERS */}
      <section className="content-card" id="overview" aria-labelledby="h-nittou-intro">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, alignItems: "center" }}>
          <div>
            <h2 id="h-nittou-intro" style={{ marginTop: 0 }}>Japanese Beverage Culture in Convenient Powdered Formats</h2>
            <p style={{ lineHeight: 1.7 }}>
              Japan&apos;s beverage culture extends far beyond conventional green tea. Roasted Hojicha, delicate Sakura-inspired lattes, citrus drinks made with Japanese Yuzu, traditional Amazake and distinctive dessert beverages offer international food and beverage businesses a broad selection of concepts to explore.
            </p>
            <p style={{ lineHeight: 1.7 }}>
              <strong>Nittou Food Industry Co., Ltd.</strong> (日東食品工業株式会社), operating under its <strong>Nittou Relay</strong> (ニットーリレー) brand, is an established Japanese manufacturer specializing in powdered beverages, kombu-cha, seasonings and other powdered food products. Founded in Hiroshima in 1937 and incorporated in 1947, the company has developed decades of powder-processing expertise, combining traditional Japanese ingredients and beverage concepts with convenient preparation methods.
            </p>
            <p style={{ lineHeight: 1.7, marginBottom: 0 }}>
              Through Japan Industrial Promotion and Partner Market Global, Nittou Relay is seeking qualified international commercial partners interested in bringing its Japanese Drink Powder portfolio to new retail, foodservice and hospitality markets.
            </p>
          </div>
          <figure style={{ margin: 0 }}>
            <img
              src="/images/opportunities/nittou-relay/japanese-drink-powders-product-portfolio.webp"
              alt="Japanese tea and beverage tasting presentation representing Nittou Relay drink powder concepts"
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
              style={{ width: "100%", height: "auto", borderRadius: 12, border: "1px solid #e7dfd3" }}
            />
            <figcaption style={{ fontSize: "0.78rem", color: "#57534e", marginTop: 6 }}>
              Illustrative editorial photography of Japanese beverage concepts.
            </figcaption>
          </figure>
        </div>

        <div style={{ marginTop: 24, paddingTop: 20, borderTop: "1px solid #e7dfd3" }}>
          <h3>Why Japanese Beverage Powders?</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            <div style={{ background: "#faf7f2", padding: 16, borderRadius: 10, border: "1px solid #e7dfd3" }}>
              <strong style={{ color: "#4a6741" }}>Menu &amp; Shelf Differentiation</strong>
              <p style={{ margin: "6px 0 0 0", fontSize: "0.9rem", lineHeight: 1.6 }}>
                Beyond sushi, ramen and traditional tea, Japanese-inspired café beverages offer an attractive area for retail assortment and café menu differentiation.
              </p>
            </div>
            <div style={{ background: "#faf7f2", padding: 16, borderRadius: 10, border: "1px solid #e7dfd3" }}>
              <strong style={{ color: "#6b4423" }}>Operational Simplicity</strong>
              <p style={{ margin: "6px 0 0 0", fontSize: "0.9rem", lineHeight: 1.6 }}>
                Depending on the product, powdered formats can simplify storage, preparation, portioning and menu development without requiring ready-to-drink cold-chain infrastructure.
              </p>
            </div>
            <div style={{ background: "#faf7f2", padding: 16, borderRadius: 10, border: "1px solid #e7dfd3" }}>
              <strong style={{ color: "#c73e2c" }}>Versatile Preparation &amp; Shelf Life</strong>
              <p style={{ margin: "6px 0 0 0", fontSize: "0.9rem", lineHeight: 1.6 }}>
                Selected products can be prepared with hot or cold water, combined with milk or incorporated into desserts. Shelf-life capabilities of up to 13 months are reported for relevant powdered products (to be confirmed per SKU).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT PORTFOLIO — 4 GROUPS */}
      <section className="content-card" id="portfolio" aria-labelledby="h-nittou-portfolio">
        <div style={{ fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: "#4a6741", marginBottom: 6 }}>
          PRODUCT PORTFOLIO · 4 DIFFERENTIATED GROUPS
        </div>
        <h2 id="h-nittou-portfolio" style={{ marginTop: 0 }}>{t.portfolioHeading}</h2>
        <p style={{ lineHeight: 1.65, color: "#44403c" }}>
          Explore Nittou Relay&apos;s four-group beverage portfolio. Individual commercial availability, SKU specifications, preparation methods and minimum order quantities are confirmed per product upon qualified inquiry.
        </p>

        {renderProductGroup(
          "A",
          "Group A — Japanese Café Beverages",
          "Private-Label & OEM Concepts",
          "The supplier's presentation indicates that manufacturer-branded (NB) versions of Hojicha Latte, Ginger Latte and Sakura Latte are not currently available. Quotations depend on the buyer's target price and quantity. Minimum production lots apply, and the buyer must purchase the entire agreed production lot."
        )}

        {renderProductGroup(
          "B",
          "Group B — Traditional Japanese Drinks",
          "Amazake · Kuzuyu · Kokuto Ginger · Kombu-cha"
        )}

        {renderProductGroup(
          "C",
          "Group C — Fruit & Japanese Dessert Beverages",
          "Yuzu Lemon · Dorayaki · Momiji Manju"
        )}

        {renderProductGroup(
          "D",
          "Group D — Complementary Japanese Tea Products",
          "Cold-Water Tea Bags (Distinct from Powdered Range)"
        )}

        {/* GAIO Summary Table */}
        <div style={{ marginTop: 28, overflowX: "auto" }}>
          <h3>Portfolio Quick-Reference Matrix</h3>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.86rem" }}>
            <thead>
              <tr style={{ background: "#f5efe6", textAlign: "left" }}>
                <th style={{ padding: "10px 12px", borderBottom: "2px solid #dfd4c3" }}>Product</th>
                <th style={{ padding: "10px 12px", borderBottom: "2px solid #dfd4c3" }}>Group</th>
                <th style={{ padding: "10px 12px", borderBottom: "2px solid #dfd4c3" }}>Commercial Format</th>
                <th style={{ padding: "10px 12px", borderBottom: "2px solid #dfd4c3" }}>Key Verification Note</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCTS.map((p) => (
                <tr key={p.id} style={{ borderBottom: "1px solid #eee6da" }}>
                  <td style={{ padding: "9px 12px", fontWeight: 700 }}>{p.name}</td>
                  <td style={{ padding: "9px 12px" }}>Group {p.group}</td>
                  <td style={{ padding: "9px 12px" }}>{p.badge}</td>
                  <td style={{ padding: "9px 12px", color: "#57534e" }}>{p.supplyFormat}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* COMMERCIAL APPLICATIONS */}
      <section className="content-card" id="applications" aria-labelledby="h-nittou-apps">
        <div style={{ fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: "#6b4423", marginBottom: 6 }}>
          COMMERCIAL APPLICATIONS
        </div>
        <h2 id="h-nittou-apps" style={{ marginTop: 0 }}>{t.applicationsHeading}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginTop: 16 }}>
          {[
            {
              title: "Supermarkets & Grocery Retail",
              desc: "Introduce distinctive Japanese beverage products into international food aisles, premium grocery ranges, Asian food sections, seasonal promotions and specialty beverage categories.",
              img: "/images/opportunities/nittou-relay/japanese-beverage-retail-distribution.webp"
            },
            {
              title: "Café & Beverage Chains",
              desc: "Explore Japanese-inspired menu innovation through Hojicha, Sakura, Ginger, Yuzu and dessert beverage concepts for seasonal drinks, signature beverages and limited-edition menus.",
              img: "/images/opportunities/nittou-relay/japanese-beverages-cafe-hospitality-foodservice.webp"
            },
            {
              title: "Private Label & OEM",
              desc: "Develop differentiated beverage concepts under a retailer's or commercial partner's own brand, subject to technical feasibility, agreed specifications and minimum production quantities.",
              img: "/images/opportunities/nittou-relay/japanese-beverage-powder-private-label-oem.webp"
            }
          ].map((card) => (
            <div key={card.title} style={{ background: "#faf7f2", borderRadius: 12, overflow: "hidden", border: "1px solid #e7dfd3" }}>
              <img
                src={card.img}
                alt={card.title}
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
                style={{ width: "100%", height: 160, objectFit: "cover", display: "block" }}
              />
              <div style={{ padding: 16 }}>
                <h3 style={{ margin: "0 0 8px 0", fontSize: "1.05rem" }}>{card.title}</h3>
                <p style={{ margin: 0, fontSize: "0.88rem", lineHeight: 1.6, color: "#44403c" }}>{card.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 14, marginTop: 16 }}>
          {[
            {
              title: "Japanese Food Importers & Distributors",
              desc: "Expand existing Japanese food portfolios with differentiated powdered beverages, traditional drink concepts and complementary tea products."
            },
            {
              title: "Restaurants & Hospitality",
              desc: "Introduce Japanese-inspired beverage experiences within restaurant menus, hotel cafés, lounges, buffet concepts and dessert programs."
            },
            {
              title: "Food Manufacturers",
              desc: "Explore powder-processing expertise for beverage concepts, dessert applications and selected culinary formulations."
            },
            {
              title: "FMCG Trading Companies",
              desc: "Assess the portfolio for regional distribution, wholesale development, retail placement and broader market expansion."
            }
          ].map((ch) => (
            <div key={ch.title} style={{ padding: 14, borderRadius: 10, border: "1px solid #e7dfd3", background: "#ffffff" }}>
              <h4 style={{ margin: "0 0 6px 0", fontSize: "0.98rem", color: "#1c1917" }}>{ch.title}</h4>
              <p style={{ margin: 0, fontSize: "0.86rem", lineHeight: 1.55, color: "#57534e" }}>{ch.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRIVATE LABEL & OEM */}
      <section className="content-card" id="private-label" aria-labelledby="h-nittou-oem">
        <div style={{ fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: "#c73e2c", marginBottom: 6 }}>
          PRIVATE LABEL &amp; OEM MANUFACTURING
        </div>
        <h2 id="h-nittou-oem" style={{ marginTop: 0 }}>{t.privateLabelHeading}</h2>
        <p style={{ lineHeight: 1.7 }}>
          For businesses seeking differentiated products under their own brand, Nittou Relay offers opportunities to discuss OEM and private-label beverage development. Potential cooperation may include product selection, formulation discussions, packaging requirements and commercial development tailored to the intended market and distribution channel.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, marginTop: 16 }}>
          <div style={{ background: "#faf7f2", padding: 18, borderRadius: 12, border: "1px solid #e7dfd3" }}>
            <h3 style={{ marginTop: 0, fontSize: "1.05rem" }}>Potential Collaboration Areas</h3>
            <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.75, fontSize: "0.9rem" }}>
              <li>Private-label Japanese beverage powders</li>
              <li>Retailer-exclusive beverage ranges</li>
              <li>Café chain beverage concepts</li>
              <li>Seasonal drink collections</li>
              <li>Hospitality beverage programs</li>
              <li>Japanese dessert-inspired drink powders</li>
              <li>Food manufacturer ingredient applications</li>
              <li>Market-specific packaging development</li>
            </ul>
            <p style={{ margin: "10px 0 0 0", fontSize: "0.8rem", color: "#57534e" }}>
              All capabilities and customization options remain subject to manufacturer confirmation.
            </p>
          </div>

          <div style={{ background: "#fff8eb", padding: 18, borderRadius: 12, border: "1px solid #e5a93c" }}>
            <h3 style={{ marginTop: 0, fontSize: "1.05rem", color: "#6b4423" }}>Commercial Requirements</h3>
            <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.75, fontSize: "0.9rem", color: "#292524" }}>
              <li>Product-specific minimum order quantities apply.</li>
              <li><strong>The buyer must purchase the full agreed minimum production lot.</strong></li>
              <li>Pricing is quotation-based.</li>
              <li>Product development and packaging requirements must be assessed individually.</li>
              <li>Samples are subject to availability and agreement.</li>
              <li>Production and delivery lead times require confirmation.</li>
              <li>Regulatory documentation and labeling requirements must be evaluated for the destination market.</li>
              <li>Territory arrangements and exclusivity are subject to negotiation.</li>
            </ul>
            <div style={{ marginTop: 14 }}>
              <a
                href="#inquire"
                className="btn btn-primary"
                style={{ background: "#c73e2c", borderColor: "#c73e2c" }}
                onClick={() =>
                  trackEvent("private_label_inquiry", {
                    opportunity_id: "nittou-relay-japanese-drink-powders"
                  })
                }
              >
                {t.privateLabelCta}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INTERNATIONAL DISTRIBUTION TRACK RECORD */}
      <section className="content-card" id="track-record" aria-labelledby="h-nittou-track">
        <div style={{ fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: "#4a6741", marginBottom: 6 }}>
          INTERNATIONAL EXPERIENCE
        </div>
        <h2 id="h-nittou-track" style={{ marginTop: 0 }}>{t.trackRecordHeading}</h2>
        <p style={{ lineHeight: 1.7 }}>
          Nittou Relay is building on existing international commercial experience as it explores additional partnerships. According to information supplied by Japan Industrial Promotion, the manufacturer has previous distribution experience in Europe and North America through JFC, in Thailand through Thai Kobeya Shokuhin, and in the Middle East through Cosmo Trade &amp; Service. Japan Industrial Promotion also reports that the manufacturer has supplied private-label products for Daiso and is exploring further overseas Daiso distribution.
        </p>
        <p style={{ lineHeight: 1.65, fontSize: "0.88rem", color: "#57534e", background: "#faf7f2", padding: "12px 14px", borderRadius: 8, border: "1px solid #e7dfd3", marginBottom: 0 }}>
          <strong>Commercial Disclosure:</strong> These references demonstrate previous commercial experience as reported by the project introducer. They do not constitute confirmation that every product is currently available through these companies or that new distribution territories are unrestricted. All prospective partnerships remain subject to manufacturer approval and existing commercial arrangements.
        </p>
      </section>

      {/* TARGET MARKETS (INTERACTIVE REGIONAL EXPLORER) */}
      <section className="content-card" id="territories" aria-labelledby="h-nittou-markets">
        <div style={{ fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: "#6b4423", marginBottom: 6 }}>
          PROSPECTING REGIONS
        </div>
        <h2 id="h-nittou-markets" style={{ marginTop: 0 }}>{t.marketsHeading}</h2>
        <p style={{ lineHeight: 1.65, color: "#44403c" }}>
          The countries below represent suggested prospecting markets within the regions identified by Japan Industrial Promotion. They do not imply confirmed territory availability; all markets remain subject to regulatory feasibility, existing distribution arrangements and supplier approval.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }} role="tablist" aria-label="Target Regions">
          {(Object.keys(regions) as Array<keyof typeof regions>).map((region) => {
            const active = selectedRegion === region;
            return (
              <button
                key={region}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedRegion(region)}
                style={{
                  padding: "9px 16px",
                  borderRadius: 999,
                  border: active ? "1.5px solid #4a6741" : "1px solid #dfd4c3",
                  background: active ? "#4a6741" : "#faf7f2",
                  color: active ? "#ffffff" : "#1c1917",
                  fontWeight: 700,
                  fontSize: "0.86rem",
                  cursor: "pointer"
                }}
              >
                {region}
              </button>
            );
          })}
        </div>

        <div style={{ background: "#faf7f2", border: "1px solid #e7dfd3", borderRadius: 12, padding: 18 }}>
          <h3 style={{ margin: "0 0 8px 0" }}>{selectedRegion} — Priority Prospecting Markets</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
            {regions[selectedRegion].markets.map((country) => (
              <span key={country} style={{ background: "#ffffff", border: "1px solid #dfd4c3", borderRadius: 999, padding: "4px 11px", fontSize: "0.83rem", fontWeight: 600 }}>
                {country}
              </span>
            ))}
          </div>
          <p style={{ margin: 0, fontSize: "0.9rem", lineHeight: 1.6 }}>
            <strong>Commercial focus:</strong> {regions[selectedRegion].focus}
          </p>
          {regions[selectedRegion].note && (
            <p style={{ margin: "8px 0 0 0", fontSize: "0.84rem", color: "#9a2d1f", fontWeight: 600 }}>
              {regions[selectedRegion].note}
            </p>
          )}
        </div>
      </section>

      {/* MANUFACTURER PROFILE */}
      <section className="content-card" id="manufacturer" aria-labelledby="h-nittou-maker">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, alignItems: "start" }}>
          <div>
            <div style={{ fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: "#4a6741", marginBottom: 6 }}>
              MANUFACTURER PROFILE
            </div>
            <h2 id="h-nittou-maker" style={{ marginTop: 0 }}>{t.manufacturerHeading}</h2>
            <p style={{ lineHeight: 1.7 }}>
              Nittou Food Industry Co., Ltd. (日東食品工業株式会社) is a Hiroshima-based Japanese food manufacturer operating under the Nittou Relay (ニットーリレー) brand. The company&apos;s business origins date back to April 1937, with formal incorporation in December 1947.
            </p>
            <p style={{ lineHeight: 1.7 }}>
              Starting as a specialist in kombu-cha and related food products, the company has expanded its expertise into powdered drinks, Japanese tea products, seasonings, pickling mixes, dashi-related products and other convenient food solutions.
            </p>
            <dl style={{ display: "grid", gridTemplateColumns: "1fr", gap: 8, margin: "14px 0 0 0", fontSize: "0.88rem" }}>
              <div><dt style={{ fontWeight: 700, display: "inline" }}>Company: </dt><dd style={{ display: "inline", margin: 0 }}>Nittou Food Industry Co., Ltd. (日東食品工業株式会社)</dd></div>
              <div><dt style={{ fontWeight: 700, display: "inline" }}>Brand: </dt><dd style={{ display: "inline", margin: 0 }}>Nittou Relay (ニットーリレー)</dd></div>
              <div><dt style={{ fontWeight: 700, display: "inline" }}>Founded / Incorporated: </dt><dd style={{ display: "inline", margin: 0 }}>April 1937 / December 1947</dd></div>
              <div><dt style={{ fontWeight: 700, display: "inline" }}>Official Address: </dt><dd style={{ display: "inline", margin: 0 }}>9-30 Hagoromo-cho, Naka-ku, Hiroshima 730-0814, Japan</dd></div>
              <div><dt style={{ fontWeight: 700, display: "inline" }}>Official Sources: </dt><dd style={{ display: "inline", margin: 0 }}><a href="https://nittou-relay.jp/" target="_blank" rel="noopener noreferrer">nittou-relay.jp</a> · <a href="https://nittou-relay.jp/company/" target="_blank" rel="noopener noreferrer">Company Profile</a></dd></div>
            </dl>
          </div>
          <figure style={{ margin: 0 }}>
            <img
              src="/images/opportunities/nittou-relay/hiroshima-japanese-food-manufacturing-heritage.webp"
              alt="Illustrative Japanese tea and ingredient heritage visual"
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
              style={{ width: "100%", height: "auto", borderRadius: 12, border: "1px solid #e7dfd3" }}
            />
            <figcaption style={{ fontSize: "0.78rem", color: "#57534e", marginTop: 6 }}>
              Illustrative photography celebrating Japanese ingredient heritage — not a documentary photograph of Nittou Relay&apos;s factory.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* RELATED OPPORTUNITY — AWAYUKI */}
      <section
        className="content-card"
        id="related-awayuki"
        style={{ background: "#faf8f3", borderLeft: "4px solid #6b4423" }}
        aria-labelledby="h-nittou-awayuki"
      >
        <div style={{ fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: "#6b4423", marginBottom: 6 }}>
          RELATED OPPORTUNITY FROM THE SAME MANUFACTURER
        </div>
        <h2 id="h-nittou-awayuki" style={{ marginTop: 0 }}>{t.awayukiHeading}</h2>
        <p style={{ lineHeight: 1.7 }}>
          Beyond its beverage portfolio, Nittou Relay has developed a distinctive Japanese finishing salt made using a patented process combining Japanese rice flour and sea salt. The result is a delicate, snow-like culinary finishing product designed to enhance food presentation and provide a distinctive Japanese gourmet experience. Awayuki is also being explored for international premium retail, gourmet food distribution and foodservice partnerships.
        </p>
        <Link
          href={`/${locale}/opportunities/awayuki-japanese-finishing-salt-distribution-oem-partners`}
          className="btn btn-line"
          onClick={() =>
            trackEvent("related_opportunity_click", {
              from_opportunity: "nittou-relay-japanese-drink-powders",
              to_opportunity: "jip-awayuki-salt"
            })
          }
        >
          {t.awayukiCta} →
        </Link>
      </section>

      {/* VISIBLE FAQ SECTION */}
      <section className="content-card" id="faq" aria-labelledby="h-nittou-faq">
        <div style={{ fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: "#4a6741", marginBottom: 6 }}>
          COMMERCIAL &amp; TECHNICAL FAQ
        </div>
        <h2 id="h-nittou-faq" style={{ marginTop: 0 }}>{t.faqHeading}</h2>
        <div style={{ display: "grid", gap: 12, marginTop: 14 }}>
          {NITTOU_FAQS.map((item) => (
            <div key={item.question} style={{ padding: "14px 16px", background: "#faf7f2", borderRadius: 10, border: "1px solid #e7dfd3" }}>
              <h3 style={{ margin: "0 0 6px 0", fontSize: "1.02rem", color: "#1c1917" }}>{item.question}</h3>
              <p style={{ margin: 0, fontSize: "0.92rem", lineHeight: 1.65, color: "#44403c" }}>{item.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
