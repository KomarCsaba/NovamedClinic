(async()=>{
 for (const q of ['otoscope','hearing test','medical instruments white background','doctor stethoscope hands']) {
  const r=await fetch(`https://unsplash.com/napi/search/photos?query=${encodeURIComponent(q)}&per_page=20`);
  const d=await r.json();
  console.log('\n### '+q);
  for(const p of d.results.filter(x=>!x.premium&&!x.plus).slice(0,8)) console.log(JSON.stringify({id:p.id,alt:p.alt_description,desc:p.description,user:p.user.name,page:p.links.html,regular:p.urls.regular,w:p.width,h:p.height}));
 }
})();
