const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const OUT_DIR = path.join(__dirname, "out");
const BASE_PATH = "/home-k7-1-1503";
const PORT = Number(process.env.PORT || 9000);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function resolveFile(reqUrl) {
  const parsed = new URL(reqUrl, `http://localhost:${PORT}`);
  let routePath = decodeURIComponent(parsed.pathname);
  if (routePath.startsWith(BASE_PATH)) {
    routePath = routePath.slice(BASE_PATH.length) || "/";
  }
  if (routePath === "/" || routePath === "") {
    routePath = "/index.html";
  }
  if (routePath.endsWith("/")) {
    routePath += "index.html";
  }

  const normalized = path.normalize(routePath).replace(/^[/\\]+/, "");
  const absolutePath = path.join(OUT_DIR, normalized);
  if (!absolutePath.startsWith(OUT_DIR)) {
    return null;
  }
  return absolutePath;
}

function sendFile(res, filePath, statusCode = 200) {
  const ext = path.extname(filePath).toLowerCase();
  const immutable = filePath.includes(`${path.sep}_next${path.sep}`) || filePath.includes(`${path.sep}assets${path.sep}`);
  res.writeHead(statusCode, {
    "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
    "Content-Disposition": "inline",
    "Cache-Control": immutable
      ? "public, max-age=31536000, immutable"
      : "public, max-age=120",
  });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": "inline",
    });
    res.end("Method Not Allowed");
    return;
  }

  const filePath = resolveFile(req.url || "/");
  if (!filePath) {
    res.writeHead(403, {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": "inline",
    });
    res.end("Forbidden");
    return;
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    sendFile(res, filePath);
    return;
  }

  const fallback = path.join(OUT_DIR, "404.html");
  if (fs.existsSync(fallback)) {
    sendFile(res, fallback, 404);
    return;
  }

  res.writeHead(404, {
    "Content-Type": "text/plain; charset=utf-8",
    "Content-Disposition": "inline",
  });
  res.end("Not Found");
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`homeK71503Site listening on ${PORT}`);
});
