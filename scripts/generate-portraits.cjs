const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const specs = [
  { slug:'anna-kovacs', bg:'#E8F3F8', accent:'#176B87', skin:'#F0C9B4', hair:'#6E4B35', style:'bob', glasses:true, coat:'#FBFDFE', shirt:'#1D7E9D', earrings:true, stethoscope:true },
  { slug:'mate-szabo', bg:'#F8ECEF', accent:'#B85C67', skin:'#E8B48F', hair:'#3A2B26', style:'short', glasses:false, coat:'#FCFDFE', shirt:'#264653', beard:true, stethoscope:true },
  { slug:'lilla-nemeth', bg:'#F8F1E9', accent:'#A4744A', skin:'#F4D2C1', hair:'#B77A47', style:'long', glasses:false, coat:'#FBFDFE', shirt:'#D8A48E', earrings:true, stethoscope:false },
  { slug:'bence-toth', bg:'#EDF2F9', accent:'#4F6E9C', skin:'#E2AE88', hair:'#4B3327', style:'short', glasses:false, coat:'#FBFDFE', shirt:'#5B7DB1', stethoscope:true },
  { slug:'eszter-horvath', bg:'#F0F0F8', accent:'#64649A', skin:'#EBC0A5', hair:'#2E2523', style:'bun', glasses:true, coat:'#FBFDFE', shirt:'#7C86B8', earrings:true, stethoscope:false },
  { slug:'david-farkas', bg:'#ECF7F5', accent:'#3F8883', skin:'#D59B72', hair:'#2F2320', style:'short', glasses:false, coat:'#FBFDFE', shirt:'#3F8883', beard:true, stethoscope:true },
  { slug:'zsofia-molnar', bg:'#ECF7F2', accent:'#32967B', skin:'#F0C7AE', hair:'#7A4A2E', style:'ponytail', glasses:false, coat:'#FBFDFE', shirt:'#7AAE9D', earrings:true, stethoscope:true },
  { slug:'aron-varga', bg:'#EBF4F8', accent:'#3E7C97', skin:'#D9A17B', hair:'#3B2E28', style:'short', glasses:false, coat:'#FBFDFE', shirt:'#3E7C97', stethoscope:true },
  { slug:'reka-simon', bg:'#F8ECEF', accent:'#B85C67', skin:'#F1C9B2', hair:'#8C5735', style:'bob', glasses:false, coat:'#FBFDFE', shirt:'#B85C67', earrings:true, stethoscope:true },
  { slug:'gergo-balogh', bg:'#EDF2F9', accent:'#4F6E9C', skin:'#C98D68', hair:'#241C19', style:'short', glasses:true, coat:'#FBFDFE', shirt:'#4F6E9C', beard:true, stethoscope:false },
  { slug:'nora-kiss', bg:'#F8F1E9', accent:'#A4744A', skin:'#F3D0BD', hair:'#C28A52', style:'long', glasses:false, coat:'#FBFDFE', shirt:'#B98A63', earrings:true, stethoscope:true },
  { slug:'levente-papp', bg:'#F0F0F8', accent:'#64649A', skin:'#E3B08C', hair:'#5E4433', style:'short', glasses:true, coat:'#FBFDFE', shirt:'#64649A', stethoscope:true },
];

function hairBack(spec) {
  const c = spec.hair;
  if (spec.style === 'long') return `<path d="M225 430 C205 300 260 230 360 230 C460 230 515 300 495 440 L520 650 C470 690 430 670 415 600 L305 600 C290 670 250 690 200 650 Z" fill="${c}" opacity="0.96"/>`;
  if (spec.style === 'bob') return `<path d="M220 440 C210 300 265 235 360 235 C455 235 510 300 500 440 L490 545 C470 585 440 590 425 550 L295 550 C280 590 250 585 230 545 Z" fill="${c}"/>`;
  if (spec.style === 'bun') return `<circle cx="360" cy="222" r="54" fill="${c}"/><path d="M230 420 C222 300 270 248 360 248 C450 248 498 300 490 420 Z" fill="${c}"/>`;
  if (spec.style === 'ponytail') return `<path d="M226 420 C220 300 270 245 360 245 C450 245 500 300 494 420 Z" fill="${c}"/><path d="M480 360 C545 380 565 470 525 575 C505 625 478 604 492 548 C512 475 500 430 465 405 Z" fill="${c}"/>`;
  return '';
}

