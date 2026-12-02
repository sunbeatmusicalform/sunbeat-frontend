import type { Metadata } from "next";
import { headers } from "next/headers";
import { resolveMarket, type Market } from "@/lib/billing/catalog";
import MarketingHome from "@/components/marketing/MarketingHome";

import Experience from "@/components/rhythm-flow/Experience";
import { pageContext, type Query } from "@/components/rhythm-flow/page-context";

import { copy } from "@/components/rhythm-flow/copy";

export async function generateMetadata({ searchParams }: { searchParams: Promise<Query> }): Promise<Metadata> {
  if (process.env.SUNBEAT_RHYTHM_FLOW_ENABLED !== "1") return {};
  const { lang } = await pageContext(await searchParams);
  const description = copy[lang].positioning;
  const title = "Sunbeat — Rhythm & Flow";
  return {
    title, description,
    openGraph: { title, description, siteName: "Sunbeat", type: "website" },
    alternates: {
      canonical: lang === "pt" ? "https://sunbeat.pro/?lang=pt" : "https://sunbeat.pro/",
      languages: { en: "https://sunbeat.pro/", "pt-BR": "https://sunbeat.pro/?lang=pt" },
    },
  };
}

export default async function HomePage({ searchParams }: { searchParams: Promise<Query> }) {
  if (process.env.SUNBEAT_RHYTHM_FLOW_ENABLED === "1") {
    return <Experience {...await pageContext(await searchParams)} home />;
  }
  const host = (await headers()).get("host") ?? "";
  const market: Market = resolveMarket(host);
  return <MarketingHome market={market} />;
}
