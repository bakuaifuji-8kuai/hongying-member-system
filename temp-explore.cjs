const data = require('./help-output/browser-extracted-v3.json');
const keys = Object.keys(data);
console.log('Total keys:', keys.length);
const cats = {};
keys.forEach(k => {
  const c = data[k].category;
  cats[c] = (cats[c] || 0) + 1;
});
console.log('Categories:', JSON.stringify(cats, null, 2));

// Show sample structure
const sampleKey = keys[0];
console.log('\nSample key:', sampleKey);
console.log('Sample fields:', Object.keys(data[sampleKey]));
console.log('Sample title:', data[sampleKey].title);

// List all titles for category 23, 24, 26
[23, 24, 26].forEach(cat => {
  console.log(`\n=== Category ${cat} titles ===`);
  keys.filter(k => data[k].category === cat).forEach(k => {
    console.log(`  [${k}] ${data[k].title}`);
  });
});
