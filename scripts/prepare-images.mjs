import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const rawDir = path.join(root, "scripts", ".tmp", "raw");
const modelsDir = path.join(root, "scripts", ".tmp", "models");

const outHero = path.join(root, "public", "images", "hero");
const outProducts = path.join(root, "public", "images", "products");
const outProjects = path.join(root, "public", "images", "projects");
const outPosters = path.join(root, "public", "posters");

for (const dir of [outHero, outProducts, outProjects, outPosters]) {
  fs.mkdirSync(dir, { recursive: true });
}

const photoTasks = [
  // Hero & Sobre
  { src: path.join(rawDir, "hero-main.jpg"), dest: path.join(outHero, "viveiro-flores.jpg"), maxW: 1600 },
  { src: path.join(rawDir, "sobre-viveiro.jpg"), dest: path.join(outHero, "estufa-suspensa.jpg"), maxW: 1600 },

  // Products
  { src: path.join(rawDir, "prod-anturio.jpg"), dest: path.join(outProducts, "anturio.jpg"), maxW: 1200 },
  { src: path.join(rawDir, "prod-anturio-2.jpg"), dest: path.join(outProducts, "anturio-detalhe.jpg"), maxW: 1200 },
  { src: path.join(rawDir, "prod-primavera.jpg"), dest: path.join(outProducts, "primavera.jpg"), maxW: 1200 },
  { src: path.join(rawDir, "proj-3.jpg"), dest: path.join(outProducts, "primavera-detalhe.jpg"), maxW: 1200 },
  { src: path.join(rawDir, "prod-pachira.jpg"), dest: path.join(outProducts, "pachira.jpg"), maxW: 1200 },
  { src: path.join(rawDir, "prod-frutifera.jpg"), dest: path.join(outProducts, "frutifera-citrica.jpg"), maxW: 1200 },
  { src: path.join(rawDir, "prod-calathea.jpg"), dest: path.join(outProducts, "aglaonema.jpg"), maxW: 1200 },
  { src: path.join(rawDir, "prod-rafis.jpg"), dest: path.join(outProducts, "palmeira-leque.jpg"), maxW: 1200 },
  { src: path.join(rawDir, "prod-areca.jpg"), dest: path.join(outProducts, "areca.jpg"), maxW: 1200 },
  { src: path.join(rawDir, "prod-ipe.jpg"), dest: path.join(outProducts, "trombeteira.jpg"), maxW: 1200 },
  { src: path.join(rawDir, "prod-moreia.jpg"), dest: path.join(outProducts, "tuia-dourada.jpg"), maxW: 1200 },
  { src: path.join(rawDir, "prod-vaso-ceramica.jpg"), dest: path.join(outProducts, "vaso-barro.jpg"), maxW: 1200 },
  { src: path.join(rawDir, "prod-vaso-ceramica-alt.jpg"), dest: path.join(outProducts, "vaso-ceramica.jpg"), maxW: 1200 },
  { src: path.join(rawDir, "prod-substrato.jpg"), dest: path.join(outProducts, "substrato.jpg"), maxW: 1200 },
  { src: path.join(rawDir, "prod-casca-pinus.jpg"), dest: path.join(outProducts, "cobertura-solo.jpg"), maxW: 1200 },
  { src: path.join(rawDir, "prod-tesoura.jpg"), dest: path.join(outProducts, "ferramentas-poda.jpg"), maxW: 1200 },
  { src: path.join(rawDir, "prod-regador.jpg"), dest: path.join(outProducts, "regador.jpg"), maxW: 1200 },

  // Projects
  { src: path.join(rawDir, "proj-1.jpg"), dest: path.join(outProjects, "caminho-pedras.jpg"), maxW: 1400 },
  { src: path.join(rawDir, "proj-2.jpg"), dest: path.join(outProjects, "varanda-samambaia.jpg"), maxW: 1400 },
  { src: path.join(rawDir, "prod-buxinho.jpg"), dest: path.join(outProjects, "topiaria-jardim.jpg"), maxW: 1400 },
  { src: path.join(rawDir, "proj-4.jpg"), dest: path.join(outProjects, "vasos-terracota.jpg"), maxW: 1400 },
  { src: path.join(rawDir, "proj-5.jpg"), dest: path.join(outProjects, "cerca-viva-residencial.jpg"), maxW: 1400 },
];

const dimensions = {};

for (const task of photoTasks) {
  const info = await sharp(task.src)
    .rotate()
    .resize({ width: task.maxW, withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(task.dest);
  const rel = "/" + path.relative(path.join(root, "public"), task.dest).replaceAll("\\", "/");
  dimensions[rel] = { width: info.width, height: info.height, bytes: info.size };
}

// Posters & Calathea primary product image from Poly Haven transparent strips
const specimenCrops = [
  {
    id: "anthurium_botany_01",
    leftFrac: 0,
    widthFrac: 0.34,
    posterDest: path.join(outPosters, "anthurium_botany_01.webp"),
  },
  {
    id: "calathea_orbifolia_01",
    leftFrac: 0,
    widthFrac: 0.28,
    posterDest: path.join(outPosters, "calathea_orbifolia_01.webp"),
    productDest: path.join(outProducts, "calathea-orbifolia.jpg"),
  },
  {
    id: "pachira_aquatica_01",
    leftFrac: 0,
    widthFrac: 0.14,
    posterDest: path.join(outPosters, "pachira_aquatica_01.webp"),
  },
];

for (const spec of specimenCrops) {
  const srcPath = path.join(modelsDir, `${spec.id}-primary.png`);
  const meta = await sharp(srcPath).metadata();
  const cropLeft = Math.floor((meta.width ?? 1000) * spec.leftFrac);
  const cropWidth = Math.floor((meta.width ?? 1000) * spec.widthFrac);
  const cropHeight = meta.height ?? 1000;

  const extracted = await sharp(srcPath)
    .extract({ left: cropLeft, top: 0, width: cropWidth, height: cropHeight })
    .toBuffer();

  const trimmed = await sharp(extracted)
    .trim()
    .resize({ width: 720, height: 900, fit: "inside", withoutEnlargement: true })
    .toBuffer();

  const canvas = sharp({
    create: {
      width: 800,
      height: 1000,
      channels: 4,
      background: { r: 237, g: 229, b: 214, alpha: 1 },
    },
  }).composite([{ input: trimmed, gravity: "center" }]);

  await canvas.clone().webp({ quality: 84 }).toFile(spec.posterDest);

  if (spec.productDest) {
    const info = await canvas
      .clone()
      .flatten({ background: { r: 237, g: 229, b: 214 } })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(spec.productDest);
    const rel = "/" + path.relative(path.join(root, "public"), spec.productDest).replaceAll("\\", "/");
    dimensions[rel] = { width: info.width, height: info.height, bytes: info.size };
  }
}

// OpenGraph image 1200x630
await sharp(path.join(rawDir, "hero-main.jpg"))
  .rotate()
  .resize(1200, 630, { fit: "cover", position: "center" })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(root, "app", "opengraph-image.jpg"));

fs.writeFileSync(
  path.join(root, "app", "opengraph-image.alt.txt"),
  "Flores tropicais e folhagens sob a estufa da Recanto Garden\n",
  "utf8"
);

fs.writeFileSync(
  path.join(root, "scripts", ".tmp", "image-dimensions.json"),
  JSON.stringify(dimensions, null, 2),
  "utf8"
);

console.log(`Processed ${Object.keys(dimensions).length} images + 3 posters + opengraph-image.jpg`);
