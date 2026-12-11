const fs = require('fs');
const path = require('path');

// Collect all extracted data from browser tabs
// This script saves individual doc JSONs and a combined file

const docsDir = path.join(__dirname, 'help-output', 'docs');
if (!fs.existsSync(docsDir)) fs.mkdirSync(docsDir, { recursive: true });

// We'll read from the browser's localStorage or save directly
// For now, create a script that the browser can use

const combined = {};

// The docs extracted so far will be saved by browser
// This script just prepares the directories

console.log('Ready to save extracted documents');
console.log('Docs directory:', docsDir);
