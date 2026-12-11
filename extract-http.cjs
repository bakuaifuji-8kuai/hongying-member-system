const fs = require('fs');
const http = require('https');
const path = require('path');

const todoIds = JSON.parse(fs.readFileSync('help-output/todo-ids.json', 'utf8'));
const docsDir = 'help-output/docs';

async function fetchPage(id) {
  return new Promise((resolve, reject) => {
    const url = `https://account.lzstack.com/help/mall/guide?id=${id}&category=56`;
    const req = http.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Cookie': 'token=test'
      }
    }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => resolve(data));
    });
    req.on('error', reject);
    req.setTimeout(10000, () => {
      req.destroy();
      reject(new Error('Timeout'));
    });
  });
}

function extractFromHtml(html, id) {
  // Try to extract title and content from HTML
  // The page is a React SPA, so content may not be directly in HTML
  // Let's check if there's embedded data or if we need browser rendering
  
  const titleMatch = html.match(/<title[^>]*>([^<]*)<\/title>/);
  const title = titleMatch ? titleMatch[1] : '';
  
  // Look for any JSON data embedded in the page
  const jsonMatch = html.match(/window\.__INITIAL_STATE__\s*=\s*({[\s\S]*?});/);
  if (jsonMatch) {
    try {
      const data = JSON.parse(jsonMatch[1]);
      return { id, title: 'Found in state', text: JSON.stringify(data).substring(0, 500), images: [], fromState: true };
    } catch (e) {}
  }
  
  // Check for meta description
  const metaMatch = html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"[^>]*>/);
  const metaDesc = metaMatch ? metaMatch[1] : '';
  
  // Check if content is in a script tag with preloaded state
  const preloadMatch = html.match(/<script[^>]*>[\s\S]*?window\.__\w+\s*=\s*({[\s\S]*?})<\/script>/g);
  
  return {
    id,
    title,
    text: metaDesc,
    images: [],
    htmlLength: html.length,
    hasPreload: !!preloadMatch
  };
}

async function main() {
  const results = [];
  const errors = [];
  
  for (let i = 0; i < todoIds.length; i++) {
    const doc = todoIds[i];
    try {
      console.log(`[${i+1}/${todoIds.length}] Fetching ${doc.id} - ${doc.title}...`);
      const html = await fetchPage(doc.id);
      const extracted = extractFromHtml(html, doc.id);
      extracted.title = extracted.title || doc.title;
      
      // Only save if we got meaningful content
      if (extracted.text && extracted.text.length > 50) {
        const filePath = path.join(docsDir, `${doc.id}.json`);
        fs.writeFileSync(filePath, JSON.stringify(extracted, null, 2));
        console.log(`  ✓ Saved: ${filePath} (text: ${extracted.text.length} chars)`);
        results.push(doc.id);
      } else {
        console.log(`  ✗ No content found (text: ${extracted.text?.length || 0})`);
        // Save anyway with what we have
        const filePath = path.join(docsDir, `${doc.id}.json`);
        fs.writeFileSync(filePath, JSON.stringify(extracted, null, 2));
        results.push(doc.id);
      }
    } catch (err) {
      console.log(`  ✗ Error: ${err.message}`);
      errors.push({ id: doc.id, error: err.message });
    }
  }
  
  console.log(`\n=== Summary ===`);
  console.log(`Total: ${todoIds.length}`);
  console.log(`Saved: ${results.length}`);
  console.log(`Errors: ${errors.length}`);
  if (errors.length > 0) {
    console.log('Errors:', JSON.stringify(errors.slice(0, 5)));
  }
}

main().catch(console.error);
