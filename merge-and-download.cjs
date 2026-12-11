const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
const IMAGES_DIR = path.join(OUTPUT_DIR, 'images');
const DOCS_DIR = path.join(OUTPUT_DIR, 'docs');

// Read the combined data file
const combinedPath = path.join(OUTPUT_DIR, 'all-docs-combined.json');
let combined = {};
if (fs.existsSync(combinedPath)) {
  combined = JSON.parse(fs.readFileSync(combinedPath, 'utf-8'));
  console.log(`Loaded ${Object.keys(combined).length} docs from combined file`);
}

// Read individual doc files
if (fs.existsSync(DOCS_DIR)) {
  const files = fs.readdirSync(DOCS_DIR).filter(f => f.endsWith('.json'));
  console.log(`Found ${files.length} individual doc files`);
  files.forEach(file => {
    try {
      const doc = JSON.parse(fs.readFileSync(path.join(DOCS_DIR, file), 'utf-8'));
      if (doc.id && !combined[doc.id]) {
        combined[doc.id] = doc;
      }
    } catch (e) {
      // Skip invalid files
    }
  });
}

console.log(`Total docs after merging: ${Object.keys(combined).length}`);

// Download image function
function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    };
    protocol.get(url, options, (response) => {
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
      if (downloaded % 20 === 0) console.log(`  Progress: ${downloaded}/${allImages.size}`);
    } catch (e) {
      failed++;
      // Continue even if one image fails
    }
  }
  
  console.log(`Download complete: ${downloaded} succeeded, ${failed} failed`);
}

// Main execution
async function main() {
  // Save merged data
  const outputPath = path.join(OUTPUT_DIR, 'all-docs-merged.json');
  fs.writeFileSync(outputPath, JSON.stringify(combined, null, 2), 'utf-8');
  console.log(`\nSaved merged data to ${outputPath}`);
  
  // Download images
  await downloadAllImages(combined);
  
  console.log('\nData processing complete!');
  console.log('Next: Use the generate-word script to create the Word document');
}

main().catch(console.error);
