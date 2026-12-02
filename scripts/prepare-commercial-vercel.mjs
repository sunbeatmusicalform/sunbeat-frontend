import { cp, mkdir, writeFile } from "node:fs/promises";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const source = fileURLToPath(new URL("..", import.meta.url));
const argument = process.argv[2];
if (!argument) throw new Error("Informe um diretório novo fora do frontend.");
const output = resolve(argument);
const distance = relative(source, output);
if (!distance || (distance.split(sep)[0] !== ".." && !isAbsolute(distance))) {
  throw new Error("O diretório da vitrine deve ficar fora da árvore do frontend.");
}

await mkdir(output);
const allowlist = [
  "package.json", "package-lock.json", "tsconfig.json", "postcss.config.mjs",
  "app/layout.tsx", "app/globals.css", "app/favicon.ico", "app/(marketing)/layout.tsx",
  "app/(marketing)/rhythm-and-flow", "app/(marketing)/consulting",
  "app/api/commercial/leads", "components/rhythm-flow", "public/rhythm-flow", "lib/market.ts",
];

for (const name of allowlist) {
  const target = resolve(output, name);
  await mkdir(dirname(target), { recursive: true });
  await cp(resolve(source, name), target, { recursive: true, force: false });
}

const rootPage = `import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default function Home() {
  const enabled = process.env.SUNBEAT_RHYTHM_FLOW_ENABLED === "1"
    || process.env.SUNBEAT_RHYTHM_FLOW_PREVIEW_ENABLED === "1";
  redirect(enabled ? "/rhythm-and-flow" : "https://sunbeat.pro/");
}
`;

const nextConfig = `import type { NextConfig } from "next";

const config: NextConfig = {
  async redirects() {
    return [
      { source: "/login", destination: "https://sunbeat.pro/login", permanent: false },
      { source: "/legal/privacy", destination: "https://sunbeat.pro/privacy", permanent: false },
      { source: "/legal/terms", destination: "https://sunbeat.pro/terms", permanent: false },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default config;
`;

await Promise.all([
  writeFile(resolve(output, "app/page.tsx"), rootPage),
  writeFile(resolve(output, "next.config.ts"), nextConfig),
  writeFile(resolve(output, "vercel.json"), JSON.stringify({ git: { deploymentEnabled: false } }, null, 2) + "\n"),
]);

console.log(output);
