const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
const MISSING_DOCS_FILE = path.join(OUTPUT_DIR, 'missing-docs-from-browser.json');

// This script is designed to receive and merge browser-extracted data
// Run this after saving browser data via data-server

// Read existing data
let existingDocs = {};
const finalPath = path.join(OUTPUT_DIR, 'all-docs-final.json');
if (fs.existsSync(finalPath)) {
  existingDocs = JSON.parse(fs.readFileSync(finalPath, 'utf-8'));
  console.log(`Loaded ${Object.keys(existingDocs).length} existing docs`);
}

// Try to read browser-extracted data
const browserExtractedPath = path.join(OUTPUT_DIR, 'browser-all-extracted.json');
if (fs.existsSync(browserExtractedPath)) {
  const browserDocs = JSON.parse(fs.readFileSync(browserExtractedPath, 'utf-8'));
  console.log(`Found ${Object.keys(browserDocs)} browser-extracted docs`);
  
  // Merge
  Object.entries(browserDocs).forEach(([id, doc]) => {
    existingDocs[id] = doc;
  });
}

// Save merged data
fs.writeFileSync(finalPath, JSON.stringify(existingDocs, null, 2), 'utf-8');
console.log(`\nSaved ${Object.keys(existingDocs)} docs to ${finalPath}`);

// List all doc titles
console.log('\nAll documents:');
Object.keys(existingDocs).sort().forEach((id, i) => {
  const doc = existingDocs[id];
  console.log(`${i + 1}. ${doc.id}: ${doc.title}`);
});

console.log(`\nTotal: ${Object.keys(existingDocs).length} documents`);
