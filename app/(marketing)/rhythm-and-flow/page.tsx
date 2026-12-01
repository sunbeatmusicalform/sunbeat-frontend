import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Experience from "@/components/rhythm-flow/Experience";
import { pageContext, type Query } from "@/components/rhythm-flow/page-context";
import { copy } from "@/components/rhythm-flow/copy";

export async function generateMetadata({ searchParams }: { searchParams: Promise<Query> }): Promise<Metadata> {
  const { lang } = await pageContext(await searchParams);
  return { title: "Sunbeat — Rhythm & Flow", description: copy[lang].positioning, robots: { index: false, follow: true } };
}

export default async function Page({ searchParams }: { searchParams: Promise<Query> }) {
  if (process.env.SUNBEAT_RHYTHM_FLOW_ENABLED !== "1" &&
      process.env.SUNBEAT_RHYTHM_FLOW_PREVIEW_ENABLED !== "1") notFound();
  return <Experience {...await pageContext(await searchParams)} />;
}
