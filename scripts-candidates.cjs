const fs=require('fs');
const path=require('path');
const imgs=[
 {name:'cand-wait1.jpg',photo:'photo-1629909614456-6b1c5c94cecc'},
 {name:'cand-wait2.jpg',photo:'photo-1637665759389-41818b867562'},
 {name:'cand-reception.jpg',photo:'photo-1778151270886-f227700b0eba'},
 {name:'cand-ortho.jpg',photo:'photo-1630226040750-d934f017f0e4'},
 {name:'cand-ent.jpg',photo:'photo-1691935071222-c008a4ccc2ca'},
 {name:'cand-wall.jpg',photo:'photo-1766299892549-b56b257d1ddd'},
 {name:'cand-lobby.jpg',photo:'photo-1759691554837-be93ac47760b'}
];
(async()=>{ const dir=path.join('public','images','clinic'); for(const i of imgs){const r=await fetch(`https://images.unsplash.com/${i.photo}?auto=format&fit=crop&w=1400&q=80`); if(!r.ok){console.log('fail',i.name,r.status);continue;} const b=Buffer.from(await r.arrayBuffer()); fs.writeFileSync(path.join(dir,i.name),b); console.log(i.name,Math.round(b.length/1024));}})();
