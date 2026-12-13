import { generateBirthdayWish, getHealthStatus } from "./_lib/gemini-birthday.mjs";

const ALLOWED_ORIGINS = new Set([
  "https://sn-anh-hien.vercel.app",
  "http://localhost:3000",
  "http://127.0.0.1:3000"
]);

export default async function handler(req, res) {
  const origin = typeof req.headers?.origin === "string" ? req.headers.origin : "";
  const isAllowedOrigin = !origin || ALLOWED_ORIGINS.has(origin);

  res.setHeader("Vary", "Origin");
  if (origin && isAllowedOrigin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Cache-Control", "no-store");

  if (!isAllowedOrigin) {
    return res.status(403).json({ ok: false, error: "Origin not allowed." });
  }

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method === "GET") {
    return res.status(200).json(getHealthStatus(process.env));
  }

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method Not Allowed" });
  }

  let payload = req.body;
  if (typeof payload === "string") {
    try {
      payload = JSON.parse(payload);
    } catch {
      return res.status(400).json({ ok: false, error: "JSON không hợp lệ." });
    }
  }

  const result = await generateBirthdayWish(payload || {}, process.env);
  return res.status(result.status).json(result.body);
}
