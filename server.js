const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const PLAYLIST_DIR = path.join(ROOT, "assets", "playlist");
const GALLERY_DIR = path.join(ROOT, "assets", "gallery");
const VIDEO_DIR = path.join(ROOT, "assets", "video");

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "127.0.0.1"; // hanya bisa diakses dari komputer ini
const MAX_UPLOAD_BYTES = 100 * 1024 * 1024; // 100 MB per lagu

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".mp4": "video/mp4",
  ".m4v": "video/mp4",
  ".webm": "video/webm",
  ".ogv": "video/ogg",
  ".mov": "video/quicktime",
};

const PHOTO_PATTERN = /\.(jpe?g|png|webp)$/i;
const VIDEO_PATTERN = /\.(mp4|webm|m4v|ogv|mov)$/i;

const byNaturalName = (a, b) =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

/* ---------- Respons ---------- */

function sendJson(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(data));
}

function sendStatus(res, status, message) {
  res.writeHead(status);
  res.end(message);
}

/* ---------- Daftar file ---------- */

const prettyName = (fileName) => fileName.replace(/\.mp3$/i, "").replace(/[-_]+/g, " ").trim();

function readDirectory(dir) {
  try {
    return fs.readdirSync(dir);
  } catch (_) {
    return [];
  }
}

// Semua .mp3 di assets/playlist, dari yang paling lama sampai yang terbaru.
function listTracks() {
  fs.mkdirSync(PLAYLIST_DIR, { recursive: true });
  return fs
    .readdirSync(PLAYLIST_DIR)
    .filter((file) => /\.mp3$/i.test(file))
    .map((file) => ({ file, modified: fs.statSync(path.join(PLAYLIST_DIR, file)).mtimeMs }))
    .sort((a, b) => a.modified - b.modified || a.file.localeCompare(b.file))
    .map(({ file }) => ({
      src: `assets/playlist/${encodeURIComponent(file)}`,
      name: prettyName(file),
    }));
}

// Foto di assets/gallery/generation-0N/. File .svg (foto contoh) dipakai hanya bila
// tidak ada foto jpg/png/webp.
function listPhotos(generation) {
  const files = readDirectory(path.join(GALLERY_DIR, `generation-${generation}`));
  let pictures = files.filter((file) => PHOTO_PATTERN.test(file)).sort(byNaturalName);
  if (!pictures.length) pictures = files.filter((file) => /\.svg$/i.test(file)).sort(byNaturalName);

  return pictures.map((file) => ({
    src: `assets/gallery/generation-${generation}/${encodeURIComponent(file)}`,
    name: file,
  }));
}

// Video di assets/video/generation-0N/.
function listVideos(generation) {
  const files = readDirectory(path.join(VIDEO_DIR, `generation-${generation}`));
  return files
    .filter((file) => VIDEO_PATTERN.test(file))
    .sort(byNaturalName)
    .map((file) => ({
      src: `assets/video/generation-${generation}/${encodeURIComponent(file)}`,
      name: file,
    }));
}

// Parameter ?generation=1..99 diubah menjadi "01".."99"; null bila tidak valid.
function readGenerationParam(url) {
  const value = url.searchParams.get("generation") || "";
  return /^\d{1,2}$/.test(value) ? value.padStart(2, "0") : null;
}

/* ---------- Unggah lagu ---------- */

function safeFileName(rawName) {
  const withoutExtension = path.basename(String(rawName || "lagu")).replace(/\.[^.]+$/, "");
  const cleaned = withoutExtension
    .replace(/[^\p{L}\p{N} ._()-]+/gu, "")
    .replace(/^\.+/, "")
    .trim()
    .slice(0, 80);
  return `${cleaned || "lagu"}.mp3`;
}

// Bila nama sudah ada, tambahkan -1, -2, dst.
function uniqueFileName(fileName) {
  const base = fileName.replace(/\.mp3$/i, "");
  let candidate = fileName;
  let counter = 0;
  while (fs.existsSync(path.join(PLAYLIST_DIR, candidate))) {
    candidate = `${base}-${++counter}.mp3`;
  }
  return candidate;
}

// Pemeriksaan ringan: MP3 diawali tag "ID3" atau frame sync (0xFF 0xEx).
function looksLikeMp3(buffer) {
  if (buffer.length < 128) return false;
  const hasId3Tag = buffer[0] === 0x49 && buffer[1] === 0x44 && buffer[2] === 0x33;
  const hasFrameSync = buffer[0] === 0xff && (buffer[1] & 0xe0) === 0xe0;
  return hasId3Tag || hasFrameSync;
}

// Tolak permintaan dari situs lain: Origin harus sama dengan host server ini.
function isSameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    return new URL(origin).host === req.headers.host;
  } catch (_) {
    return false;
  }
}

