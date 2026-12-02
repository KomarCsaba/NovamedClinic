// Letölti a klinika Unsplash-forrású stockfotóit a public/images/clinic mappába,
// és frissíti a public/images/sources.json forráslistát.
// Futtatás: npm run images
import fs from 'node:fs';
import path from 'node:path';

const images = [
  { name: 'consultation.jpg', id: 'tl447mekwuQ', photo: 'photo-1631217868264-e5b90bb7e133', page: 'https://unsplash.com/photos/doctor-talking-to-patient-in-clinic-tl447mekwuQ', photographer: 'National Cancer Institute', alt: 'Doctor talking with a patient in a clinic', query: 'doctor patient consultation' },
  { name: 'assessment.jpg', id: 'IDM3n0LfNCY', photo: 'photo-1758691461935-202e2ef6b69f', page: 'https://unsplash.com/photos/doctor-talking-to-patient-in-an-office-IDM3n0LfNCY', photographer: 'Vitaly Gariev', alt: 'Friendly doctor talking to a patient in an office', query: 'medical examination room' },
  { name: 'reception.jpg', id: '27zLImvxwV0', photo: 'photo-1764727291644-5dcb0b1a0375', page: 'https://unsplash.com/photos/modern-reception-desk-with-sign-overhead-27zLImvxwV0', photographer: 'Malcolm Choong', alt: 'Modern reception desk with a sign overhead', query: 'modern medical clinic reception' },
  { name: 'waiting-room.jpg', id: 'pxOQ-P97sA8', photo: 'photo-1762625570087-6d98fca29531', page: 'https://unsplash.com/photos/modern-waiting-room-with-chairs-and-inspirational-sign-pxOQ-P97sA8', photographer: 'Amy Vosters', alt: 'Modern waiting room with chairs', query: 'modern waiting room' },
  { name: 'ultrasound.jpg', id: 'ZL-xUYvkaKM', photo: 'photo-1691933880096-4046bc9e2fa0', page: 'https://unsplash.com/photos/a-person-in-blue-gloves-operating-a-machine-ZL-xUYvkaKM', photographer: 'Elen Sher', alt: 'Clinician in blue gloves operating an ultrasound machine', query: 'ultrasound' },
  { name: 'cardiology.jpg', id: '0lrJo37r6Nk', photo: 'photo-1513224502586-d1e602410265', page: 'https://unsplash.com/photos/medical-monitor-displaying-vital-signs-0lrJo37r6Nk', photographer: 'Jair Lázaro', alt: 'Medical monitor displaying ECG waveforms', query: 'cardiology medical equipment' },
  { name: 'dermatology.jpg', id: 'PNdOpC-6q-I', photo: 'photo-1676312754401-d97fe43c2c4b', page: 'https://unsplash.com/photos/a-close-up-of-a-person-looking-through-a-magnifying-glass-PNdOpC-6q-I', photographer: 'Bermix Studio', alt: 'Dermatologist examining a skin mark with a magnifying glass', query: 'dermatology examination' },
  { name: 'orthopedics.jpg', id: 'pbUWW-CBoqY', photo: 'photo-1649751361457-01d3a696c7e6', page: 'https://unsplash.com/photos/a-man-getting-his-leg-examined-by-a-doctor-pbUWW-CBoqY', photographer: 'yury kirillov', alt: 'Clinician examining a patient leg', query: 'physiotherapy clinic' },
  { name: 'ent.jpg', id: 'SgHwUZPqgPQ', photo: 'photo-1631558555832-b845ef77223e', page: 'https://unsplash.com/photos/a-woman-talking-on-a-cell-phone-next-to-a-man-SgHwUZPqgPQ', photographer: 'National Cancer Institute', alt: 'Doctor examining a patient ear', query: 'ent examination' },
  { name: 'lab.jpg', id: '0jE8ynV4mis', photo: 'photo-1606206591513-adbfbdd7a177', page: 'https://unsplash.com/photos/blood-collection-tubes-in-laboratory-rack-0jE8ynV4mis', photographer: 'Testalize.me', alt: 'Blood collection tubes in a laboratory rack', query: 'laboratory blood test' },
  { name: 'corridor.jpg', id: 'Pk-KuizxQv8', photo: 'photo-1777269749032-d8d458ae594d', page: 'https://unsplash.com/photos/empty-hospital-corridor-with-benches-and-doors-Pk-KuizxQv8', photographer: 'Tasha Kostyuk', alt: 'Empty clinic corridor with benches', query: 'modern hospital corridor' },
  { name: 'team.jpg', id: '2kopEHjST-g', photo: 'photo-1758691463203-cce9d415b2b5', page: 'https://unsplash.com/photos/two-doctors-looking-at-a-tablet-together-2kopEHjST-g', photographer: 'Vitaly Gariev', alt: 'Two clinicians reviewing a tablet together', query: 'medical team' },
];

const dir = path.join('public', 'images', 'clinic');
fs.mkdirSync(dir, { recursive: true });

const sources = [];
for (const image of images) {
  const url = `https://images.unsplash.com/${image.photo}?auto=format&fit=crop&w=1800&q=82`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${image.name}: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(path.join(dir, image.name), buf);
  console.log(`${image.name}: ${Math.round(buf.length / 1024)} KB`);
  sources.push({
    file: `/images/clinic/${image.name}`,
    description: image.alt,
    photographer: image.photographer,
    source: image.page,
    license: 'Unsplash License',
    licenseUrl: 'https://unsplash.com/license',
    accessed: new Date().toISOString().slice(0, 10),
    notes: 'Free Unsplash photo; downloaded for this fictional demonstration project. No patient data is visible.',
  });
}

fs.writeFileSync(
  path.join('public', 'images', 'sources.json'),
  JSON.stringify({ project: 'NOVAMED Clinic', generatedAt: new Date().toISOString().slice(0, 10), images: sources }, null, 2),
);
console.log(`Kész: ${sources.length} kép, forráslista frissítve.`);
