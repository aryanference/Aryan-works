/**
 * Generates public/og.png (1200x630 social card) with the profile photo.
 * Run: node scripts/gen-assets.cjs
 */
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "..", "public");
fs.mkdirSync(OUT, { recursive: true });

function ogSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#111216"/>
      <stop offset="1" stop-color="#1b1f2e"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <circle cx="1080" cy="100" r="240" fill="#6094ff" fill-opacity="0.18"/>
  <circle cx="90" cy="600" r="200" fill="#10b981" fill-opacity="0.14"/>
  <text x="400" y="255" font-family="Arial, Helvetica, sans-serif" font-size="68" font-weight="800" fill="#f3f4f6">Aryan Gahlot</text>
  <text x="400" y="316" font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="600" fill="#d1d5db">Product and growth, with an engineer&#39;s hands</text>
  <text x="400" y="378" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#9ca3af">Building AI products from the problem up — Neaural, Prodwic.</text>
  <text x="400" y="426" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" fill="#34d399">Open to product, growth and GTM roles</text>
</svg>`;
}

async function main() {
  const base = await sharp(Buffer.from(ogSvg()), { density: 72 })
    .resize(1200, 630)
    .png({ compressionLevel: 9 })
    .toBuffer();

  // Rounded square avatar for the card (falls back gracefully if missing).
  let pipeline = sharp(base);
  const avatarPath = path.join(OUT, "avatar.webp");
  if (fs.existsSync(avatarPath)) {
    const AV = 240;
    const rounded = await sharp(avatarPath)
      .resize(AV, AV, { fit: "cover", position: "attention" })
      .composite([
        {
          input: Buffer.from(
            `<svg width="${AV}" height="${AV}"><rect width="${AV}" height="${AV}" rx="48" fill="#fff"/></svg>`,
          ),
          blend: "dest-in",
        },
      ])
      .png()
      .toBuffer();
    pipeline = pipeline.composite([{ input: rounded, left: 96, top: 195 }]);
  }

  await pipeline.toFile(path.join(OUT, "og.png"));
  console.log("wrote public/og.png");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
