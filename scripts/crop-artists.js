const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const src = path.join(__dirname, 'artists-source.png');
const outDir = path.join(__dirname, '..', 'public', 'images', 'artists');

// Loose boxes around each rounded photo, then trim cream + name area
const crops = [
  { name: 'udit-narayan.jpg', left: 48, top: 50, width: 132, height: 112 },
  { name: 'govinda.jpg', left: 214, top: 50, width: 132, height: 112 },
  { name: 'maithili-thakur.jpg', left: 381, top: 50, width: 132, height: 112 },
  { name: 'kunj-bihari.jpg', left: 547, top: 50, width: 132, height: 112 },
  { name: 'madhav-rai.jpg', left: 36, top: 208, width: 108, height: 95 },
  { name: 'rambabu-jha.jpg', left: 171, top: 208, width: 108, height: 95 },
  { name: 'pushkar-bharati.jpg', left: 306, top: 208, width: 108, height: 95 },
  { name: 'dhaniklal-mandal.jpg', left: 441, top: 208, width: 108, height: 95 },
  { name: 'ranjana-jha.jpg', left: 576, top: 208, width: 108, height: 95 },
];

async function main() {
  const meta = await sharp(src).metadata();
  console.log('source', meta.width, meta.height);
  fs.mkdirSync(outDir, { recursive: true });

  for (const c of crops) {
    const left = Math.max(0, c.left);
    const top = Math.max(0, c.top);
    const width = Math.min(c.width, meta.width - left);
    const height = Math.min(c.height, meta.height - top);

    // First extract, then trim near-cream edges, then square center-crop
    const extracted = await sharp(src)
      .extract({ left, top, width, height })
      .trim({ background: { r: 245, g: 240, b: 230 }, threshold: 28 })
      .toBuffer({ resolveWithObject: true });

    await sharp(extracted.data)
      .resize(480, 480, { fit: 'cover', position: 'centre' })
      .jpeg({ quality: 92 })
      .toFile(path.join(outDir, c.name));

    console.log('ok', c.name, 'trimmed from', extracted.info.width, 'x', extracted.info.height);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
