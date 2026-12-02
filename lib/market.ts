export type Market = "global" | "brazil";

export function resolveMarket(host: string): Market {
  const h = host.split(":")[0].toLowerCase();
  if (h === "sunbeat.com.br" || h.endsWith(".sunbeat.com.br")) return "brazil";
  return "global";
}
