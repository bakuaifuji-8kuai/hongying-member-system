const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
const DOC_IDS_FILE = path.join(OUTPUT_DIR, 'doc-ids-to-extract.json');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'extracted-batch.json');

const docIds = JSON.parse(fs.readFileSync(DOC_IDS_FILE, 'utf-8'));

// Generate the batch extraction script for browser
const batchScript = `
// Batch extraction script
const docIds = ${JSON.stringify(docIds)};
const results = {};
let currentIndex = 0;

function extractCurrentDoc() {
  if (currentIndex >= docIds.length) {
    // All done, save results
    const xhr = new XMLHttpRequest();
    xhr.open('POST', 'http://127.0.0.1:3000/save-batch', false);
    xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.send(JSON.stringify(results));
    
    console.log('All ' + Object.keys(results).length + ' docs extracted successfully!');
    return;
  }
  
  const docInfo = docIds[currentIndex];
  const url = 'https://account.lzstack.com/help/mall/guide?id=' + docInfo.id + '&category=' + docInfo.catId;
  
  console.log('Processing ' + (currentIndex + 1) + '/' + docIds.length + ': ' + docInfo.id + ' (' + docInfo.catName + ')');
  
  // Store results so far and navigate
  localStorage.setItem('extracting_results', JSON.stringify(results));
  localStorage.setItem('extracting_index', currentIndex.toString());
  
  // Navigate to next document
  window.location.href = url;
}

function extractContent() {
  const docInfo = docIds[currentIndex];
  
  const result = {
    id: docInfo.id,
    catId: docInfo.catId,
    catName: docInfo.catName,
    url: window.location.href,
    title: document.title.replace(/-灵智数字化方案$/, ''),
    text: '',
    images: []
  };
  
  // Use the correct selector
  const contentEl = document.querySelector('.page-content-router') || 
                   document.querySelector('.page-content') || 
                   document.body;
  
  result.text = contentEl ? contentEl.innerText : '';
  
  // Extract images
  const imgs = contentEl ? contentEl.querySelectorAll('img') : document.querySelectorAll('img');
  for (let i = 0; i < imgs.length; i++) {
    const src = imgs[i].src;
    if (src && src.includes('image.lzstack.com')) {
      result.images.push(src);
    }
  }
  
  results[docInfo.id] = result;
  
  console.log('Extracted: ' + result.id + ' - ' + result.title + ' | Text: ' + result.text.length + ' chars | Images: ' + result.images.length);
  
  currentIndex++;
  extractCurrentDoc();
}

// Check if we have a saved state
const savedIndex = parseInt(localStorage.getItem('extracting_index') || '0');
const savedResults = JSON.parse(localStorage.getItem('extracting_results') || '{}');

currentIndex = savedIndex;
Object.assign(results, savedResults);

console.log('Resuming from index ' + currentIndex + ', already extracted ' + Object.keys(results).length + ' docs');

// Start extraction
if (currentIndex < docIds.length) {
  // Wait for page to load before extracting
  setTimeout(extractContent, 2000);
} else {
  // All done
  console.log('All docs already extracted!');
  const xhr = new XMLHttpRequest();
  xhr.open('POST', 'http://127.0.0.1:3000/save-batch', false);
  xhr.setRequestHeader('Content-Type', 'application/json');
  xhr.send(JSON.stringify(results));
}
`;

const scriptFile = path.join(OUTPUT_DIR, 'batch-extraction-script.js');
fs.writeFileSync(scriptFile, batchScript);
console.log(`Batch extraction script written to: ${scriptFile}`);
console.log(`Total docs to extract: ${docIds.length}`);
console.log(`\nTo use this script:`);
console.log(`1. Open a document page in the browser`);
console.log(`2. Open browser console (F12)`);
console.log(`3. Paste and run the script content`);
console.log(`4. The script will automatically navigate through all documents`);
