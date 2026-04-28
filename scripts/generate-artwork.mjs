import fs from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";

const outDir = path.join(process.cwd(), "public", "artwork");

const heroSvg = String.raw`
<svg width="1400" height="1600" viewBox="0 0 1400 1600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="200" y1="40" x2="1200" y2="1500" gradientUnits="userSpaceOnUse">
      <stop stop-color="#4D2F62"/>
      <stop offset="0.48" stop-color="#25182C"/>
      <stop offset="1" stop-color="#130E16"/>
    </linearGradient>
    <radialGradient id="moon" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1080 290) rotate(90) scale(210)">
      <stop stop-color="#FFF1B0"/>
      <stop offset="0.55" stop-color="#FFD77A" stop-opacity="0.75"/>
      <stop offset="1" stop-color="#FFD77A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="shelf" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#6F4B3B"/>
      <stop offset="1" stop-color="#3A241E"/>
    </linearGradient>
    <linearGradient id="hat" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#8E65D8"/>
      <stop offset="1" stop-color="#5A338A"/>
    </linearGradient>
    <linearGradient id="table" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#8E5B43"/>
      <stop offset="1" stop-color="#5A3529"/>
    </linearGradient>
  </defs>
  <rect width="1400" height="1600" fill="url(#bg)"/>
  <rect x="0" y="0" width="1400" height="1600" fill="url(#moon)"/>
  <g opacity="0.9">
    <circle cx="233" cy="224" r="2.5" fill="#FFE8A0"/>
    <circle cx="310" cy="135" r="3" fill="#E8D8FF"/>
    <circle cx="412" cy="206" r="2.5" fill="#FFE8A0"/>
    <circle cx="512" cy="154" r="2" fill="#FFE8A0"/>
    <circle cx="1210" cy="170" r="2.5" fill="#EAD4FF"/>
    <circle cx="1156" cy="244" r="3" fill="#FFE8A0"/>
    <circle cx="1040" cy="120" r="2" fill="#FFE8A0"/>
  </g>
  <rect x="145" y="365" width="1110" height="55" rx="12" fill="url(#shelf)"/>
  <rect x="118" y="760" width="1164" height="70" rx="18" fill="url(#shelf)"/>
  <rect x="160" y="1120" width="1080" height="210" rx="24" fill="url(#table)"/>
  <rect x="0" y="1340" width="1400" height="260" fill="#100C12"/>
  <g opacity="0.85">
    <rect x="230" y="450" width="120" height="190" rx="28" fill="#7B5EF1"/>
    <rect x="388" y="480" width="98" height="160" rx="24" fill="#DBA86D"/>
    <rect x="520" y="430" width="138" height="210" rx="35" fill="#5DA7A2"/>
    <rect x="704" y="470" width="92" height="170" rx="22" fill="#BC86F9"/>
    <rect x="836" y="450" width="142" height="190" rx="30" fill="#D8846C"/>
    <rect x="1018" y="488" width="110" height="152" rx="26" fill="#7D6AF0"/>
  </g>
  <ellipse cx="878" cy="1184" rx="220" ry="58" fill="#1B121D"/>
  <path d="M704 1066C754 918 861 798 939 738C1010 810 1092 924 1136 1066H704Z" fill="url(#hat)"/>
  <path d="M756 1054C821 917 901 830 944 788C991 835 1060 921 1103 1054H756Z" fill="#22162C" opacity="0.62"/>
  <ellipse cx="926" cy="1086" rx="248" ry="58" fill="#9F7AE7"/>
  <ellipse cx="922" cy="1094" rx="234" ry="42" fill="#B98EF8"/>
  <rect x="752" y="1065" width="328" height="26" rx="13" fill="#F4CD7A"/>
  <circle cx="990" cy="1078" r="10" fill="#F8E7B4"/>
  <path d="M927 871C965 910 999 957 1031 1011C1098 945 1122 884 1126 818C1070 812 996 832 927 871Z" fill="#FAEAB0" opacity="0.18"/>
  <g>
    <rect x="314" y="1152" width="160" height="122" rx="20" fill="#3A2431"/>
    <path d="M364 1202H424" stroke="#EFD89B" stroke-width="9" stroke-linecap="round"/>
    <path d="M394 1176V1232" stroke="#EFD89B" stroke-width="9" stroke-linecap="round"/>
    <circle cx="394" cy="1210" r="42" fill="none" stroke="#EFD89B" stroke-width="10"/>
  </g>
  <g>
    <rect x="546" y="1140" width="124" height="150" rx="28" fill="#2C4054"/>
    <path d="M608 1148C644 1148 663 1178 663 1205V1240C663 1268 640 1291 612 1291H604C576 1291 553 1268 553 1240V1205C553 1178 572 1148 608 1148Z" fill="#7BE2E8" opacity="0.78"/>
    <rect x="584" y="1100" width="48" height="52" rx="14" fill="#E4C78E"/>
  </g>
  <g>
    <rect x="860" y="1175" width="190" height="52" rx="26" fill="#E3B56E"/>
    <ellipse cx="1027" cy="1202" rx="22" ry="18" fill="#F4E2BA"/>
    <rect x="900" y="1200" width="142" height="18" rx="9" fill="#FBF0CE" opacity="0.62"/>
  </g>
  <rect x="117" y="1410" width="1160" height="18" rx="9" fill="#3A2830"/>
  <rect x="195" y="1450" width="1000" height="12" rx="6" fill="#261A21"/>
</svg>
`;

