/**
 * Otimização de imagens do site (passos 6 e 7 — performance).
 *
 * Executar com:  node scripts/optimize-images.cjs
 *
 * Gera os ficheiros OTIMIZADOS em `public/img/` (nomes novos), para nunca
 * sobrescrever os originais — depois basta atualizar as referências no
 * código (ver `src/lib/images.ts` e os ficheiros de dados).
 *
 * O que faz:
 *  - redimensiona as fotos de portfolio/serviços (2688px -> 1600px) e recomprime
 *  - redimensiona `eletrica.jpg` (7008px / 2.7MB -> 1920px) e converte AVIF -> WebP
 *  - gera `hero-poster.webp` (poster do vídeo do hero)
 *  - gera `og-image.jpg` (preview para redes sociais)
 *  - gera os ícones PNG (favicon-32, apple-touch-icon, icon-512) a partir do SVG
 */
const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");

const PUBLIC = path.join(__dirname, "..", "public");
const OUT = path.join(PUBLIC, "img");

const BRAND_NAVY = "#092451";
const BRAND_YELLOW = "#FFC928";

/** SVG do símbolo da marca (mesmo desenho usado em BrandMark.astro). */
function brandMarkSvg(size) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 36 36">
  <rect width="36" height="36" rx="8" fill="${BRAND_NAVY}"/>
  <path d="M7 18L18 9L29 18" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <circle cx="24" cy="11" r="3" fill="${BRAND_YELLOW}"/>
  <path d="M19 15L14.5 21.5H18.5L17 27L21.5 20.5H17.5L19 15Z" fill="${BRAND_YELLOW}"/>
