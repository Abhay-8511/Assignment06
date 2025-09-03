// router.js
// Handles routing for Laundry Pro

const fs = require("fs").promises;
const path = require("path");

const publicDir = path.join(__dirname, "public");

function getContentType(ext) {
  const map = {
    html: "text/html; charset=utf-8",
    css: "text/css; charset=utf-8",
    js: "application/javascript",
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    svg: "image/svg+xml",
  };
  return map[ext.toLowerCase()] || "application/octet-stream";
}

async function sendFile(res, filePath, status = 200) {
  const data = await fs.readFile(filePath);
  const ext = path.extname(filePath).slice(1);
  res.writeHead(status, { "Content-Type": getContentType(ext) });
  res.end(data);
}

async function handle(req, res) {
  let pathname = new URL(req.url, "http://localhost").pathname;
  if (pathname === "/") pathname = "/home";

  const routes = {
    "/home": "home.html",
    "/about": "about.html",
    "/contact": "contact.html",
    "/services": "services.html",
  };

  try {
    // If path matches known routes
    if (routes[pathname]) {
      const filePath = path.join(publicDir, routes[pathname]);
      return await sendFile(res, filePath, 200);
    }

    // If CSS requested
    if (pathname.endsWith(".css")) {
      const filePath = path.join(publicDir, pathname);
      return await sendFile(res, filePath, 200);
    }

    // Otherwise → Serve 404 page (safe guarantee)
    const notFoundFile = path.join(publicDir, "404.html");
    let html404 = "<h1>404 Not Found</h1>";
    try {
      const data = await fs.readFile(notFoundFile);
      html404 = data.toString();
    } catch (err) {
      console.warn("404.html missing, serving fallback text");
    }
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(html404);

  } catch (err) {
    console.error("Router error:", err);
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end("500 Internal Server Error");
  }
}

module.exports = { handle };