const toolCards = [
  {
    name: "lamp",
    svg: String.raw`
      <svg width="900" height="700" viewBox="0 0 900 700" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg" x1="120" y1="30" x2="760" y2="680" gradientUnits="userSpaceOnUse">
            <stop stop-color="#3E2550"/>
            <stop offset="1" stop-color="#130F18"/>
          </linearGradient>
          <radialGradient id="light" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(500 238) rotate(90) scale(180)">
            <stop stop-color="#FFF1A6"/>
            <stop offset="0.55" stop-color="#FFD56A" stop-opacity="0.7"/>
            <stop offset="1" stop-color="#FFD56A" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="900" height="700" rx="42" fill="url(#bg)"/>
        <rect width="900" height="700" rx="42" fill="url(#light)"/>
        <rect x="180" y="508" width="540" height="26" rx="13" fill="#5A3A31"/>
        <rect x="418" y="188" width="64" height="280" rx="30" fill="#8C653E"/>
        <path d="M315 296C356 210 416 164 450 142C485 164 545 210 585 296C545 321 497 338 450 338C403 338 355 321 315 296Z" fill="#EBC275"/>
        <path d="M352 286C381 231 421 194 450 176C480 194 520 231 548 286C518 300 485 308 450 308C415 308 383 300 352 286Z" fill="#FFF2C3"/>
        <circle cx="450" cy="264" r="72" fill="#FFF2C6" opacity="0.55"/>
        <path d="M280 526C320 458 383 404 450 404C517 404 580 458 620 526H280Z" fill="#2A1B22" opacity="0.5"/>
      </svg>
    `,
  },
  {
    name: "jar",
    svg: String.raw`
      <svg width="900" height="700" viewBox="0 0 900 700" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg" x1="180" y1="20" x2="760" y2="680" gradientUnits="userSpaceOnUse">
            <stop stop-color="#23414C"/>
            <stop offset="1" stop-color="#121418"/>
          </linearGradient>
        </defs>
        <rect width="900" height="700" rx="42" fill="url(#bg)"/>
        <circle cx="450" cy="224" r="118" fill="#EAD19A" opacity="0.18"/>
        <rect x="288" y="186" width="324" height="352" rx="120" fill="#7CE0E7" opacity="0.18"/>
        <rect x="318" y="156" width="264" height="76" rx="28" fill="#D8B06E"/>
        <rect x="302" y="214" width="296" height="306" rx="110" fill="#84E7EE" opacity="0.45"/>
        <rect x="330" y="238" width="240" height="258" rx="96" fill="#DFFFFF" opacity="0.22"/>
        <path d="M450 250L474 304H534L486 340L504 396L450 362L396 396L414 340L366 304H426L450 250Z" fill="#F7E29E"/>
        <circle cx="392" cy="412" r="16" fill="#F5D07D"/>
        <circle cx="510" cy="438" r="21" fill="#C89BFF"/>
        <circle cx="458" cy="470" r="14" fill="#F7E29E"/>
      </svg>
    `,
  },
  {
    name: "spoon",
    svg: String.raw`
      <svg width="900" height="700" viewBox="0 0 900 700" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg" x1="140" y1="20" x2="780" y2="670" gradientUnits="userSpaceOnUse">
            <stop stop-color="#6A412D"/>
            <stop offset="1" stop-color="#22151A"/>
          </linearGradient>
          <linearGradient id="spoon" x1="225" y1="146" x2="640" y2="570" gradientUnits="userSpaceOnUse">
            <stop stop-color="#FFF6DA"/>
            <stop offset="1" stop-color="#D8B16D"/>
          </linearGradient>
        </defs>
        <rect width="900" height="700" rx="42" fill="url(#bg)"/>
        <rect x="124" y="516" width="652" height="28" rx="14" fill="#4A2E27"/>
        <circle cx="302" cy="330" r="118" fill="#FFD57F" opacity="0.18"/>
        <path d="M308 204C389 204 454 263 454 336C454 391 418 441 364 463L556 626C572 639 576 661 563 676C549 691 526 693 508 681L316 517C313 517 310 518 308 518C227 518 162 459 162 386C162 282 227 204 308 204Z" fill="url(#spoon)"/>
        <path d="M308 240C366 240 414 288 414 344C414 400 366 448 308 448C250 448 202 400 202 344C202 288 250 240 308 240Z" fill="#FFF6DA" opacity="0.45"/>
        <circle cx="672" cy="252" r="58" fill="#F4E0B2" opacity="0.14"/>
        <circle cx="718" cy="198" r="8" fill="#FFF0B7"/>
        <circle cx="756" cy="252" r="6" fill="#FFE29A"/>
        <circle cx="702" cy="294" r="5" fill="#FFF0B7"/>
      </svg>
    `,
  },
];

await fs.mkdir(outDir, { recursive: true });
const renderSvgToPng = async (baseName, svg) => {
  const svgPath = path.join(outDir, `${baseName}.svg`);
  const pngPath = path.join(outDir, `${baseName}.png`);
  await fs.writeFile(svgPath, svg, "utf8");
  const result = spawnSync("sips", ["-s", "format", "png", svgPath, "--out", pngPath], {
    stdio: "pipe",
    encoding: "utf8",
  });

  if (result.status !== 0) {
    throw new Error(result.stderr || result.stdout || `Failed to render ${baseName}`);
  }
};

await renderSvgToPng("hero", heroSvg);

for (const card of toolCards) {
  await renderSvgToPng(card.name, card.svg);
}

console.log("Artwork generated in public/artwork");