function hairFront(spec) {
  const c = spec.hair;
  const shade = shadeColor(c, -14);
  if (spec.style === 'short') {
    return `<path d="M236 420 C225 315 270 255 360 255 C450 255 496 315 484 420 C462 374 432 344 392 336 C346 374 298 388 262 376 C250 390 242 404 236 420 Z" fill="${c}"/>
      <path d="M300 295 C335 274 391 278 423 305 C396 298 342 300 300 315 Z" fill="${shade}" opacity="0.55"/>`;
  }
  if (spec.style === 'bob') {
    return `<path d="M230 440 C220 320 270 250 360 250 C450 250 500 320 490 440 C470 398 450 366 420 350 C386 386 330 394 290 370 C270 390 250 410 230 440 Z" fill="${c}"/>
      <path d="M252 355 C290 300 438 292 472 362 C440 330 320 328 252 370 Z" fill="${shade}" opacity="0.5"/>`;
  }
  if (spec.style === 'long') {
    return `<path d="M228 445 C216 318 270 242 360 242 C450 242 505 318 494 445 C470 400 448 368 418 350 C385 390 332 400 288 372 C266 394 244 418 228 445 Z" fill="${c}"/>
      <path d="M250 350 C285 292 436 288 474 356 C440 320 318 320 250 362 Z" fill="${shade}" opacity="0.45"/>`;
  }
  if (spec.style === 'bun') {
    return `<path d="M232 425 C222 315 268 252 360 252 C452 252 498 315 488 425 C462 382 430 354 392 345 C352 380 304 390 276 374 C258 388 243 404 232 425 Z" fill="${c}"/>
      <path d="M276 320 C310 288 416 286 452 330 C402 306 326 308 276 334 Z" fill="${shade}" opacity="0.5"/>`;
  }
  if (spec.style === 'ponytail') {
    return `<path d="M234 421 C224 315 270 252 360 252 C450 252 496 315 486 421 C460 378 428 350 390 342 C350 378 302 388 264 373 C250 388 241 404 234 421 Z" fill="${c}"/>
      <path d="M286 306 C330 278 402 286 438 320 C398 300 332 300 286 322 Z" fill="${shade}" opacity="0.5"/>`;
  }
  return '';
}

