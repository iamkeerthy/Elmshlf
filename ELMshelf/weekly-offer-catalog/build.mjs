import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const [, , sourcePath, outputPath] = process.argv;

if (!sourcePath || !outputPath) {
  console.error("Usage: node build.mjs <uploaded-html> <output-html>");
  process.exit(1);
}

const source = await readFile(sourcePath, "utf8");
const templatePath = new URL("./index.template.html", import.meta.url);
let template = await readFile(templatePath, "utf8");

const embeddedImages = [...source.matchAll(/<img\s+src="(data:image\/[^"]+)"/gi)].map((match) => match[1]);

if (embeddedImages.length < 9) {
  throw new Error(`Expected at least 9 embedded images in the uploaded catalog, found ${embeddedImages.length}.`);
}

const replacements = {
  __IMG_LOGO__: embeddedImages[0],
  __IMG_RGB_DIAMOND__: embeddedImages[1],
  __IMG_WIND_MILL__: embeddedImages[2],
  __IMG_FLOWER_HOLDER__: embeddedImages[3],
  __IMG_NEWSPAPER_STAND__: embeddedImages[4],
  __IMG_BASKET_50L__: embeddedImages[5],
  __IMG_BASKET_20L__: embeddedImages[6],
  __IMG_GUM_RACK__: embeddedImages[7],
  __IMG_RGB_LINEAR__: embeddedImages[8],
};

for (const [placeholder, image] of Object.entries(replacements)) {
  template = template.replaceAll(placeholder, image);
}

const unresolved = template.match(/__IMG_[A-Z0-9_]+__/g);
if (unresolved) {
  throw new Error(`Unresolved image placeholders: ${[...new Set(unresolved)].join(", ")}`);
}

await mkdir(path.dirname(outputPath), { recursive: true });
await writeFile(outputPath, template, "utf8");

console.log(`Built ${outputPath}`);
console.log(`Reused ${Object.keys(replacements).length} embedded images from the uploaded design.`);
