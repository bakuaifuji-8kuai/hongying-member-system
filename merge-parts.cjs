const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, 'help-output');

// Read the 4 parts
const parts = [];
for (let i = 1; i <= 4; i++) {
  const filePath = path.join(OUTPUT_DIR, `missing-docs-part${i}.json`);
  if (fs.existsSync(filePath)) {
    parts.push(fs.readFileSync(filePath, 'utf-8'));
  }
}

// Combine and parse
const combined = parts.join('');
const docs = JSON.parse(combined);

// Save merged data
const outputPath = path.join(OUTPUT_DIR, 'missing-docs.json');
fs.writeFileSync(outputPath, JSON.stringify(docs, null, 2), 'utf-8');
console.log(`Merged ${Object.keys(docs).length} docs to ${outputPath}`);

// List doc IDs
console.log('\nMissing docs:');
Object.keys(docs).forEach(id => {
  console.log(`  ${id}: ${docs[id].title}`);
});
