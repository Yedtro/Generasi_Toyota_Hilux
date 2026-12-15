const fs = require("fs");
const path = require("path");

const GALLERY_DIR = path.join(__dirname, "assets", "gallery");
const VIDEO_DIR = path.join(__dirname, "assets", "video");
const GENERATION_COUNT = 8;

const PHOTO_PATTERN = /\.(jpe?g|png|webp)$/i;
const VIDEO_PATTERN = /\.(mp4|webm|m4v|ogv|mov)$/i;

const byNaturalName = (a, b) =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

function readDirectory(dir) {
  try {
    return fs.readdirSync(dir);
  } catch (_) {
    return [];
  }
}

// Foto jpg/png/webp didahulukan; .svg (foto contoh) hanya dipakai bila tidak ada foto lain.
function pickPhotos(files) {
  const rasters = files.filter((file) => PHOTO_PATTERN.test(file)).sort(byNaturalName);
  return rasters.length ? rasters : files.filter((file) => /\.svg$/i.test(file)).sort(byNaturalName);
}

function pickVideos(files) {
  return files.filter((file) => VIDEO_PATTERN.test(file)).sort(byNaturalName);
}

const photos = {};
const videos = {};

for (let generation = 1; generation <= GENERATION_COUNT; generation++) {
  const id = String(generation).padStart(2, "0");

  photos[id] = pickPhotos(readDirectory(path.join(GALLERY_DIR, `generation-${id}`)));
  videos[id] = pickVideos(readDirectory(path.join(VIDEO_DIR, `generation-${id}`)));

  console.log(`generation-${id}: ${photos[id].length} foto, ${videos[id].length} video`);
}

const manifest = [
  "// Dibuat otomatis oleh update-gallery.js. Jangan diedit manual.",
  `window.GALLERY_MANIFEST = ${JSON.stringify(photos, null, 2)};`,
  `window.VIDEO_MANIFEST = ${JSON.stringify(videos, null, 2)};`,
  "",
].join("\n");

fs.mkdirSync(GALLERY_DIR, { recursive: true });
fs.writeFileSync(path.join(GALLERY_DIR, "manifest.js"), manifest);
console.log("Selesai: assets/gallery/manifest.js diperbarui.");
