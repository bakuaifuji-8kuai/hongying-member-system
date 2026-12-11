const fs = require('fs');
const path = require('path');

const dataFile = path.join(__dirname, 'help-output', 'extracted-data-v2.json');
const data = JSON.parse(fs.readFileSync(dataFile, 'utf-8'));

console.log('Total docs:', Object.keys(data).length);

const categories = {};
for (const [id, doc] of Object.entries(data)) {
  const cat = doc.category || 'unknown';
  if (!categories[cat]) categories[cat] = [];
  categories[cat].push({
    id,
    title: doc.title,
    images: doc.images?.length || 0,
    textLen: doc.text?.length || 0
  });
}

for (const [cat, docs] of Object.entries(categories)) {
  console.log(`\n${cat}: ${docs.length} docs`);
  docs.forEach(d => {
    const title = (d.title || '').substring(0, 50);
    console.log(`  - ${d.id}: ${title}... (${d.images} imgs, ${d.textLen} chars)`);
  });
}
