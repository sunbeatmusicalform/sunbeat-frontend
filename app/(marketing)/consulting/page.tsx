import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Experience from "@/components/rhythm-flow/Experience";
import { pageContext, type Query } from "@/components/rhythm-flow/page-context";
import { copy } from "@/components/rhythm-flow/copy";

export async function generateMetadata({ searchParams }: { searchParams: Promise<Query> }): Promise<Metadata> {
  const { lang } = await pageContext(await searchParams);
  const active = process.env.SUNBEAT_RHYTHM_FLOW_ENABLED === "1";
  return {
    title: "Sunbeat Consulting",
    description: copy[lang].consultingLine,
    robots: { index: active, follow: true },
    alternates: {
      canonical: `https://sunbeat.pro/consulting?lang=${lang}`,
      languages: { en: "https://sunbeat.pro/consulting?lang=en", "pt-BR": "https://sunbeat.pro/consulting?lang=pt" },
    },
  };
}

export default async function Page({ searchParams }: { searchParams: Promise<Query> }) {
  if (process.env.SUNBEAT_RHYTHM_FLOW_ENABLED !== "1" &&
      process.env.SUNBEAT_RHYTHM_FLOW_PREVIEW_ENABLED !== "1") notFound();
  return <Experience {...await pageContext(await searchParams)} consulting />;
}
