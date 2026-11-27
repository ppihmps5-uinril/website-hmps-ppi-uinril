// Dijalankan Netlify saat deploy: menggabungkan semua entri CMS menjadi satu file JSON
const fs = require('fs'), path = require('path');
for (const name of ['publikasi', 'dokumentasi']) {
  const dir = path.join('content', name);
  fs.mkdirSync(dir, { recursive: true });
  const items = fs.readdirSync(dir).filter(f => f.endsWith('.json')).map(f => {
    try { return JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); }
    catch (e) { console.warn('Lewati file rusak:', f); return null; }
  }).filter(Boolean);
  fs.writeFileSync(path.join('content', name + '.json'), JSON.stringify(items));
  console.log(name + ':', items.length, 'entri');
}