function handleUpload(req, res, url) {
  if (!isSameOrigin(req)) return sendJson(res, 403, { error: "Origin tidak diizinkan" });

  const chunks = [];
  let received = 0;
  let aborted = false;

  req.on("data", (chunk) => {
    if (aborted) return;
    received += chunk.length;
    if (received > MAX_UPLOAD_BYTES) {
      aborted = true;
      sendJson(res, 413, { error: "File terlalu besar (maks 100 MB)" });
      req.destroy();
      return;
    }
    chunks.push(chunk);
  });

  req.on("end", () => {
    if (aborted) return;

    const buffer = Buffer.concat(chunks);
    if (!looksLikeMp3(buffer)) return sendJson(res, 400, { error: "File bukan MP3 yang valid" });

    try {
      fs.mkdirSync(PLAYLIST_DIR, { recursive: true });
      const fileName = uniqueFileName(safeFileName(url.searchParams.get("name")));
      fs.writeFileSync(path.join(PLAYLIST_DIR, fileName), buffer);
      console.log("Lagu disimpan:", fileName);

      sendJson(res, 201, {
        src: `assets/playlist/${encodeURIComponent(fileName)}`,
        name: prettyName(fileName),
      });
    } catch (error) {
      console.error(error);
      sendJson(res, 500, { error: "Gagal menyimpan file" });
    }
  });
}

/* ---------- Berkas statis ---------- */

// Mengurai header "Range: bytes=a-b" (juga "bytes=-n" untuk n byte terakhir).
// Mengembalikan { start, end } atau null bila rentang tidak dapat dipenuhi.
function parseRange(header, size) {
  const match = /bytes=(\d*)-(\d*)/.exec(header);
  if (!match) return undefined;

  const [, from, to] = match;
  let start;
  let end;

  if (from === "" && to !== "") {
    start = Math.max(0, size - parseInt(to, 10));
    end = size - 1;
  } else {
    start = parseInt(from || "0", 10);
    end = to ? Math.min(parseInt(to, 10), size - 1) : size - 1;
  }

  return start > end || start >= size ? null : { start, end };
}

function serveStatic(req, res, pathname) {
  let relativePath;
  try {
    relativePath = decodeURIComponent(pathname);
  } catch (_) {
    return sendStatus(res, 400, "Bad request");
  }
  if (relativePath.endsWith("/")) relativePath += "index.html";

  const filePath = path.normalize(path.join(ROOT, relativePath));
  const fileName = path.basename(filePath);
  const outsideRoot = !filePath.startsWith(ROOT + path.sep);
  if (outsideRoot || fileName === "server.js" || fileName.startsWith(".")) {
    return sendStatus(res, 403, "Forbidden");
  }

  fs.stat(filePath, (error, stat) => {
    if (error || !stat.isFile()) return sendStatus(res, 404, "Not found");

    const contentType = MIME_TYPES[path.extname(filePath).toLowerCase()] || "application/octet-stream";
    const range = req.headers.range ? parseRange(req.headers.range, stat.size) : undefined;

    // Dukungan Range agar audio dan video bisa di-seek.
    if (range === null) {
      res.writeHead(416, { "Content-Range": `bytes */${stat.size}` });
      return res.end();
    }
    if (range) {
      res.writeHead(206, {
        "Content-Type": contentType,
        "Accept-Ranges": "bytes",
        "Content-Range": `bytes ${range.start}-${range.end}/${stat.size}`,
        "Content-Length": range.end - range.start + 1,
      });
      return fs.createReadStream(filePath, range).pipe(res);
    }

    res.writeHead(200, {
      "Content-Type": contentType,
      "Content-Length": stat.size,
      "Accept-Ranges": "bytes",
    });
    fs.createReadStream(filePath).pipe(res);
  });
}

/* ---------- Routing ---------- */

function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (url.pathname === "/api/gallery" && req.method === "GET") {
    const generation = readGenerationParam(url);
    return generation
      ? sendJson(res, 200, { photos: listPhotos(generation) })
      : sendJson(res, 400, { error: "Parameter generation tidak valid" });
  }

  if (url.pathname === "/api/video" && req.method === "GET") {
    const generation = readGenerationParam(url);
    return generation
      ? sendJson(res, 200, { videos: listVideos(generation) })
      : sendJson(res, 400, { error: "Parameter generation tidak valid" });
  }

  if (url.pathname === "/api/playlist") {
    if (req.method === "GET") return sendJson(res, 200, { tracks: listTracks() });
    if (req.method === "POST") return handleUpload(req, res, url);
    return sendStatus(res, 405);
  }

  if (req.method !== "GET" && req.method !== "HEAD") return sendStatus(res, 405);
  serveStatic(req, res, url.pathname);
}

http.createServer(handleRequest).listen(PORT, HOST, () => {
  const displayHost = HOST === "127.0.0.1" ? "localhost" : HOST;
  console.log(`Hilux Heritage berjalan di http://${displayHost}:${PORT}`);
  console.log(`Lagu tambahan akan disimpan di: ${PLAYLIST_DIR}`);
});
