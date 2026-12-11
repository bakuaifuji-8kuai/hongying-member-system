const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
const DOCS_DIR = path.join(OUTPUT_DIR, 'docs');

// Read all individual doc files
const docs = {};
if (fs.existsSync(DOCS_DIR)) {
  const files = fs.readdirSync(DOCS_DIR).filter(f => f.endsWith('.json'));
  console.log(`Found ${files.length} doc files in docs directory`);
  files.forEach(file => {
    try {
      const doc = JSON.parse(fs.readFileSync(path.join(DOCS_DIR, file), 'utf-8'));
      if (doc.id) {
        docs[doc.id] = doc;
      }
    } catch (e) {
      // Skip invalid files
    }
  });
}

// Also read the merged file
const mergedPath = path.join(OUTPUT_DIR, 'all-docs-merged.json');
if (fs.existsSync(mergedPath)) {
  const merged = JSON.parse(fs.readFileSync(mergedPath, 'utf-8'));
  Object.entries(merged).forEach(([id, doc]) => {
    if (!docs[id]) {
      docs[id] = doc;
    }
  });
  console.log(`Merged with existing data, total: ${Object.keys(docs).length}`);
}

// Also read combined file
const combinedPath = path.join(OUTPUT_DIR, 'all-docs-combined.json');
if (fs.existsSync(combinedPath)) {
  const combined = JSON.parse(fs.readFileSync(combinedPath, 'utf-8'));
  Object.entries(combined).forEach(([id, doc]) => {
    if (!docs[id]) {
      docs[id] = doc;
    }
  });
  console.log(`Merged with combined data, total: ${Object.keys(docs).length}`);
}

// Also read browser extracted file
const browserPath = path.join(OUTPUT_DIR, 'browser-extracted.json');
if (fs.existsSync(browserPath)) {
  const browser = JSON.parse(fs.readFileSync(browserPath, 'utf-8'));
  Object.entries(browser).forEach(([id, doc]) => {
    if (!docs[id]) {
      docs[id] = doc;
    }
  });
  console.log(`Merged with browser data, total: ${Object.keys(docs).length}`);
}

// Save final merged data
const outputPath = path.join(OUTPUT_DIR, 'all-docs-final.json');
fs.writeFileSync(outputPath, JSON.stringify(docs, null, 2), 'utf-8');
console.log(`\nFinal merge: ${Object.keys(docs).length} docs saved to ${outputPath}`);

// List all doc IDs
console.log('\nDocument IDs:');
Object.keys(docs).sort().forEach(id => {
  console.log(`  ${id}: ${docs[id].title?.substring(0, 40) || 'No title'}`);
});
