/* Case study images: makes the smaller AVIF copies the pages serve (src/components/CaseImage.tsx), so they
 * don't go through Vercel's image optimizer (its allowance ran out on the live project, Dec 2026).
 *
 *   node scripts/make-image-copies.mjs           after adding or replacing a case study image
 *   node scripts/make-image-copies.mjs --all     makes every copy again
 *
 * The originals in public/images/work are never changed. Copies go to public/images/copies and are listed,
 * with each original's width, in src/content/imageCopies.json. Every copy is compared with its original at
 * the same size (SSIM) and saved at a higher quality until it is close enough. */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = "public/images/work";
const OUT = "public/images/copies";
const LIST = "src/content/imageCopies.json";
const WIDTHS = [384, 640, 828, 1200, 1920];
const QUALITY = [65, 72, 80, 88];
const CLOSE_ENOUGH = 0.985;
const all = process.argv.includes("--all");

/* the images the case study pages use: named in their content or components */
const text = ["src/content/caseStudies.ts", "src/components/work/AadhaarCase.tsx", "src/components/work/BialCase.tsx", "src/components/work/MomverseCase.tsx", "src/components/work/QuickplayCase.tsx", "src/components/work/ApolloCase.tsx", "src/components/work/AmazonNowCase.tsx"].map((f) => fs.readFileSync(f, "utf8")).join("\n");
const files = fs
  .readdirSync(ROOT, { recursive: true })
  .map(String)
  .filter((f) => /\.(webp|png|jpe?g)$/.test(f) && f.includes("/") && !f.startsWith("layers/") && !/-poster\./.test(f))
  .filter((f) => text.includes(path.basename(f)) || /^myaadhaar\/old-\d/.test(f))
  .sort();

const ssim = (a, b, w, h) => {
  let sum = 0, n = 0;
  for (let y = 0; y + 8 <= h; y += 8)
    for (let x = 0; x + 8 <= w; x += 8) {
      let ma = 0, mb = 0, aa = 0, bb = 0, ab = 0;
      for (let j = 0; j < 8; j++)
        for (let i = 0; i < 8; i++) {
          const k = (y + j) * w + x + i, p = a[k], q = b[k];
          ma += p; mb += q; aa += p * p; bb += q * q; ab += p * q;
        }
      ma /= 64; mb /= 64;
      sum += ((2 * ma * mb + 6.5) * (2 * (ab / 64 - ma * mb) + 58.5)) / ((ma * ma + mb * mb + 6.5) * (aa / 64 - ma * ma + bb / 64 - mb * mb + 58.5));
      n++;
    }
  return n ? sum / n : 1;
};
const grey = (b) => sharp(b).flatten({ background: "#fff" }).greyscale().raw().toBuffer();

const before = fs.existsSync(LIST) ? JSON.parse(fs.readFileSync(LIST, "utf8")) : {};
const list = {};
let made = 0, bytes = 0;
const low = [];
async function one(f) {
  const src = `${ROOT}/${f}`, key = `/images/work/${f}`, size = fs.statSync(src).size;
  const { width } = await sharp(src).metadata();
  const base = `${OUT}/${f.replace(/\.\w+$/, "")}`;
  /* an image already done: same file size and width as last time */
  if (!all && before[key]?.bytes === size && before[key].w === width) {
    list[key] = before[key];
    return;
  }
  const widths = WIDTHS.filter((w) => w < width);
  if (width <= 1920) widths.push(width);
  const kept = [];
  fs.mkdirSync(path.dirname(base), { recursive: true });
  for (const w of widths) {
    const ref = await sharp(src).resize({ width: w }).png().toBuffer();
    const m = await sharp(ref).metadata(), g = await grey(ref);
    let best, score;
    for (const quality of QUALITY) {
      best = await sharp(ref).avif({ quality, effort: 4, chromaSubsampling: "4:4:4" }).toBuffer();
      score = ssim(g, await grey(best), m.width, m.height);
      if (score >= CLOSE_ENOUGH) break;
    }
    /* no real saving over the original: the original serves instead */
    if (best.length > size * 0.92) continue;
    if (score < CLOSE_ENOUGH) low.push(`${f} ${w} ${(score * 100).toFixed(1)}`);
    fs.writeFileSync(`${base}-${w}.avif`, best);
    kept.push(w); made++;
  }
  list[key] = { w: width, bytes: size, copies: kept };
}
/* a few images at a time */
const queue = [...files];
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await one(queue.shift()); }));
for (const [k, v] of Object.entries(list)) for (const w of v.copies) bytes += fs.statSync(`${OUT}/${k.replace("/images/work/", "").replace(/\.\w+$/, "")}-${w}.avif`).size;
fs.writeFileSync(LIST, "{\n" + Object.entries(list).sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n") + "\n}\n");
console.log(`${files.length} images, ${made} copies made, ${(bytes / 1e6).toFixed(1)} MB of copies in all`);
if (low.length) console.log("below the quality line even at the top setting:", low.join(" | "));
