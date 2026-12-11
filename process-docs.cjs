const fs = require('fs');
const path = require('path');

// Read the doc IDs
const docIdsPath = path.join(__dirname, 'help-output', 'doc-ids-corrected.json');
const docIdsData = JSON.parse(fs.readFileSync(docIdsPath, 'utf-8'));

// This will be populated from browser
const extracted = {};

// We need to save the browser data manually
// For now, let's create the output directory structure

const outputDir = path.join(__dirname, 'help-output');
const docsDir = path.join(outputDir, 'docs');

if (!fs.existsSync(docsDir)) {
  fs.mkdirSync(docsDir, { recursive: true });
}

// The browser data will be saved separately
console.log('Ready to process documents');
console.log('Output directory:', outputDir);
console.log('Total doc IDs:', docIdsData.length);

// List the IDs we need to extract
const ids = docIdsData.map(d => d.id);
console.log('\nFirst 20 IDs:');
ids.slice(0, 20).forEach((id, i) => {
  console.log(`  ${i+1}. ${id}`);
});
