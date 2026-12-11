const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

// Configuration
const OUTPUT_DIR = path.join(__dirname, 'help-output');
const IMAGES_DIR = path.join(OUTPUT_DIR, 'images');
const DOCS_DIR = path.join(OUTPUT_DIR, 'docs');

// Ensure directories exist
if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });
if (!fs.existsSync(IMAGES_DIR)) fs.mkdirSync(IMAGES_DIR, { recursive: true });
if (!fs.existsSync(DOCS_DIR)) fs.mkdirSync(DOCS_DIR, { recursive: true });

// Read browser extracted data passed via stdin or from file
let browserData = {};
if (process.argv[2]) {
  try {
    browserData = JSON.parse(process.argv[2]);
  } catch (e) {
    console.error('Failed to parse input:', e.message);
    process.exit(1);
  }
}

// Save browser data to file
const browserDataPath = path.join(OUTPUT_DIR, 'browser-all-extracted.json');
fs.writeFileSync(browserDataPath, JSON.stringify(browserData, null, 2), 'utf-8');
console.log(`Saved ${Object.keys(browserData).length} docs to ${browserDataPath}`);

// Download image function
function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    protocol.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        downloadImage(response.headers.location, filepath).then(resolve).catch(reject);
        return;
      }
      if (response.statusCode !== 200) {
        reject(new Error(`HTTP ${response.statusCode} for ${url}`));
        return;
      }
      const fileStream = fs.createWriteStream(filepath);
      response.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close();
        resolve(filepath);
      });
      fileStream.on('error', reject);
    }).on('error', reject);
  });
}

// Download all images
async function downloadAllImages(docs) {
  const allImages = new Set();
  Object.values(docs).forEach(doc => {
    if (doc.images) {
      doc.images.forEach(img => allImages.add(img));
    }
  });
  
  console.log(`\nDownloading ${allImages.size} images...`);
  let downloaded = 0;
  let failed = 0;
  
  for (const url of allImages) {
    try {
      const filename = url.split('/').pop().split('?')[0];
      const filepath = path.join(IMAGES_DIR, filename);
      if (!fs.existsSync(filepath)) {
        await downloadImage(url, filepath);
      }
      downloaded++;
      if (downloaded % 10 === 0) console.log(`  Progress: ${downloaded}/${allImages.size}`);
    } catch (e) {
      failed++;
      // Continue even if one image fails
    }
  }
  
  console.log(`Download complete: ${downloaded} succeeded, ${failed} failed`);
}

// Main execution
async function main() {
  console.log(`Processing ${Object.keys(browserData).length} documents...`);
  
  // Save individual doc files
  for (const [id, doc] of Object.entries(browserData)) {
    const docPath = path.join(DOCS_DIR, `${id}.json`);
    fs.writeFileSync(docPath, JSON.stringify(doc, null, 2), 'utf-8');
  }
  console.log(`Saved individual doc files to ${DOCS_DIR}`);
  
  // Download images
  await downloadAllImages(browserData);
  
  console.log('\nData processing complete!');
  console.log('Next: Run generate-word.cjs to create the Word document');
}

main().catch(console.error);
