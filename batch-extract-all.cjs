// This script will fetch all remaining docs and merge with browser-extracted ones
const https = require('https');
const fs = require('fs');
const path = require('path');

const docIds = [
  '20251231','2025G','2025X','2025P','20250320',
  'UGC202503041510453','UGC202503041132389',
  'UGC202412051620123','UGC202412051533319','UGC202412051530036',
  '20241205','20240819','20240821','20240820',
  'UGC202408081102580','UGC202408071108599','UGC202408011025185',
  'UGC202407301850176','UGC202407301808041',
  '072303','072302','072301',
  'UGC202311161354108','UGC202311161041108',
  'UGC202311151732379','UGC202311151718317',
  'UGC202311141122281','UGC202311141058385',
  '9771',
  'UGC202307051527402','UGC202307051515424','UGC202307051502048',
  'UGC202307051455488','UGC202307051453008','UGC202307051451178','UGC202307051435305',
  '3048','8965','0837','0865','3411','312',
  '9731',
  'UGC202209081820047','UGC202208111754167','UGC202208111751174',
  '977','936','827',
  'UGC202207151200513',
  '423',
  'UGC202205131156511',
  '29379','0893','97263','23123','123666',
  '1008','1254','1212','129',
  '1005','1004','1003','1006','1002','12544','12455',
  'UGC202109031916364','0833','1001','123464','125685','12636','112546','1009','1010'
];

// Load already extracted data from browser
let extracted = {};
const extractedPath = path.join(__dirname, 'help-output', 'browser-extracted.json');
if (fs.existsSync(extractedPath)) {
  extracted = JSON.parse(fs.readFileSync(extractedPath, 'utf-8'));
  console.log(`Loaded ${Object.keys(extracted).length} docs from browser extraction`);
}

// Load existing doc JSONs
const docsDir = path.join(__dirname, 'help-output', 'docs');
if (fs.existsSync(docsDir)) {
  const files = fs.readdirSync(docsDir).filter(f => f.endsWith('.json'));
  let mergedCount = 0;
  for (const file of files) {
    try {
      const filePath = path.join(docsDir, file);
      const doc = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      if (doc && doc.id && doc.text && doc.text.length > 50) {
        // Only use if we don't already have it and it has real content
        if (!extracted[doc.id] || extracted[doc.id].text.length < doc.text.length) {
          extracted[doc.id] = {
            id: doc.id,
            title: doc.title || '',
            text: doc.text,
            images: doc.images || []
          };
          mergedCount++;
        }
      }
    } catch (e) {
      // Skip invalid files
    }
  }
  console.log(`Merged ${mergedCount} docs from local files`);
}

function fetchDoc(id) {
  return new Promise((resolve) => {
    const url = `https://account.lzstack.com/help/mall/guide?id=${id}&category=56`;
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
        'Cookie': 'mobile=15521295912; SERVERID=127.0.0.1:10080'
      },
      timeout: 10000
    };
    
    https.get(url, options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          // Extract title
          const titleMatch = data.match(/<h1[^>]*>([^<]+)<\/h1>/);
          const title = titleMatch ? titleMatch[1].trim() : id;
          
          // Extract text from the content area
          const textMatch = data.match(/class="[^"]*content[^"]*"[^>]*>([\s\S]*?)<\/div>/);
          let text = '';
          if (textMatch) {
            text = textMatch[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
          }
          
          // Extract images
          const imgRegex = /<img[^>]*src=["']([^"']+)["'][^>]*>/g;
          let match;
          const images = [];
          const seen = {};
          while ((match = imgRegex.exec(data)) !== null) {
            const src = match[1];
            if (!seen[src] && src.includes('image.lzstack.com') && !src.includes('logo') && !src.includes('icon')) {
              seen[src] = true;
              images.push(src);
            }
          }
          
          if (text.length > 20) {
            resolve({ id, title, text, images });
          } else {
            resolve(null);
          }
        } catch (e) {
          resolve(null);
        }
      });
    }).on('error', () => {
      resolve(null);
    }).on('timeout', () => {
      resolve(null);
    });
  });
}

async function main() {
  // Find IDs we still need to extract
  const needToExtract = docIds.filter(id => !extracted[id] || !extracted[id].text || extracted[id].text.length < 50);
  console.log(`Need to extract ${needToExtract} more docs out of ${docIds.length} total`);
  
  // Extract remaining docs
  let extractedCount = 0;
  for (let i = 0; i < needToExtract.length; i++) {
    const id = needToExtract[i];
    const result = await fetchDoc(id);
    if (result) {
      extracted[id] = result;
      extractedCount++;
      console.log(`Extracted ${extractedCount}/${needToExtract.length}: ${id} - ${result.title}`);
    } else {
      console.log(`Failed/empty: ${id}`);
    }
    // Small delay to avoid overwhelming the server
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  
  // Save final results
  const outputPath = path.join(__dirname, 'help-output', 'all-docs-extracted.json');
  fs.writeFileSync(outputPath, JSON.stringify(extracted, null, 2), 'utf-8');
  
  console.log(`\n=== Final Summary ===`);
  console.log(`Total docs extracted: ${Object.keys(extracted).length}`);
  
  let totalText = 0;
  let totalImages = 0;
  for (const key of Object.keys(extracted)) {
    totalText += extracted[key].text ? extracted[key].text.length : 0;
    totalImages += extracted[key].images ? extracted[key].images.length : 0;
  }
  console.log(`Total text characters: ${totalText}`);
  console.log(`Total images: ${totalImages}`);
  console.log(`Output saved to: ${outputPath}`);
}

main().catch(console.error);
