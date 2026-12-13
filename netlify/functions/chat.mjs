import { generateBirthdayWish, getHealthStatus } from "../../api/_lib/gemini-birthday.mjs";

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "no-store"
};

export default async (request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: JSON_HEADERS });
  }

  if (request.method === "GET") {
    return new Response(JSON.stringify(getHealthStatus(process.env)), {
      status: 200,
      headers: JSON_HEADERS
    });
  }

  if (request.method !== "POST") {
    return new Response(JSON.stringify({ ok: false, error: "Method Not Allowed" }), {
      status: 405,
      headers: JSON_HEADERS
    });
  }

  let payload = {};
  try {
    payload = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: "JSON không hợp lệ." }), {
      status: 400,
      headers: JSON_HEADERS
    });
  }

  const result = await generateBirthdayWish(payload, process.env);
  return new Response(JSON.stringify(result.body), {
    status: result.status,
    headers: JSON_HEADERS
  });
};
