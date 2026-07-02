const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const vm = require("vm");

// Load environment variables from .env if it exists
if (fs.existsSync(".env")) {
  const env = fs.readFileSync(".env", "utf8");
  for (const line of env.split("\n")) {
    const parts = line.split("=");
    if (parts.length >= 2) {
      const key = parts[0].trim();
      const value = parts.slice(1).join("=").trim().replace(/^['"]|['"]$/g, '');
      process.env[key] = value;
    }
  }
}

const root = path.resolve(process.argv[2] || process.cwd());
const port = Number(process.argv[3] || 4177);
const adminEmail = process.env.ADMIN_EMAIL || "admin@arsanpack.com";
const adminPassword = process.env.ADMIN_PASSWORD || "Anispack@2026";
const dbPath = path.join(root, "db.json");
const sessions = new Set();
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml"
};

function parseCookies(header = "") {
  return Object.fromEntries(header.split(";").map(part => part.trim().split("=")).filter(pair => pair.length === 2));
}

function isAdminPath(urlPath) {
  return urlPath === "/admin" || urlPath === "/admin/" || urlPath.startsWith("/admin/");
}

function send(res, status, body, headers = {}) {
  res.writeHead(status, headers);
  res.end(body);
}

function readBody(req) {
  return new Promise(resolve => {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 1e6) req.destroy();
    });
    req.on("end", () => resolve(body));
  });
}

function readJsonBody(req) {
  return readBody(req).then(body => {
    try {
      return body ? JSON.parse(body) : {};
    } catch {
      return {};
    }
  });
}

function defaultData() {
  const source = fs.readFileSync(path.join(root, "data.js"), "utf8");
  const context = {};
  vm.createContext(context);
  vm.runInContext(`${source}; this.defaults = ARSAN_DEFAULTS;`, context);
  return {products: context.defaults.products, posts: context.defaults.posts, quotes: []};
}

function readDb() {
  if (!fs.existsSync(dbPath)) {
    writeDb(defaultData());
  }
  return JSON.parse(fs.readFileSync(dbPath, "utf8"));
}

function writeDb(data) {
  fs.writeFileSync(dbPath, JSON.stringify({
    products: (data.products || []).slice(0, 15),
    posts: (data.posts || []).slice(0, 3),
    quotes: data.quotes || []
  }, null, 2));
}

function isAuthed(req) {
  const token = parseCookies(req.headers.cookie).arsan_admin;
  return Boolean(token && sessions.has(token));
}

function sendJson(res, status, payload) {
  send(res, status, JSON.stringify(payload), {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store, no-cache, must-revalidate, private"
  });
}

