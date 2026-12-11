const fs = require('fs');

// Source 1: From browser (95 items, actual IDs used by website)
const browserList = JSON.parse(fs.readFileSync('help-output/op_doc_list.json', 'utf8'));

// Source 2: From doc-ids.json (40 items with some title info for the 15 missing ones)
const docIds = JSON.parse(fs.readFileSync('help-output/doc-ids.json', 'utf8'));

// Create a lookup from docIds - both original ID and potential actual ID
const docIdLookup = new Map();
for (const doc of docIds) {
  docIdLookup.set(doc.id, doc.title);
  if (doc.id.startsWith('UGC')) {
    docIdLookup.set(doc.id.substring(3), doc.title);
  }
}

// Merge: use browser list as base (95 items), add title info from docIds
const merged = [];
const seen = new Set();

for (const item of browserList) {
  if (seen.has(item.id)) continue;
  seen.add(item.id);
  const titleFromDocIds = docIdLookup.get(item.id);
  merged.push({
    id: item.id,
    title: titleFromDocIds || item.title,
    fromBrowser: true
  });
}

// Add the 10 missing docs that are NOT in browser list
const browserIds = new Set(browserList.map(b => b.id));
const missingDocs = docIds.filter(d => {
  const actualId = d.id.startsWith('UGC') ? d.id.substring(3) : d.id;
  return !browserIds.has(d.id) && !browserIds.has(actualId);
});

for (const doc of missingDocs) {
  if (!seen.has(doc.id)) {
    seen.add(doc.id);
    merged.push({
      id: doc.id,
      title: doc.title,
      fromBrowser: false,
      offline: true
    });
  }
}

fs.writeFileSync('help-output/doc-ids-full.json', JSON.stringify(merged, null, 2));
console.log('Total:', merged.length);
console.log('Online:', merged.filter(m => m.fromBrowser).length);
console.log('Offline:', merged.filter(m => m.offline).length);