</svg>`;
}

const kb = (bytes) => `${Math.round(bytes / 1024)}KB`;

async function report(label, dest, before) {
  const { size } = await sharp(dest).metadata();
  const delta = before ? `${kb(before)} -> ${kb(size)}` : kb(size);
  console.log(`  ${label.padEnd(30)} ${delta}`);
}

async function run() {
  fs.mkdirSync(OUT, { recursive: true });
  console.log("Relatório de otimização:\n");

  // ---------------------------------------------------------------- ícones
  const iconSvg = Buffer.from(brandMarkSvg(512));
  await sharp(iconSvg).png().toFile(path.join(PUBLIC, "logo-icon.png"));
  await sharp(iconSvg).resize(32, 32).png().toFile(path.join(PUBLIC, "favicon-32.png"));
  await sharp(iconSvg).resize(180, 180).png().toFile(path.join(PUBLIC, "apple-touch-icon.png"));
  await sharp(iconSvg).resize(512, 512).png().toFile(path.join(PUBLIC, "icon-512.png"));
  console.log("  ícones PNG                    logo-icon / favicon-32 / apple-touch-icon / icon-512");

  // ------------------------------------------------- logo (JSON-LD + schema)
  const logoSrc = path.join(PUBLIC, "logo.webp");
  if (fs.existsSync(logoSrc)) {
    await sharp(logoSrc)
      .resize({ width: 640, withoutEnlargement: true })
      .webp({ quality: 88 })
      .toFile(path.join(OUT, "logo.webp"));
    await report("logo.webp", path.join(OUT, "logo.webp"), (await sharp(logoSrc).metadata()).size);
  }

  // ------------------------------------------------------- fotos de portfolio
  const portfolioPhotos = [
    "eletrica-quadro.webp",
    "eletrica-escritorio.webp",
    "eletrica-industrial.webp",
    "solar-casa.webp",
    "solar-teto.webp",
    "solar-inversor.webp",
    "avac-split.webp",
    "avac-preventiva.webp",
    "avac-cassete.webp",
    "pintura-interior.webp",
    "pintura-fachada.webp",
    "pintura-escritorio.webp",
  ];
  for (const file of portfolioPhotos) {
    const src = path.join(PUBLIC, file);
    if (!fs.existsSync(src)) continue;
    const before = (await sharp(src).metadata()).size;
    const dest = path.join(OUT, file);
    await sharp(src)
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 78, effort: 6 })
      .toFile(dest);
    await report(file, dest, before);
  }

  // ----------------------------------------------- hero e imagens de serviço
  const jpegJobs = [
    { file: "eletrica.jpg", width: 1920, quality: 82 },
    { file: "fotovoltaica-telhado.jpg", width: 1024, quality: 82 },
  ];
  for (const job of jpegJobs) {
    const src = path.join(PUBLIC, job.file);
    if (!fs.existsSync(src)) continue;
    const before = (await sharp(src).metadata()).size;
    const dest = path.join(OUT, job.file);
    await sharp(src)
      .resize({ width: job.width, withoutEnlargement: true })
      .jpeg({ quality: job.quality, mozjpeg: true, progressive: true })
      .toFile(dest);
    await report(job.file, dest, before);
  }

  // ------------------------------------------- AVIF -> WebP (compatibilidade)
  const avifJobs = [
    { from: "AVAC.avif", to: "AVAC.webp" },
    { from: "pintura.avif", to: "pintura.webp" },
  ];
  for (const job of avifJobs) {
    const src = path.join(PUBLIC, job.from);
    if (!fs.existsSync(src)) continue;
    const before = (await sharp(src).metadata()).size;
    const dest = path.join(OUT, job.to);
    await sharp(src)
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 80, effort: 6 })
      .toFile(dest);
    await report(`${job.from} -> ${job.to}`, dest, before);
  }

  // ------------------------------------------------- poster do vídeo do hero
  const posterSource = path.join(OUT, "eletrica-industrial.webp");
  if (fs.existsSync(posterSource)) {
    const overlay = Buffer.from(
      `<svg width="1920" height="1080" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="rgb(9 36 81)" stop-opacity="0.92"/>
            <stop offset="55%" stop-color="rgb(9 36 81)" stop-opacity="0.70"/>
            <stop offset="100%" stop-color="rgb(9 36 81)" stop-opacity="0.42"/>
          </linearGradient>
          <linearGradient id="v" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stop-color="rgb(9 36 81)" stop-opacity="0.75"/>
            <stop offset="45%" stop-color="rgb(9 36 81)" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <rect width="1920" height="1080" fill="url(#g)"/>
        <rect width="1920" height="1080" fill="url(#v)"/>
      </svg>`
    );
    const dest = path.join(PUBLIC, "hero-poster.webp");
    await sharp(posterSource)
      .resize(1920, 1080, { fit: "cover", position: "centre" })
      .composite([{ input: overlay, blend: "over" }])
      .webp({ quality: 72, effort: 6 })
      .toFile(dest);
    await report("hero-poster.webp", dest);
  }

  // ----------------------------------------------- og-image (redes sociais)
  const logoPath = path.join(OUT, "logo.webp");
  if (fs.existsSync(logoPath)) {
    const logoBuf = await sharp(logoPath)
      .resize({ width: 720, withoutEnlargement: true })
      .toBuffer();
    const logoMeta = await sharp(logoBuf).metadata();
    const canvas = Buffer.from(
      `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <rect width="1200" height="630" fill="${BRAND_NAVY}"/>
        <rect x="0" y="0" width="1200" height="10" fill="${BRAND_YELLOW}"/>
        <rect x="0" y="620" width="1200" height="10" fill="${BRAND_YELLOW}"/>
      </svg>`
    );
    const dest = path.join(PUBLIC, "og-image.jpg");
    await sharp(canvas)
      .composite([
        {
          input: logoBuf,
          left: Math.round((1200 - logoMeta.width) / 2),
          top: Math.round((630 - logoMeta.height) / 2),
        },
      ])
      .jpeg({ quality: 88, mozjpeg: true, progressive: true })
      .toFile(dest);
    await report("og-image.jpg", dest);
  }

  // ------------------------------------------- capa do Google Business Profile
  // Requisitos do GBP: 1200x717 px (16:9), sem texto perto das margens.
  const logoPath2 = path.join(OUT, "logo.webp");
  if (fs.existsSync(logoPath2)) {
    const logoBuf = await sharp(logoPath2)
      .resize({ width: 620, withoutEnlargement: true })
      .toBuffer();
    const logoMeta = await sharp(logoBuf).metadata();
    const canvas = Buffer.from(
      `<svg width="1200" height="717" xmlns="http://www.w3.org/2000/svg">
        <rect width="1200" height="717" fill="${BRAND_NAVY}"/>
        <rect x="0" y="0" width="1200" height="12" fill="${BRAND_YELLOW}"/>
        <rect x="0" y="705" width="1200" height="12" fill="${BRAND_YELLOW}"/>
      </svg>`
    );
    const dest = path.join(PUBLIC, "gbp-cover.jpg");
    await sharp(canvas)
      .composite([
        {
          input: logoBuf,
          left: Math.round((1200 - logoMeta.width) / 2),
          top: Math.round((717 - logoMeta.height) / 2),
        },
      ])
      .jpeg({ quality: 90, mozjpeg: true, progressive: true })
      .toFile(dest);
    await report("gbp-cover.jpg", dest);
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
