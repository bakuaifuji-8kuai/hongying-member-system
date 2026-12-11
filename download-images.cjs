const https = require('https');
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'help-output', 'browser-extracted-v3.json');
const IMG_DIR = path.join(__dirname, 'help-output', 'images-downloaded');
const PROGRESS_FILE = path.join(__dirname, 'help-output', 'download-progress.json');

if (!fs.existsSync(IMG_DIR)) fs.mkdirSync(IMG_DIR, { recursive: true });

// Load progress
let progress = {};
if (fs.existsSync(PROGRESS_FILE)) {
  progress = JSON.parse(fs.readFileSync(PROGRESS_FILE, 'utf-8'));
}

const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));

// Collect all image URLs from all documents
const allUrls = new Map(); // url -> docIds that use it
Object.entries(data).forEach(([docId, doc]) => {
  (doc.images || []).forEach(url => {
    if (!allUrls.has(url)) allUrls.set(url, []);
    allUrls.get(url).push(docId);
  });
});

console.log(`Total unique image URLs to download: ${allUrls.size}`);
console.log(`Already downloaded: ${Object.keys(progress).length}`);

let downloaded = 0;
let failed = 0;
let skipped = 0;

async function downloadImage(url) {
  return new Promise((resolve) => {
    const filename = url.split('/').pop();
    const localPath = path.join(IMG_DIR, filename);
    
    // Skip if already downloaded
    if (progress[url] && fs.existsSync(localPath) && fs.statSync(localPath).size > 0) {
      skipped++;
      resolve({ url, status: 'skipped' });
      return;
    }
    
    const timeout = setTimeout(() => {
      resolve({ url, status: 'timeout' });
    }, 15000);
    
    https.get(url, (res) => {
      clearTimeout(timeout);
      if (res.statusCode === 200) {
        const file = fs.createWriteStream(localPath);
        res.pipe(file);
        file.on('finish', () => {
          file.close();
          progress[url] = { filename, size: fs.statSync(localPath).size };
          downloaded++;
          // Save progress periodically
          if (downloaded % 10 === 0) {
            fs.writeFileSync(PROGRESS_FILE, JSON.stringify(progress, null, 2));
            console.log(`Progress: ${downloaded} downloaded, ${failed} failed, ${skipped} skipped`);
          }
          resolve({ url, status: 'ok' });
        });
        file.on('error', () => {
          failed++;
          resolve({ url, status: 'error' });
        });
      } else {
        failed++;
        resolve({ url, status: 'http_error', code: res.statusCode });
      }
    }).on('error', (e) => {
      clearTimeout(timeout);
      failed++;
      resolve({ url, status: 'error', error: e.message });
    });
  });
}

async function downloadAll() {
  const urls = Array.from(allUrls.keys());
  
  // Download in batches of 10 for parallelism
  const BATCH_SIZE = 10;
  for (let i = 0; i < urls.length; i += BATCH_SIZE) {
    const batch = urls.slice(i, i + BATCH_SIZE);
    await Promise.all(batch.map(url => downloadImage(url)));
  }
  
  // Save final progress
  fs.writeFileSync(PROGRESS_FILE, JSON.stringify(progress, null, 2));
  
  console.log(`\nDownload complete!`);
  console.log(`Downloaded: ${downloaded}`);
  console.log(`Failed: ${failed}`);
  console.log(`Skipped (already exist): ${skipped}`);
  console.log(`Total: ${urls.length}`);
}

downloadAll().then(() => {
  // Verify
  const files = fs.readdirSync(IMG_DIR);
  console.log(`\nFiles in ${IMG_DIR}: ${files.length}`);
}).catch(e => console.error('Fatal:', e));