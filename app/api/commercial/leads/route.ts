import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { NextResponse } from "next/server";

const maxBodyBytes = 4096;

async function readBody(req: Request) {
  const reader = req.body?.getReader();
  if (!reader) return "";
  const decoder = new TextDecoder();
  let contents = "";
  let bytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return contents + decoder.decode();
      bytes += value.byteLength;
      if (bytes > maxBodyBytes) {
        await reader.cancel();
        return null;
      }
      contents += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

export async function POST(req: Request) {
  const endpoint = process.env.SUNBEAT_COMMERCIAL_LEADS_URL;
  const token = process.env.SUNBEAT_COMMERCIAL_LEADS_PROXY_TOKEN;
  if (process.env.SUNBEAT_COMMERCIAL_LEADS_ENABLED !== "1" || !endpoint || !token) return NextResponse.json({ ok: false }, { status: 503 });
  const origin = req.headers.get("origin");
  const requestUrl = new URL(req.url);
  const host = req.headers.get("host") ?? "";
  const local = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
  const validOrigin = origin === requestUrl.origin ||
    (host && origin === `https://${host}`) ||
    (local && origin === `http://${host}`);
  if (origin && !validOrigin) return NextResponse.json({ ok: false }, { status: 403 });
  if (req.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return NextResponse.json({ ok: false }, { status: 415 });
  }

  try {
    const body = await readBody(req);
    if (body === null) return NextResponse.json({ ok: false }, { status: 413 });
    if (!body) return NextResponse.json({ ok: false }, { status: 400 });
    const forwarded = process.env.VERCEL === "1"
      ? req.headers.get("x-vercel-forwarded-for")?.trim()
      : undefined;
    const clientKey = forwarded && isIP(forwarded)
      ? createHmac("sha256", token).update(`commercial-client:${forwarded}`).digest("hex")
      : undefined;
    const response = await fetch(new URL("/public/commercial/leads", endpoint), {
      method: "POST",
      redirect: "error",
      headers: {
        "Content-Type": "application/json",
        "X-Commercial-Proxy-Token": token,
        ...(clientKey ? { "X-Commercial-Client-Key": clientKey } : {}),
      },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    const payload = await response.json().catch(() => null);
    if (response.status === 202 && payload?.ok === true) {
      return NextResponse.json({ ok: true, reference: payload.reference }, { status: 202 });
    }
    const status = [400, 422, 429].includes(response.status) ? response.status : 503;
    return NextResponse.json({ ok: false }, { status });
  } catch {
    return NextResponse.json({ ok: false }, { status: 503 });
  }
}
