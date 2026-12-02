const fs = require('fs');
const path = require('path');
(async () => {
  const css = fs.readFileSync('public/fonts/google-fonts.css', 'utf8');
  const re = /\/\* ([\w-]+) \*\/\s*@font-face\s*{([^}]+)}/g;
  let m; const wanted = [];
  while ((m = re.exec(css))) {
    const label = m[1]; const block = m[2];
    if (label !== 'latin' && label !== 'latin-ext') continue;
    const family = (block.match(/font-family: '([^']+)'/) || [])[1];
    const url = (block.match(/src: url\(([^)]+)\)/) || [])[1];
    const range = (block.match(/unicode-range: ([^;]+);/) || [])[1] || '';
    wanted.push({ family, url, range, label });
  }
  for (const item of wanted) {
    const filename = item.family.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + item.label + '.woff2';
    const res = await fetch(item.url);
    if (!res.ok) throw new Error('Fetch failed ' + item.url + ' ' + res.status);
    const buffer = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(path.join('public/fonts', filename), buffer);
    console.log(filename, buffer.length, item.range);
    item.file = '/fonts/' + filename;
  }
  let out = '/* Helyben tárolt, Google Fonts-ból letöltött Manrope és Plus Jakarta Sans betűtípusok. Licenc: SIL Open Font License 1.1. */\n';
  for (const item of wanted) {
    const weight = item.family === 'Manrope' ? '400 800' : '500 800';
    out += `@font-face {\n  font-family: '${item.family}';\n  font-style: normal;\n  font-weight: ${weight};\n  font-display: swap;\n  src: url('${item.file}') format('woff2');\n  unicode-range: ${item.range};\n}\n`;
  }
  fs.writeFileSync('src/app/fonts.css', out);
  fs.writeFileSync('public/fonts/manifest.json', JSON.stringify(wanted, null, 2));
})();
