const queries = [
  'modern medical clinic reception',
  'calm waiting room healthcare',
  'doctor patient consultation',
  'ultrasound examination clinic',
  'cardiology medical equipment',
  'dermatology examination',
  'orthopedic examination',
  'ent examination',
  'laboratory blood test',
  'modern hospital corridor',
  'medical team',
  'clinic interior'
];
(async()=>{
  for (const q of queries) {
    const u = `https://unsplash.com/napi/search/photos?query=${encodeURIComponent(q)}&per_page=20`;
    const r = await fetch(u);
    if(!r.ok){ console.log('FAIL', q, r.status); continue; }
    const data = await r.json();
    const free = data.results.filter(p=>!p.premium && !p.plus).slice(0,6);
    console.log('\n### '+q);
    for (const p of free) {
      console.log(JSON.stringify({id:p.id, alt:p.alt_description, desc:p.description, color:p.color, w:p.width, h:p.height, user:p.user.name, page:p.links.html, regular:p.urls.regular}));
    }
  }
})();
