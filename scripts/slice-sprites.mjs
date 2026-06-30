import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const source = 'public/assets/sprites/chemical-chaos-atlas-source.png';
const out = 'public/assets/sprites';
const names = [
  'water','salt','potion','hat','paper','hf','hydrogen','oxygen','crystal','boiler','hot-water','caution',
  'tier-easy','tier-standard','tier-medium','tier-difficult','tier-hard','tier-extreme',
  'tier-insane','product-salt','product-water','product-vapor','product-crystal','product-slime',
  'character-happy','character-sad','character-angry','character-surprised','character-curious','gear',
];

await mkdir(out, { recursive: true });
const input = sharp(source);
const meta = await input.metadata();
const cellW = Math.floor(meta.width / 6);
const cellH = Math.floor(meta.height / 5);

for (let index = 0; index < names.length; index += 1) {
  const inset = 20;
  const left = (index % 6) * cellW + inset;
  const top = Math.floor(index / 6) * cellH + inset;
  const { data, info } = await sharp(source)
    .extract({ left, top, width: cellW - inset * 2, height: cellH - inset * 2 })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const distance = Math.hypot(255 - data[i], data[i + 1], 255 - data[i + 2]);
    data[i + 3] = Math.max(0, Math.min(255, Math.round((distance - 18) * 5)));
  }
  await sharp(data, { raw: info }).modulate({ brightness: 1.08, saturation: 0.72 }).png().toFile(`${out}/${names[index]}.png`);
}
console.log(`Created ${names.length} sprites.`);

const girlSource = 'public/assets/sprites/character-girl-strip-source.png';
const girlNames = ['character-happy','character-sad','character-angry','character-surprised','character-curious'];
const girlMeta = await sharp(girlSource).metadata();
const girlCellW = Math.floor(girlMeta.width / 5);
for (let index = 0; index < girlNames.length; index += 1) {
  const inset = 12;
  const { data, info } = await sharp(girlSource)
    .extract({ left: index * girlCellW + inset, top: inset, width: girlCellW - inset * 2, height: girlMeta.height - inset * 2 })
    .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const distance = Math.hypot(255 - data[i], data[i + 1], 255 - data[i + 2]);
    data[i + 3] = Math.max(0, Math.min(255, Math.round((distance - 18) * 5)));
  }
  await sharp(data, { raw: info }).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(`${out}/${girlNames[index]}.png`);
}
console.log(`Created ${girlNames.length} hand-drawn girl expressions.`);

const expansionSource = 'public/assets/sprites/science-expansion-source.png';
const expansionRegions = [
  ['carbon',15,20,350,360], ['iron',350,35,410,345], ['copper',745,20,390,360],
  ['indicator',1115,15,315,370], ['catalyst',1415,20,260,360], ['magnesium',1665,20,305,360],
  ['product-rust',20,395,410,375], ['product-copper-oxide',425,395,410,375],
  ['product-carbon-dioxide',850,395,420,375], ['product-indicator',1275,390,400,385],
];
for (const [name,left,top,width,height] of expansionRegions) {
    const { data, info } = await sharp(expansionSource).extract({ left, top, width, height }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    for (let i = 0; i < data.length; i += 4) {
      const distance = Math.hypot(255 - data[i], data[i + 1], 255 - data[i + 2]);
      data[i + 3] = Math.max(0, Math.min(255, Math.round((distance - 18) * 5)));
    }
    await sharp(data, { raw: info }).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(`${out}/${name}.png`);
}
console.log('Created 10 science expansion sprites.');

const expansionTwoSource = 'public/assets/sprites/science-expansion-two-source.png';
const expansionTwoNames = ['nitrogen','sulfur','calcium','zinc','product-ammonia','product-sulfur-dioxide','product-calcium-carbonate','product-zinc-oxide'];
const expansionTwoMeta = await sharp(expansionTwoSource).metadata();
const expansionTwoCellW = Math.floor(expansionTwoMeta.width / 4);
const expansionTwoCellH = Math.floor(expansionTwoMeta.height / 2);
for (let index = 0; index < expansionTwoNames.length; index += 1) {
  const inset = 18; const column = index % 4; const row = Math.floor(index / 4);
  const { data, info } = await sharp(expansionTwoSource).extract({ left: column * expansionTwoCellW + inset, top: row * expansionTwoCellH + inset, width: expansionTwoCellW - inset * 2, height: expansionTwoCellH - inset * 2 }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const distance = Math.hypot(255 - data[i], data[i + 1], 255 - data[i + 2]);
    data[i + 3] = Math.max(0, Math.min(255, Math.round((distance - 18) * 5)));
  }
  await sharp(data, { raw: info }).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(`${out}/${expansionTwoNames[index]}.png`);
}
console.log('Created 8 additional science sprites.');