function shadeColor(hex, percent) {
  const num = parseInt(hex.slice(1), 16);
  const amt = Math.round(2.55 * percent);
  const r = Math.max(0, Math.min(255, (num >> 16) + amt));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00ff) + amt));
  const b = Math.max(0, Math.min(255, (num & 0x0000ff) + amt));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function portrait(spec) {
  const s = spec.skin;
  const sShade = shadeColor(s, -9);
  const line = shadeColor(s, -28);
  const coatShadow = '#DCE9EF';
  const eye = '#26333A';
  const lips = '#B96A6A';
  const glasses = spec.glasses ? `<g fill="none" stroke="#31434D" stroke-width="5" opacity="0.9"><rect x="278" y="393" width="70" height="52" rx="20"/><rect x="372" y="393" width="70" height="52" rx="20"/><path d="M348 414 L372 414 M278 410 L252 402 M442 410 L468 402"/></g>` : '';
  const beard = spec.beard ? `<path d="M286 500 C292 562 322 596 360 600 C398 596 428 562 434 500 C424 550 400 570 360 570 C320 570 296 550 286 500 Z" fill="${spec.hair}" opacity="0.55"/>` : '';
  const earrings = spec.earrings ? `<circle cx="231" cy="472" r="8" fill="${spec.accent}" opacity="0.8"/><circle cx="489" cy="472" r="8" fill="${spec.accent}" opacity="0.8"/>` : '';
  const stethoscope = spec.stethoscope ? `<g fill="none" stroke="${spec.accent}" stroke-width="10" stroke-linecap="round" opacity="0.95"><path d="M296 675 C280 748 304 800 360 805 C416 800 440 748 424 675"/><path d="M418 760 L455 770"/></g><circle cx="460" cy="774" r="22" fill="${spec.accent}" opacity="0.95"/><circle cx="460" cy="774" r="12" fill="#E9F4F8"/>` : '';
  const badge = `<rect x="462" y="698" width="55" height="22" rx="7" fill="${spec.accent}" opacity="0.25"/><rect x="468" y="705" width="32" height="4" rx="2" fill="${spec.accent}" opacity="0.8"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="860" viewBox="0 0 720 860" role="img">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${spec.bg}"/>
      <stop offset="1" stop-color="#FFFFFF"/>
    </linearGradient>
    <linearGradient id="coat" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF"/>
      <stop offset="1" stop-color="#F2F8FA"/>
    </linearGradient>
    <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="#123647" flood-opacity="0.12"/>
    </filter>
  </defs>
  <rect width="720" height="860" fill="url(#bg)"/>
  <circle cx="592" cy="156" r="176" fill="${spec.accent}" opacity="0.08"/>
  <circle cx="656" cy="720" r="210" fill="${spec.accent}" opacity="0.05"/>
  <path d="M0 700 C140 650 194 704 312 680" fill="none" stroke="${spec.accent}" stroke-width="2" opacity="0.18"/>
  <g filter="url(#soft)">
    ${hairBack(spec)}
    <path d="M112 860 C126 714 216 664 360 664 C504 664 594 714 608 860 Z" fill="url(#coat)" stroke="${coatShadow}" stroke-width="3"/>
    <path d="M310 654 L410 654 L418 720 L360 784 L302 720 Z" fill="${spec.shirt}"/>
    <path d="M302 720 L360 784 L322 828 L268 724 Z" fill="#FDFEFE" stroke="${coatShadow}" stroke-width="2"/>
    <path d="M418 720 L360 784 L398 828 L452 724 Z" fill="#FDFEFE" stroke="${coatShadow}" stroke-width="2"/>
    <path d="M318 632 L318 690 C318 725 340 742 360 742 C380 742 402 725 402 690 L402 632 Z" fill="${sShade}"/>
    <ellipse cx="231" cy="445" rx="24" ry="38" fill="${s}"/>
    <ellipse cx="489" cy="445" rx="24" ry="38" fill="${s}"/>
    <ellipse cx="360" cy="440" rx="126" ry="166" fill="${s}"/>
    <ellipse cx="360" cy="440" rx="112" ry="156" fill="${s}" opacity="0.28"/>
    ${earrings}
    ${hairFront(spec)}
    <path d="M290 401 C306 388 330 390 342 402" fill="none" stroke="${shadeColor(spec.hair, -20)}" stroke-width="7" stroke-linecap="round"/>
    <path d="M378 402 C390 390 414 388 430 401" fill="none" stroke="${shadeColor(spec.hair, -20)}" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="315" cy="432" rx="7.5" ry="9" fill="${eye}"/>
    <ellipse cx="405" cy="432" rx="7.5" ry="9" fill="${eye}"/>
    <circle cx="312" cy="429" r="2" fill="#FFFFFF" opacity="0.8"/>
    <circle cx="402" cy="429" r="2" fill="#FFFFFF" opacity="0.8"/>
    <path d="M360 442 C356 462 354 476 362 482" fill="none" stroke="${line}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
    <path d="M334 512 C348 522 372 522 386 512" fill="none" stroke="${lips}" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="286" cy="483" rx="20" ry="10" fill="${lips}" opacity="0.18"/>
    <ellipse cx="434" cy="483" rx="20" ry="10" fill="${lips}" opacity="0.18"/>
    ${beard}
    ${glasses}
    ${stethoscope}
    ${badge}
  </g>
</svg>`;
}

(async () => {
  const dir = path.join('public', 'images', 'doctors');
  fs.mkdirSync(dir, { recursive: true });
  for (const spec of specs) {
    const svg = portrait(spec);
    const svgPath = path.join(dir, `${spec.slug}.svg`);
    fs.writeFileSync(svgPath, svg);
    await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(path.join(dir, `${spec.slug}.png`));
    console.log('generated', spec.slug);
  }
})();
