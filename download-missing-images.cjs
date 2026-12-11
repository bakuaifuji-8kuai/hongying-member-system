const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const DATA_FILE = path.join(__dirname, 'help-output', 'browser-extracted-v3.json');
const IMG_DIR = path.join(__dirname, 'help-output', 'images-downloaded');

const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));

// Find missing images
const missing = new Set();
Object.values(data).forEach(doc => {
  (doc.images || []).forEach(url => {
    const fn = url.split('/').pop();
    if (!fs.existsSync(path.join(IMG_DIR, fn))) {
      missing.add(url);
    }
  });
});

console.log('Missing images:', missing.size);

async function downloadImage(url) {
  return new Promise((resolve) => {
    let filename = url.split('/').pop();
    // Remove query parameters for filename
    filename = filename.split('?')[0];
    if (!filename) {
      resolve(false);
      return;
    }
    const destPath = path.join(IMG_DIR, filename);
    const mod = url.startsWith('https') ? https : http;
    
    const timeout = setTimeout(() => {
      resolve(false);
    }, 15000);
    
    mod.get(url, (res) => {
      clearTimeout(timeout);
      if (res.statusCode === 200) {
        const file = fs.createWriteStream(destPath);
        res.pipe(file);
        file.on('finish', () => { file.close(); resolve(true); });
      } else {
        resolve(false);
      }
    }).on('error', () => {
      clearTimeout(timeout);
      resolve(false);
    });
  });
}

async function main() {
  let done = 0;
  let failed = 0;
  
  for (const url of missing) {
    const success = await downloadImage(url);
    done++;
    if (success) {
      console.log('Downloaded: ' + url.split('/').pop() + ' (' + done + '/' + missing.size + ')');
    } else {
      failed++;
      console.log('Failed: ' + url.split('/').pop());
    }
  }
  console.log('Done. Downloaded ' + (done - failed) + ' images, ' + failed + ' failed.');
}

main();