// Extract all incomplete documents using browser_snapshot
// This script processes one category at a time and saves progress
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'help-output', 'browser-extracted-v3.json');

const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));

// Find documents that need re-extraction
// Criteria: text < 500 chars OR contains navigation menu text
const needsExtraction = [];

Object.entries(data).forEach(([id, doc]) => {
  const text = doc.text || '';
  const hasNavMenu = /帮助中心.*购百数字化解决方案/.test(text.substring(0, 200));
  const isTooShort = text.length < 500;
  const hasBadTitle = /^(文档|Test|一、功能说明)/.test(doc.title || '');
  
  if ((isTooShort && text.length > 0) || hasNavMenu || hasBadTitle) {
    needsExtraction.push({
      id,
      title: doc.title,
      category: doc.category,
      currentLength: text.length,
      reason: isTooShort ? 'too_short' : (hasNavMenu ? 'has_nav_menu' : 'bad_title')
    });
  }
});

console.log(`Documents needing re-extraction: ${needsExtraction.length}`);
console.log('\nBy category:');
const byCat = {};
needsExtraction.forEach(d => {
  byCat[d.category] = byCat[d.category] || [];
  byCat[d.category].push(d);
});
Object.entries(byCat).sort((a,b) => b[1].length - a[1].length).forEach(([cat, docs]) => {
  console.log(`  Cat ${cat}: ${docs.length} docs`);
  docs.forEach(d => console.log(`    ${d.id}: ${d.title?.substring(0,30)} (${d.currentLength} chars, ${d.reason})`));
});

// Save the list for processing
fs.writeFileSync(
  path.join(__dirname, 'help-output', 'needs-extraction.json'),
  JSON.stringify(needsExtraction, null, 2)
);
console.log('\nSaved to needs-extraction.json');

// Output a compact list for the browser agent
const compact = needsExtraction.map(d => `${d.id}|${d.category}|${d.title?.substring(0,50)}`);
console.log('\nCompact list:');
compact.forEach(c => console.log(c));