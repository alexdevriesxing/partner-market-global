import type { Metadata } from "next";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { CategoryGrid } from "@/components/CategoryGrid";
import { OpportunityCard } from "@/components/OpportunityCard";
import { TrustStrip } from "@/components/TrustStrip";
import { StructuredData } from "@/components/StructuredData";
import { HeroSectionClient } from "@/components/HeroSectionClient";
import { FeaturedNittouRelayHero } from "@/components/FeaturedNittouRelayHero";
import { FeaturedEiwaHero } from "@/components/FeaturedEiwaHero";
import { FeaturedKadoyaHero } from "@/components/FeaturedKadoyaHero";
import { FeaturedCelebleHero } from "@/components/FeaturedCelebleHero";
import { FeaturedJapaneseHero } from "@/components/FeaturedJapaneseHero";
import { FeaturedIzutsuHero } from "@/components/FeaturedIzutsuHero";
import { FeaturedNipponHero } from "@/components/FeaturedNipponHero";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { opportunities } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'site' });
  return pageMetadata({
    locale,
    title: t('name'),
    description: t('description')
  });
}

const getHomeJapanTranslations = (locale: string) => {
  const trans: Record<string, Record<string, string>> = {
    en: {
      title: "Featured Japan Opportunities",
      viewAll: "Explore Japan Hub →",
      subtitle: "Pre-screened Japanese commercial partnerships, distribution rights, and franchise listings from JIP Japan."
    },
    ja: {
      title: "注目の日本ビジネス機会",
      viewAll: "日本の案件ハブを見る →",
      subtitle: "JIP Japanアライアンスから届いた、事前審査済みの日本の商業提携、販売代理権、フランチャイズ案件。"
    },
    es: {
      title: "Oportunidades destacadas de Japón",
      viewAll: "Explorar el hub de Japón →",
      subtitle: "Asociaciones comerciales, derechos de distribución y franquicias pre-vettadas de JIP Japón."
    },
    de: {
      title: "Hervorgehobene Möglichkeiten aus Japan",
      viewAll: "Japan-Hub erkunden →",
      subtitle: "Vorab geprüfte japanische Handelspartnerschaften, Vertriebsrechte und Franchise-Angebote von JIP Japan."
    },
    fr: {
      title: "Opportunités japonaises en vedette",
      viewAll: "Explorer le hub du Japon →",
      subtitle: "Partenariats commerciaux, droits de distribution et franchises pré-sélectionnés de JIP Japon."
    },
    nl: {
      title: "Uitgelichte kansen uit Japan",
      viewAll: "Ontdek de Japan Hub →",
      subtitle: "Vooraf gescreende Japanse commerciële samenwerkingen, distributierechten en franchise-aanbiedingen van JIP Japan."
    }
  };
  return trans[locale] || trans.en;
};

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tHero = await getTranslations('hero');
  const tFeatured = await getTranslations('featured');
  const tFaq = await getTranslations('faq');
  const tCta = await getTranslations('cta');
  const tTrust = await getTranslations('trust');
  const tJapanHome = getHomeJapanTranslations(locale);

  const nittouOpp = opportunities.find((o) => o.slug === "japanese-drink-powders-nittou-relay-distribution-oem");
  const eiwaOpp = opportunities.find((o) => o.slug === "eiwa-japanese-food-ingredients-global-distribution");
  const kadoyaOpp = opportunities.find((o) => o.slug === "kadoya-tai-to-kome-japanese-restaurant-franchise");
  const celebleOpp = opportunities.find((o) => o.slug === "celeble-non-alcoholic-sparkling-wine-distribution");
  const nipponOpp = opportunities.find((o) => o.slug === "nippon-career-ultra-thin-meat-slicing");
  const izutsuOpp = opportunities.find((o) => o.slug === "izutsu-yatsuhashi-kyoto");
  const tsubameOpp = opportunities.find((o) => o.slug === "premium-japanese-tsubame-drinkware");
  const sonicOpp = opportunities.find((o) => o.slug === "sonic-friends-europe-2027");
  const yachiyoOpp = opportunities.find((o) => o.slug === "yachiyo-mengyo-handa-somen-eu-distribution");
  const otherJapan = opportunities.filter((o) => o.originCountry === "Japan" && o.featured && o.slug !== "japanese-drink-powders-nittou-relay-distribution-oem" && o.slug !== "eiwa-japanese-food-ingredients-global-distribution" && o.slug !== "kadoya-tai-to-kome-japanese-restaurant-franchise" && o.slug !== "celeble-non-alcoholic-sparkling-wine-distribution" && o.slug !== "nippon-career-ultra-thin-meat-slicing" && o.slug !== "izutsu-yatsuhashi-kyoto" && o.slug !== "premium-japanese-tsubame-drinkware" && o.slug !== "sonic-friends-europe-2027" && o.slug !== "yachiyo-mengyo-handa-somen-eu-distribution");
  
  const japanFeatured = [
    ...(nittouOpp ? [nittouOpp] : []),
    ...(eiwaOpp ? [eiwaOpp] : []),
    ...(kadoyaOpp ? [kadoyaOpp] : []),
    ...(celebleOpp ? [celebleOpp] : []),
    ...(nipponOpp ? [nipponOpp] : []),
    ...(izutsuOpp ? [izutsuOpp] : []),
    ...(tsubameOpp ? [tsubameOpp] : []),
    ...(sonicOpp ? [sonicOpp] : []),
    ...(yachiyoOpp ? [yachiyoOpp] : []),
    ...otherJapan
  ];
  const japanTopThree = japanFeatured.slice(0, 3);
  
  const nonJapanFeatured = opportunities.filter((o) => o.featured && o.originCountry !== "Japan");
  const globalFeatured = [
    ...(nittouOpp ? [nittouOpp] : []),
    ...(eiwaOpp ? [eiwaOpp] : []),
    ...(kadoyaOpp ? [kadoyaOpp] : []),
    ...(celebleOpp ? [celebleOpp] : []),
    ...(nipponOpp ? [nipponOpp] : []),
    ...(izutsuOpp ? [izutsuOpp] : []),
    ...(tsubameOpp ? [tsubameOpp] : []),
    ...(sonicOpp ? [sonicOpp] : []),
    ...(yachiyoOpp ? [yachiyoOpp] : []),
    ...nonJapanFeatured,
    ...otherJapan
  ].slice(0, 4);

  const distinctMarkets = new Set(opportunities.flatMap((o) => o.targetMarkets));
  const distinctSectors = new Set(opportunities.map((o) => o.sector.split(" / ")[0].trim()));
  const statValues = {
    opportunities: `${opportunities.length}`,
    countries: `${distinctMarkets.size}+`,
    sectors: `${distinctSectors.size}`,
    partners: "100%"
  };

  const faqEntries = [
    { question: tFaq('whatIs.question'), answer: tFaq('whatIs.answer') },
    { question: tFaq('canList.question'), answer: tFaq('canList.answer') },
    { question: tFaq('guarantee.question'), answer: tFaq('guarantee.answer') },
    { question: tFaq('howInquire.question'), answer: tFaq('howInquire.answer') }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqEntries.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer }
    }))
  };

  return (
    <>
      <StructuredData data={faqSchema} />
      <FeaturedNittouRelayHero locale={locale} />
      <FeaturedEiwaHero locale={locale} />
      <FeaturedKadoyaHero locale={locale} />
      <FeaturedCelebleHero locale={locale} />
      <FeaturedNipponHero locale={locale} />
      <FeaturedIzutsuHero locale={locale} />
      <FeaturedJapaneseHero locale={locale} />
      <HeroSectionClient
        locale={locale}
        tagline={tHero('eyebrow')}
        headline={tHero('headline')}
        subheadline={tHero('subheadline')}
        ctaExplore={tHero('ctaExplore')}
        ctaList={tHero('ctaList')}
        stats={{
          opportunities: tHero('stats.opportunities'),
          countries: tHero('stats.countries'),
          sectors: tHero('stats.sectors'),
          partners: tHero('stats.partners')
        }}
        statValues={statValues}
      />

      <section className="featured-section">
        <div className="section-top">
          <h2>{tFeatured('title')}</h2>
          <Link href={`/${locale}/opportunities`}>{tFeatured('viewAll')}</Link>
        </div>
        <div className="opportunity-grid">
          {globalFeatured.map((opportunity) => (
            <OpportunityCard key={opportunity.id} opportunity={opportunity} locale={locale} />
          ))}
        </div>
      </section>

      <section className="featured-section japan-featured-home bg-soft">
        <div className="section-top">
          <h2>{tJapanHome.title}</h2>
          <Link href={`/${locale}/japan`}>{tJapanHome.viewAll}</Link>
        </div>
        <p className="section-subtitle">{tJapanHome.subtitle}</p>
        <div className="opportunity-grid">
          {japanTopThree.map((opportunity) => (
            <OpportunityCard key={opportunity.id} opportunity={opportunity} locale={locale} />
          ))}
        </div>
      </section>

      <CategoryGrid locale={locale} />
      <TrustStrip
        headline={tTrust('title')}
        subheadline={tTrust('subtitle')}
        trust1={tTrust('businessVerification')}
        trust1Desc={tTrust('businessVerificationDesc')}
        trust2={tTrust('credentialReview')}
        trust2Desc={tTrust('credentialReviewDesc')}
        trust3={tTrust('opportunityAssessment')}
        trust3Desc={tTrust('opportunityAssessmentDesc')}
        trust4={tTrust('documentSupport')}
        trust4Desc={tTrust('documentSupportDesc')}
        trust5={tTrust('secureInquiries')}
        trust5Desc={tTrust('secureInquiriesDesc')}
      />

      <section className="faq-section home-faq bg-soft" id="faq">
        <div className="section-heading">
          <h2>{tFaq('title')}</h2>
          <p>{tFaq('subtitle')}</p>
        </div>
        <div className="faq-grid">
          {faqEntries.map(({ question, answer }) => (
            <div className="faq-item" key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </div>
          ))}
        </div>
      </section>

      <CTA
        locale={locale}
        headline={tCta('headline')}
        subheadline={tCta('subheadline')}
        feature1={tCta('features.global')}
        feature2={tCta('features.structured')}
        feature3={tCta('features.qualified')}
        feature4={tCta('features.grow')}
        ctaList={tCta('ctaList')}
        ctaTerms={tCta('ctaTerms')}
      />
    </>
  );
}