http.createServer((req, res) => {
  let urlPath = decodeURIComponent(req.url.split("?")[0]);
  if (req.method === "GET" && urlPath === "/api/data") {
    const db = readDb();
    sendJson(res, 200, {products: db.products, posts: db.posts});
    return;
  }
  if (req.method === "POST" && urlPath === "/api/quotes") {
    readJsonBody(req).then(payload => {
      const required = ["name", "company", "email", "phone", "product", "message"];
      if (!required.every(key => String(payload[key] || "").trim())) {
        sendJson(res, 400, {ok: false, error: "missing_fields"});
        return;
      }
      const db = readDb();
      db.quotes.unshift({
        date: new Date().toLocaleString("fr-FR"),
        name: String(payload.name).trim(),
        company: String(payload.company).trim(),
        email: String(payload.email).trim(),
        phone: String(payload.phone).trim(),
        product: String(payload.product).trim(),
        message: String(payload.message).trim()
      });
      writeDb(db);
      sendJson(res, 200, {ok: true});
    });
    return;
  }
  if (urlPath.startsWith("/api/admin")) {
    if (!isAuthed(req)) {
      sendJson(res, 401, {ok: false, error: "unauthorized"});
      return;
    }
    if (req.method === "POST" && urlPath === "/api/admin/upload") {
      const parsedUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
      const filename = parsedUrl.searchParams.get("name") || `upload_${Date.now()}.png`;
      const safeName = path.basename(filename);
      const targetDir = path.join(root, "assets");
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }
      const targetPath = path.join(targetDir, safeName);
      const writeStream = fs.createWriteStream(targetPath);
      req.pipe(writeStream);
      writeStream.on("finish", () => {
        sendJson(res, 200, { ok: true, path: `assets/${safeName}` });
      });
      writeStream.on("error", () => {
        sendJson(res, 500, { ok: false, error: "upload_failed" });
      });
      return;
    }
    if (req.method === "GET" && urlPath === "/api/admin/data") {
      sendJson(res, 200, readDb());
      return;
    }
    if (req.method === "PUT" && urlPath === "/api/admin/products") {
      readJsonBody(req).then(payload => {
        const db = readDb();
        db.products = (payload.products || []).slice(0, 15);
        writeDb(db);
        sendJson(res, 200, {ok: true, products: db.products});
      });
      return;
    }
    if (req.method === "PUT" && urlPath === "/api/admin/posts") {
      readJsonBody(req).then(payload => {
        const db = readDb();
        db.posts = (payload.posts || []).slice(0, 3);
        writeDb(db);
        sendJson(res, 200, {ok: true, posts: db.posts});
      });
      return;
    }
    if (req.method === "DELETE" && urlPath.startsWith("/api/admin/quotes/")) {
      const index = Number(urlPath.split("/").pop());
      const db = readDb();
      db.quotes = db.quotes.filter((_, i) => i !== index);
      writeDb(db);
      sendJson(res, 200, {ok: true, quotes: db.quotes});
      return;
    }
    if (req.method === "DELETE" && urlPath === "/api/admin/quotes") {
      const db = readDb();
      db.quotes = [];
      writeDb(db);
      sendJson(res, 200, {ok: true, quotes: []});
      return;
    }
    if (req.method === "POST" && urlPath === "/api/admin/reset") {
      writeDb(defaultData());
      sendJson(res, 200, {ok: true});
      return;
    }
    sendJson(res, 404, {ok: false, error: "not_found"});
    return;
  }
  if (req.method === "POST" && urlPath === "/admin/login") {
    readBody(req).then(body => {
      const params = new URLSearchParams(body);
      if (params.get("email") === adminEmail && params.get("password") === adminPassword) {
        const token = crypto.randomBytes(24).toString("hex");
        sessions.add(token);
        send(res, 302, "", {
          "Set-Cookie": `arsan_admin=${token}; HttpOnly; SameSite=Lax; Path=/`,
          "Location": "/admin"
        });
        return;
      }
      send(res, 302, "", {"Location": "/admin?error=1"});
    });
    return;
  }
  if (req.method === "POST" && urlPath === "/admin/logout") {
    const token = parseCookies(req.headers.cookie).arsan_admin;
    if (token) sessions.delete(token);
    send(res, 302, "", {
      "Set-Cookie": "arsan_admin=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0",
      "Location": "/admin"
    });
    return;
  }
  if (urlPath === "/") urlPath = "/index.html";
  if (isAdminPath(urlPath)) {
    const authed = isAuthed(req);
    if (!authed) {
      // Only serve login.html for HTML or root paths. Return 401 for JS/CSS assets.
      if (urlPath === "/admin" || urlPath === "/admin/" || urlPath.endsWith(".html")) {
        urlPath = "/admin/login.html";
      } else {
        res.writeHead(401, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
        res.end("Unauthorized");
        return;
      }
    } else if (urlPath === "/admin") {
      // Redirect /admin → /admin/ so directory index.html is served
      send(res, 302, "", {
        "Location": "/admin/",
        "Cache-Control": "no-store, no-cache, must-revalidate, private"
      });
      return;
    }
  }
  let filePath = path.normalize(path.join(root, urlPath));
  if (!filePath.startsWith(root)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  }
  fs.readFile(filePath, (err, body) => {
    if (err) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const headers = {
      "Content-Type": mime[ext] || "application/octet-stream"
    };
    // Disable caching for HTML pages and any admin-related requests
    if (ext === ".html" || isAdminPath(urlPath)) {
      headers["Cache-Control"] = "no-store, no-cache, must-revalidate, private";
    } else {
      // Allow caching for other public assets
      headers["Cache-Control"] = "public, max-age=3600";
    }
    res.writeHead(200, headers);
    res.end(body);
  });
}).listen(port, "127.0.0.1", () => {
  console.log(`http://127.0.0.1:${port}`);
});
