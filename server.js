const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");

const PORT = Number(process.env.PORT) || 4173;
const HOST = "0.0.0.0";
const ROOT = __dirname;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".jpe": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function getLanUrls() {
  const urls = [];
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const info of nets[name] || []) {
      if (info.family === "IPv4" && !info.internal) {
        urls.push({ name, url: `http://${info.address}:${PORT}` });
      }
    }
  }
  return urls;
}

const server = http.createServer((req, res) => {
  const rawPath = (req.url || "/").split("?")[0];
  let decodedPath = "/";
  try {
    decodedPath = decodeURIComponent(rawPath);
  } catch {
    res.writeHead(400);
    return res.end("Bad request");
  }

  if (decodedPath === "/") {
    decodedPath = "/index.html";
  }

  const safeRel = path.normalize(decodedPath).replace(/^(\.\.[/\\])+/, "").replace(/^[/\\]+/, "");
  const filePath = path.join(ROOT, safeRel);

  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("File tidak ditemukan");
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      "Content-Length": stat.size,
      "Cache-Control": "no-cache",
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Server Atra berjalan di PC: http://localhost:${PORT}`);
  const lan = getLanUrls();
  if (lan.length) {
    console.log("Akses dari HP (Android / iPhone) di Wi-Fi yang sama:");
    for (const entry of lan) {
      console.log(`  - [${entry.name}] ${entry.url}`);
    }
  } else {
    console.log("Tidak ada IP LAN terdeteksi. Pastikan terhubung ke Wi-Fi/hotspot.");
  }
});
