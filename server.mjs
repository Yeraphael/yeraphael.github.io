import fs from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 5173);
const progressPath = path.join(root, "data", "progress.json");

const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml; charset=utf-8",
};

const audioSources = [
  (word) => `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(word)}&type=2`,
  (word) => `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(word)}&type=1`,
];

function send(res, status, body, type = "application/json; charset=utf-8") {
  res.writeHead(status, { "content-type": type });
  res.end(body);
}

async function readJsonBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

async function readProgress() {
  try {
    return JSON.parse(await fs.readFile(progressPath, "utf8"));
  } catch {
    return { words: {}, currentIndex: 0, updatedAt: null };
  }
}

async function writeProgress(progress) {
  await fs.mkdir(path.dirname(progressPath), { recursive: true });
  const body = JSON.stringify(
    {
      words: progress.words && typeof progress.words === "object" ? progress.words : {},
      currentIndex: Number.isFinite(progress.currentIndex) ? progress.currentIndex : 0,
      updatedAt: new Date().toISOString(),
    },
    null,
    2
  );
  await fs.writeFile(progressPath, `${body}\n`, "utf8");
}

async function handleApi(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === "/api/audio") {
    const word = String(url.searchParams.get("word") || "").toLowerCase().replace(/[^a-z-]/g, "");
    if (!word) {
      send(res, 400, "Missing word", "text/plain; charset=utf-8");
      return true;
    }

    for (const source of audioSources) {
      try {
        const audioRes = await fetch(source(word));
        const type = audioRes.headers.get("content-type") || "";
        if (!audioRes.ok || !type.includes("audio")) continue;
        const body = Buffer.from(await audioRes.arrayBuffer());
        res.writeHead(200, {
          "content-type": type,
          "cache-control": "public, max-age=86400",
        });
        res.end(body);
        return true;
      } catch {
        // Try the next pronunciation provider.
      }
    }

    send(res, 502, "Audio unavailable", "text/plain; charset=utf-8");
    return true;
  }

  if (url.pathname !== "/api/progress") return false;

  try {
    if (req.method === "GET") {
      send(res, 200, JSON.stringify(await readProgress()));
      return true;
    }

    if (req.method === "POST") {
      await writeProgress(await readJsonBody(req));
      send(res, 200, JSON.stringify(await readProgress()));
      return true;
    }

    if (req.method === "DELETE") {
      await writeProgress({ words: {}, currentIndex: 0 });
      send(res, 200, JSON.stringify(await readProgress()));
      return true;
    }

    send(res, 405, JSON.stringify({ error: "Method not allowed" }));
    return true;
  } catch (error) {
    send(res, 500, JSON.stringify({ error: error.message }));
    return true;
  }
}

async function serveStatic(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  let pathname = decodeURIComponent(url.pathname);
  if (pathname === "/") pathname = "/index.html";
  const filePath = path.normalize(path.join(root, pathname));

  if (!filePath.startsWith(root)) {
    send(res, 403, "Forbidden", "text/plain; charset=utf-8");
    return;
  }

  try {
    const body = await fs.readFile(filePath);
    send(res, 200, body, mime[path.extname(filePath)] || "application/octet-stream");
  } catch {
    send(res, 404, "Not found", "text/plain; charset=utf-8");
  }
}

const server = http.createServer(async (req, res) => {
  if (await handleApi(req, res)) return;
  serveStatic(req, res);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`OxyWords running at http://127.0.0.1:${port}/`);
});
