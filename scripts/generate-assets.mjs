/**
 * Builds the Kilarix brand files (run with: npm run assets).
 * Mark: an ink K monogram with a small play triangle on a gold rounded tile.
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

const C = { ink: '#1c1014', panel2: '#382630', gold: '#f0b429', blue: '#a8c8e0', text: '#f5ece8', muted: '#b8a39d' };
const FONT = 'Lexend, Segoe UI, Arial, sans-serif';

const markInner = () => `
  <rect width="64" height="64" rx="14" fill="${C.gold}"/>
  <rect x="15" y="12" width="8" height="40" rx="2" fill="${C.ink}"/>
  <path d="M23 33L43 14" stroke="${C.ink}" stroke-width="8" stroke-linecap="round" fill="none"/>
  <path d="M30 35l19 9.5-19 9.5z" fill="${C.ink}"/>`;

const markSvg = (size = 64) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">${markInner()}</svg>`;

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="210" height="64" viewBox="0 0 210 64">
  <g>${markInner()}</g>
  <text x="76" y="43" font-family="${FONT}" font-size="30" font-weight="700" fill="${C.text}">Kilari<tspan fill="${C.blue}">x</tspan></text>
</svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2); e.writeUInt8(0, 3); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

const esc = (t) => t.replace(/&/g, '&amp;');

/** Flat cover: title on wine with a gold bar and two soft circles. */
function coverSvg(w, h, kicker, lines) {
  const tspans = lines.map((l, i) => `<tspan x="70" dy="${i === 0 ? 0 : 66}">${esc(l)}</tspan>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="${C.ink}"/>
  <circle cx="${w - 150}" cy="${h / 2}" r="190" fill="${C.panel2}"/>
  <circle cx="${w - 110}" cy="${h / 2 + 40}" r="120" fill="${C.ink}"/>
  <path d="M${w - 230} ${h / 2 - 20}l80 46-80 46z" fill="${C.gold}"/>
  <rect x="70" y="${h / 2 - 150}" width="64" height="8" rx="4" fill="${C.gold}"/>
  <text x="70" y="${h / 2 - 100}" font-family="${FONT}" font-size="26" font-weight="600" fill="${C.blue}" letter-spacing="2">${esc(kicker)}</text>
  <text x="70" y="${h / 2 - 20}" font-family="${FONT}" font-size="60" font-weight="700" fill="${C.text}">${tspans}</text>
  <text x="70" y="${h - 60}" font-family="${FONT}" font-size="28" font-weight="600" fill="${C.muted}">Kilarix</text>
</svg>`;
}

/** Simple figure: labelled rows. */
function figureSvg(title, rows) {
  const w = 1200, h = 140 + rows.length * 92;
  const items = rows.map((r, i) => {
    const y = 120 + i * 92;
    return `<rect x="60" y="${y}" width="1080" height="72" rx="10" fill="${C.panel2}"/>
    <rect x="60" y="${y}" width="10" height="72" rx="5" fill="${C.blue}"/>
    <text x="96" y="${y + 33}" font-family="${FONT}" font-size="25" font-weight="600" fill="${C.text}">${esc(r[0])}</text>
    <text x="96" y="${y + 58}" font-family="${FONT}" font-size="20" fill="${C.muted}">${esc(r[1])}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" rx="16" fill="${C.ink}"/>
  <text x="60" y="70" font-family="${FONT}" font-size="32" font-weight="700" fill="${C.gold}">${esc(title)}</text>
  ${items}
</svg>`;
}

const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();

async function main() {
  await mkdir(out('public/brand'), { recursive: true });
  await mkdir(out('public/og'), { recursive: true });
  await mkdir(out('public/images/blog'), { recursive: true });

  await writeFile(out('public/brand/kilarix-mark.svg'), markSvg());
  await writeFile(out('public/brand/kilarix-logo.svg'), logoSvg);
  await writeFile(out('src/app/icon.svg'), markSvg());
  await writeFile(out('src/app/apple-icon.png'), await png(markSvg(), 180));
  await writeFile(out('public/brand/kilarix-icon-192.png'), await png(markSvg(), 192));
  await writeFile(out('public/brand/kilarix-icon-512.png'), await png(markSvg(), 512));
  await writeFile(out('src/app/favicon.ico'), pngToIco([{ size: 32, buf: await png(markSvg(), 32) }, { size: 48, buf: await png(markSvg(), 48) }]));

  const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="${C.ink}"/>
    <circle cx="1020" cy="315" r="250" fill="${C.panel2}"/><circle cx="1090" cy="380" r="170" fill="${C.ink}"/>
    <g transform="translate(80 90) scale(1.6)">${markInner()}</g>
    <text x="80" y="300" font-family="${FONT}" font-size="86" font-weight="700" fill="${C.text}">Kilari<tspan fill="${C.blue}">x</tspan></text>
    <text x="80" y="372" font-family="${FONT}" font-size="40" font-weight="600" fill="${C.gold}">Best IPTV subscription</text>
    <text x="80" y="440" font-family="${FONT}" font-size="30" fill="${C.muted}">50,000+ channels · 200,000+ VOD · 4K · free trial</text>
    <rect x="80" y="490" width="190" height="52" rx="26" fill="${C.gold}"/>
    <text x="175" y="525" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="700" fill="${C.ink}">kilarix.cc</text>
  </svg>`;
  await sharp(Buffer.from(og)).png().toFile(out('public/og/kilarix-share.png'));

  const webp = (svg, file) => sharp(Buffer.from(svg)).webp({ quality: 92 }).toFile(out('public/images/blog', file));
  await webp(coverSvg(1200, 800, 'BUYING GUIDE', ['Choosing an', 'IPTV plan']), 'kx-cover-choose-plan.webp');
  await webp(coverSvg(1200, 800, 'TROUBLESHOOTING', ['Why IPTV', 'freezes']), 'kx-cover-fix-buffering.webp');
  await webp(figureSvg('Screens and who they suit', [
    ['1 screen', 'One person, one TV or phone playing at a time'],
    ['2 screens', 'A couple or two rooms, priced 10% below two single plans'],
    ['3 screens', 'A busy home: living room, bedroom and a tablet'],
  ]), 'kx-fig-screens.webp');
  await webp(figureSvg('Where a freeze comes from', [
    ['1. The line', 'Speed that dips in the evening, or Wi-Fi that is too far away'],
    ['2. The device', 'A full stick, an old box or an app that needs a restart'],
    ['3. The channel', 'One feed with a fault, which no restart will fix'],
  ]), 'kx-fig-buffering.webp');
  console.log('assets done');
}
main();
