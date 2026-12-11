const fs = require('fs');
const path = require('path');

// Read the document IDs
const docIdsPath = path.join(__dirname, 'help-output', 'doc-ids-corrected.json');
const docIdsData = JSON.parse(fs.readFileSync(docIdsPath, 'utf-8'));

// Read browser-extracted data (from previous session)
const browserExtractedPath = path.join(__dirname, 'help-output', 'browser-extracted.json');
let browserExtracted = {};
if (fs.existsSync(browserExtractedPath)) {
  browserExtracted = JSON.parse(fs.readFileSync(browserExtractedPath, 'utf-8'));
}

// Read existing docs
const docsDir = path.join(__dirname, 'help-output', 'docs');
const existingDocs = {};
if (fs.existsSync(docsDir)) {
  const files = fs.readdirSync(docsDir).filter(f => f.endsWith('.json'));
  for (const file of files) {
    try {
      const content = JSON.parse(fs.readFileSync(path.join(docsDir, file), 'utf-8'));
      if (content.text && content.text.length > 50 && !content.text.includes('灵智数科作为第一家')) {
        const id = file.replace('.json', '');
        existingDocs[id] = content;
      }
    } catch(e) {}
  }
}

// Combine all extracted data
const allDocs = {};

// From browser-extracted.json
for (const [id, data] of Object.entries(browserExtracted)) {
  if (data.text && data.text.length > 50) {
    allDocs[id] = { id, title: data.title, text: data.text, images: data.images || [], url: data.url || '' };
  }
}

// From existing docs
for (const [id, data] of Object.entries(existingDocs)) {
  if (!allDocs[id]) {
    allDocs[id] = data;
  }
}

// Read the localStorage data saved by browser
let browserBatchData = {};
const browserBatchPath = path.join(__dirname, 'help-output', 'browser-all-extracted.json');
if (fs.existsSync(browserBatchPath)) {
  try {
    browserBatchData = JSON.parse(fs.readFileSync(browserBatchPath, 'utf-8'));
    for (const [id, data] of Object.entries(browserBatchData)) {
      if (data.text && data.text.length > 50) {
        allDocs[id] = data;
      }
    }
  } catch(e) {}
}

// Determine which IDs still need extraction
const allIds = docIdsData.map(d => d.id);
const needExtraction = allIds.filter(id => !allDocs[id] || !allDocs[id].text || allDocs[id].text.length < 50);

console.log(`Total documents in list: ${allIds.length}`);
console.log(`Already extracted correctly: ${Object.keys(allDocs).length}`);
console.log(`Still need extraction: ${needExtraction.length}`);
console.log('');
console.log('IDs needing extraction:');
needExtraction.forEach((id, i) => {
  const doc = docIdsData.find(d => d.id === id);
  console.log(`  ${i+1}. ${id} - ${doc ? doc.title : 'unknown'}`);
});

// Save the combined data
const outputPath = path.join(__dirname, 'help-output', 'all-docs-combined.json');
fs.writeFileSync(outputPath, JSON.stringify(allDocs, null, 2), 'utf-8');
console.log(`\nSaved ${Object.keys(allDocs).length} documents to ${outputPath}`);

// Save the need-to-extract list
const needPath = path.join(__dirname, 'help-output', 'need-extraction.json');
fs.writeFileSync(needPath, JSON.stringify(needExtraction, null, 2), 'utf-8');
console.log(`Saved need-extraction list (${needExtraction.length} IDs) to ${needPath}`);
