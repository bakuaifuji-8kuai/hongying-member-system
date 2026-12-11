const fs = require('fs');
const path = require('path');

// Get browser data from command line or use existing data
const browserDataPath = path.join(__dirname, 'help-output', 'browser-all-extracted.json');

// Read the JSON data passed as argument or from file
if (process.argv[2]) {
  const data = JSON.parse(process.argv[2]);
  fs.writeFileSync(browserDataPath, JSON.stringify(data, null, 2), 'utf-8');
  console.log(`Saved ${Object.keys(data).length} docs to ${browserDataPath}`);
} else {
  console.log('Usage: node save-browser-data.cjs <json-data>');
  console.log('Or write data directly to:', browserDataPath);
}
