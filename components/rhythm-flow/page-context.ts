import { headers } from "next/headers";
import { resolveMarket } from "@/lib/billing/catalog";
import type { Language } from "./copy";

export type Query = Record<string, string | string[] | undefined>;

const campaignKeys = ["utm_source", "utm_medium", "utm_campaign"];

export async function pageContext(query: Query) {
  const market = resolveMarket((await headers()).get("host") ?? "");
  const requested = query.lang;
  const lang: Language = requested === "pt" || requested === "en" ? requested : market === "brazil" ? "pt" : "en";
  const attribution: Record<string, string> = {};
  for (const key of campaignKeys) {
    const value = query[key];
    if (typeof value === "string" && /^[a-zA-Z0-9_.-]{1,80}$/.test(value)) attribution[key] = value;
  }
  return { lang, attribution, showBrl: market === "brazil" && lang === "pt" };
}
