// Prebacuje stare slike i video snimke u strukturu nove aplikacije. Originali se ne menjaju.
//   node scripts/migracija/slike.mjs <folder sa starim slikama> [<folder sa starim videima>]
// Za svako ime X nastaju X-thumb.webp (300), X-medium.webp (800) i X-original.webp (1600).
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";
import ffmpeg from "fluent-ffmpeg";
import ffmpegStatic from "ffmpeg-static";

ffmpeg.setFfmpegPath(ffmpegStatic);
const here = path.dirname(fileURLToPath(import.meta.url));
const publicDir = process.env.UPLOAD_PUBLIC_PATH || path.join(here, "..", "..", "src", "public");
const [imagesFrom, videosFrom] = process.argv.slice(2);
if (!imagesFrom) { console.error("Upotreba: node scripts/migracija/slike.mjs <folder slika> [<folder videa>]"); process.exit(1); }
const media = JSON.parse(fs.readFileSync(path.join(here, "podaci", "mediji.json"), "utf8"));

const key = (s) => s.toLowerCase().replace(/\s+/g, "_");
function index(dir) {
  const map = new Map();
  for (const entry of fs.readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (entry.isFile()) map.set(key(entry.name), path.join(entry.parentPath, entry.name));
  }
  return map;
}
const missing = [];

const images = index(imagesFrom);
const imageOut = path.join(publicDir, "images", "products");
fs.mkdirSync(imageOut, { recursive: true });
const stem = new Map(); // old stem -> best source file
for (const [name, file] of images) {
  const m = name.match(/^(.*?)(-(400|800|1200))?\.(webp|jpe?g|png|avif)$/);
  if (!m) continue;
  // widest copy wins: the file without a size suffix, then 1200, 800, 400
  const rank = m[3] ? Number(m[3]) : 9999;
  if (!stem.has(m[1]) || stem.get(m[1]).rank < rank) stem.set(m[1], { file, rank });
}
let done = 0;
for (const name of Object.keys(media.slike)) {
  const source = stem.get(key(name));
  if (!source) { missing.push(media.slike[name]); continue; }
  for (const [suffix, width] of [["thumb", 300], ["medium", 800], ["original", 1600]]) {
    await sharp(source.file).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 82 })
      .toFile(path.join(imageOut, `${name}-${suffix}.webp`));
  }
  done++;
}
console.log(`Slike: ${done}/${Object.keys(media.slike).length}`);

if (videosFrom) {
  const videos = index(videosFrom);
  const videoOut = path.join(publicDir, "videos");
  fs.mkdirSync(path.join(videoOut, "thumbnails"), { recursive: true });
  const run = (cmd, target) => new Promise((ok, fail) => cmd.on("end", ok).on("error", fail).save(target));
  let count = 0;
  for (const [name, oldFile] of Object.entries(media.videi)) {
    const source = videos.get(key(oldFile));
    if (!source) { missing.push(oldFile); continue; }
    const target = path.join(videoOut, `${name}.mp4`);
    // .mov and .mp4 alike are re-encoded to H.264, which every browser plays
    console.log(`  ${oldFile} -> ${name}.mp4`);
    const encode = ffmpeg(source).outputOptions(["-c:v libx264", "-crf 24", "-preset medium", "-pix_fmt yuv420p", "-vf scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:a aac", "-movflags +faststart"]);
    await run(encode, target);
    // plain "-frames:v 1" instead of .screenshots(), which needs ffprobe (not part of ffmpeg-static)
    await run(ffmpeg(target).outputOptions(["-frames:v 1", "-vf scale=320:-2"]), path.join(videoOut, "thumbnails", `${name}-thumb.webp`));
    count++;
  }
  console.log(`Videi: ${count}/${Object.keys(media.videi).length}`);
}
if (missing.length) console.log(`Nedostaje (${missing.length}):\n  ${missing.join("\n  ")}`);
