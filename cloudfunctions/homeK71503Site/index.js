const fs = require("fs");
const path = require("path");

const OUT_DIR = path.join(__dirname, "out");
const BASE_PATH = "/home-k7-1-1503";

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

const TEXT_EXTENSIONS = new Set([
  ".html",
  ".txt",
  ".css",
  ".js",
  ".json",
  ".svg",
  ".xml",
]);

function requestPath(event) {
  const raw =
    event.path ||
    event.rawPath ||
    event.requestContext?.path ||
    event.headers?.["x-original-uri"] ||
    "/";
  const withoutQuery = raw.split("?")[0] || "/";
  try {
    return decodeURIComponent(withoutQuery);
  } catch {
    return withoutQuery;
  }
}

function fileForPath(rawPath) {
  let routePath = rawPath;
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

function responseForFile(filePath, statusCode = 200) {
  const ext = path.extname(filePath).toLowerCase();
  const isText = TEXT_EXTENSIONS.has(ext);
  const body = fs.readFileSync(filePath);
  const isImmutableAsset = filePath.includes(`${path.sep}_next${path.sep}`) || filePath.includes(`${path.sep}assets${path.sep}`);

  return {
    statusCode,
    headers: {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      "Content-Disposition": "inline",
      "Cache-Control": isImmutableAsset
        ? "public, max-age=31536000, immutable"
        : "public, max-age=120",
    },
    body: isText ? body.toString("utf8") : body.toString("base64"),
    isBase64Encoded: !isText,
  };
}

exports.main = async function main(event) {
  const method = (event.method || event.httpMethod || "GET").toUpperCase();
  if (method !== "GET" && method !== "HEAD") {
    return {
      statusCode: 405,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Content-Disposition": "inline",
      },
      body: "Method Not Allowed",
    };
  }

  const resolved = fileForPath(requestPath(event));
  if (!resolved) {
    return {
      statusCode: 403,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Content-Disposition": "inline",
      },
      body: "Forbidden",
    };
  }

  if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
    return responseForFile(resolved);
  }

  const fallback = path.join(OUT_DIR, "404.html");
  if (fs.existsSync(fallback)) {
    return responseForFile(fallback, 404);
  }

  return {
    statusCode: 404,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": "inline",
    },
    body: "Not Found",
  };
};
