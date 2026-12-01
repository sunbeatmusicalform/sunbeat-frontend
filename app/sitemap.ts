import { MetadataRoute } from "next";

const BASE = "https://sunbeat.pro";

const PUBLIC_ROUTES = [
  "/",
  "/product",
  "/pricing",
  "/how-it-works",
  "/airtable-music-workflow",
  "/contact",
  "/legal/privacy",
  "/legal/terms",
  "/security",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = process.env.SUNBEAT_RHYTHM_FLOW_ENABLED === "1"
    ? [...PUBLIC_ROUTES, "/consulting?lang=en", "/consulting?lang=pt"]
    : PUBLIC_ROUTES;
  return routes.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
  }));
}
