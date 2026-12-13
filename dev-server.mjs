/**
 * Local Development Server (Zero-dependency)
 * Chạy lệnh: npm run dev
 * Tự động nạp biến môi trường từ file .env và phục vụ cả giao diện tĩnh lẫn endpoint /api/chat.
 */

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { generateBirthdayWish, getHealthStatus } from "./api/_lib/gemini-birthday.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function loadDotEnv() {
  const envPath = path.join(__dirname, ".env");
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadDotEnv();

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".mp3": "audio/mpeg"
};

const BLOCKED_PREFIXES = [".env", ".git", "api/", "lib/", "netlify/", "dev-server.mjs", "package.json"];

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Access-Control-Allow-Origin": "*"
  });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const pathname = decodeURIComponent(reqUrl.pathname);

  // 1. Xử lý API /api/chat
  if (pathname === "/api/chat") {
    if (req.method === "OPTIONS") {
      res.writeHead(204, {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
      });
      return res.end();
    }

    if (req.method === "GET") {
      return sendJson(res, 200, getHealthStatus(process.env));
    }

    if (req.method === "POST") {
      let rawBody = "";
      for await (const chunk of req) {
        rawBody += chunk;
        if (rawBody.length > 32_768) {
          return sendJson(res, 413, { ok: false, error: "Payload quá lớn." });
        }
      }
      let payload = {};
      try {
        payload = rawBody ? JSON.parse(rawBody) : {};
      } catch {
        return sendJson(res, 400, { ok: false, error: "JSON không hợp lệ." });
      }
      const result = await generateBirthdayWish(payload, process.env);
      return sendJson(res, result.status, result.body);
    }

    return sendJson(res, 405, { ok: false, error: "Method Not Allowed" });
  }

  // 2. Phục vụ file tĩnh an toàn
  const relPath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  if (BLOCKED_PREFIXES.some((prefix) => relPath.startsWith(prefix))) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Forbidden");
  }

  const filePath = path.resolve(__dirname, relPath);
  if (!filePath.startsWith(__dirname) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Not Found");
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  const stat = fs.statSync(filePath);

  // Hỗ trợ HTTP Range cho file nhạc MP3
  const range = req.headers.range;
  if (range && ext === ".mp3") {
    const [startStr, endStr] = range.replace(/bytes=/, "").split("-");
    const start = Number.parseInt(startStr, 10) || 0;
    const end = endStr ? Number.parseInt(endStr, 10) : stat.size - 1;
    const chunkSize = end - start + 1;
    res.writeHead(206, {
      "Content-Range": `bytes ${start}-${end}/${stat.size}`,
      "Accept-Ranges": "bytes",
      "Content-Length": chunkSize,
      "Content-Type": contentType
    });
    return fs.createReadStream(filePath, { start, end }).pipe(res);
  }

  res.writeHead(200, {
    "Content-Type": contentType,
    "Content-Length": stat.size
  });
  fs.createReadStream(filePath).pipe(res);
});

const PORT = Number(process.env.PORT || 3000);
server.listen(PORT, () => {
  const health = getHealthStatus(process.env);
  console.log(`\n🎂 Server Sinh Nhật Anh Nguyễn Đức Hiển (FHM.EMU) đang chạy tại: http://localhost:${PORT}`);
  if (health.configured) {
    console.log(`🤖 Gehihi AI: ĐÃ SẴN SÀNG (${health.preferredModel})\n`);
  } else {
    console.log(`⚠️  Chưa tìm thấy GEMINI_API_KEY trong file .env (Đang chạy chế độ lời chúc thông minh dự phòng).`);
    console.log(`👉 Tạo file .env từ .env.example và điền GEMINI_API_KEY để bật AI thật!\n`);
  }
});
