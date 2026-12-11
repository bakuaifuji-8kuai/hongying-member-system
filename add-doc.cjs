const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'help-output', 'browser-extracted-v3.json');

function addDoc(id, title, category, text, url = '', images = []) {
  const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  
  data[id] = {
    id,
    title,
    category,
    url: url || `https://account.lzstack.com/help/mall/guide?id=${id}&category=${category}`,
    text,
    images
  };
  
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  console.log(`Added/Updated doc ${id}: ${title} (${text.length} chars). Total: ${Object.keys(data).length}`);
}

// Read args from command line
const args = process.argv.slice(2);

if (args[0] === '--batch') {
  // Batch mode: read JSON file with array of docs
  if (args.length < 2) {
    console.log('Usage: node add-doc.cjs --batch <json-file>');
    process.exit(1);
  }
  const docs = JSON.parse(fs.readFileSync(args[1], 'utf-8'));
  docs.forEach(d => addDoc(d.id, d.title, d.category, d.text, d.url, d.images || []));
} else {
  if (args.length < 4) {
    console.log('Usage: node add-doc.cjs <id> <title> <category> <text-file> [url]');
    process.exit(1);
  }
  const [id, title, category, textFile, url] = args;
  const text = fs.readFileSync(textFile, 'utf-8');
  addDoc(id, title, category, text, url);
}