const fs=require('fs');
const path=require('path');
const replacements=[
 {name:'consultation.jpg',photo:'photo-1666886573531-48d2e3c2b684',page:'https://unsplash.com/photos/a-doctor-showing-a-patient-something-on-the-tablet-J5UTvRgse7Q',photographer:'Nappy',alt:'Doctor showing a patient information on a tablet'},
 {name:'assessment.jpg',photo:'photo-1678940805259-e2be79fa33e4',page:'https://unsplash.com/photos/a-person-writing-on-a-piece-of-paper-with-a-stethoscope-ai5uaJfRFxc',photographer:'Frederick Medina',alt:'Clinician writing notes with a stethoscope nearby'},
 {name:'reception.jpg',photo:'photo-1781513144825-aa1e284c5950',page:'https://unsplash.com/photos/modern-white-reception-area-with-curved-lines-and-glass-partitions-ECBg5FQkBXI',photographer:'何青蓝',alt:'Modern white reception area with curved lines'},
 {name:'waiting-room.jpg',photo:'photo-1787496994323-59ac5cff09f9',page:'https://unsplash.com/photos/armchairs-and-plant-in-waiting-room-81GtA2ztXZI',photographer:'Enio Pereira da Silva',alt:'Cream armchairs and a plant in a waiting area'},
 {name:'corridor.jpg',photo:'photo-1635151925170-de5e89c3f03f',page:'https://unsplash.com/photos/a-long-hallway-with-white-walls-and-doors-DBB4mcKRcCs',photographer:'Scarbor Siu',alt:'A long bright hallway with white walls'},
];
(async()=>{
 const dir=path.join('public','images','clinic');
 for(const img of replacements){
  const url=`https://images.unsplash.com/${img.photo}?auto=format&fit=crop&w=1800&q=82`;
  const r=await fetch(url); if(!r.ok) throw new Error(img.name+' '+r.status);
  const b=Buffer.from(await r.arrayBuffer()); fs.writeFileSync(path.join(dir,img.name),b); console.log(img.name,Math.round(b.length/1024)+' KB');
 }
})();
