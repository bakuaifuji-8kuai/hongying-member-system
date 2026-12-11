const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

async function extractAll() {
  const todoIds = JSON.parse(fs.readFileSync('help-output/todo-ids.json', 'utf8'));
  const docsDir = 'help-output/docs';
  
  // Check which docs already exist with good content
  const existingFiles = fs.readdirSync(docsDir);
  const existingIds = new Set();
  
  for (const file of existingFiles) {
    if (file.endsWith('.json')) {
      try {
        const data = JSON.parse(fs.readFileSync(path.join(docsDir, file), 'utf8'));
        if (data.text && data.text.length > 200 && data.images && data.images.length > 0) {
          existingIds.add(data.id || file.replace('.json', ''));
        }
      } catch (e) {}
    }
  }
  
  console.log(`Already have ${existingIds.size} docs with good content (text>200 and has images)`);
  
  // Filter out already extracted ones
  const toExtract = todoIds.filter(d => !existingIds.has(d.id));
  
  console.log(`Need to extract ${toExtract.length} docs`);
  
  // Launch browser
  console.log('Launching browser...');
  
  // Try to find Chrome executable
  const chromePaths = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Users\\李\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Users\\李\\AppData\\Local\\MSPlaywright\\chrome-win\\chrome.exe',
  ];
  
  let executablePath = null;
  for (const p of chromePaths) {
    if (fs.existsSync(p)) {
      executablePath = p;
      break;
    }
  }
  
  let browser;
  try {
    if (executablePath) {
      console.log(`Using Chrome: ${executablePath}`);
      browser = await puppeteer.launch({ 
        executablePath,
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });
    } else {
      console.log('No Chrome found, trying default Puppeteer...');
      browser = await puppeteer.launch({ 
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });
    }
  } catch (err) {
    console.log('Puppeteer launch failed:', err.message);
    
    // Fallback: Try to use the existing MCP browser via CDP
    console.log('Attempting to connect to existing browser...');
    try {
      browser = await puppeteer.connect({
        browserURL: 'http://localhost:9222'
      });
    } catch (err2) {
      console.log('Cannot connect to existing browser either.');
      console.log('Will use MCP browser tools instead.');
      return { success: false, reason: 'no browser', toExtract: toExtract.length };
    }
  }
  
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720 });
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
  
  const extractPage = async () => {
    return await page.evaluate(() => {
      const titleEl = document.querySelector('.title_index_3nSX5S') || document.querySelector('h1');
      const contentEl = document.querySelector('.w-e-text_index_RdJali');
      const title = titleEl ? titleEl.textContent.trim() : document.title.split('-')[0].trim();
      const text = contentEl ? contentEl.innerText : '';
      const html = contentEl ? contentEl.innerHTML : '';
      
      const imgRegex = /<img[^>]*src=["']([^"']+)["'][^>]*>/g;
      let match;
      const images = [];
      const seen = {};
      while ((match = imgRegex.exec(html)) !== null) {
        const src = match[1];
        if (!seen[src] && !src.includes('logo') && !src.includes('icon')) {
          seen[src] = true;
          images.push(src);
        }
      }
      return { title, text, html, images };
    });
  };
  
  let success = 0;
  let fail = 0;
  
  for (let i = 0; i < toExtract.length; i++) {
    const doc = toExtract[i];
    try {
      const url = `https://account.lzstack.com/help/mall/guide?id=${doc.id}&category=56`;
      console.log(`[${i+1}/${toExtract.length}] Fetching ${doc.id} - ${doc.title}`);
      
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
      await page.waitForSelector('.title_index_3nSX5S, h1', { timeout: 5000 }).catch(() => {});
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const data = await extractPage();
      
      if (data.title && data.text.length > 50) {
        const saveData = {
          id: doc.id,
          title: data.title,
          text: data.text,
          images: data.images
        };
        
        const filePath = path.join(docsDir, `${doc.id}.json`);
        fs.writeFileSync(filePath, JSON.stringify(saveData, null, 2));
        
        console.log(`  ✓ OK: ${data.title} (text:${data.text.length}, imgs:${data.images.length})`);
        success++;
      } else {
        console.log(`  ✗ No content (title:${data.title}, text:${data.text.length})`);
        fail++;
      }
    } catch (err) {
      console.log(`  ✗ Error: ${err.message}`);
      fail++;
    }
    
    if ((i + 1) % 10 === 0) {
      console.log(`  --- Progress: ${success} ok, ${fail} failed ---`);
    }
  }
  
  await browser.close();
  
  console.log(`\n=== Summary ===`);
  console.log(`Total: ${toExtract.length}`);
  console.log(`Success: ${success}`);
  console.log(`Failed: ${fail}`);
  return { success: true, extracted: success };
}

extractAll().then(result => {
  console.log('Result:', JSON.stringify(result));
}).catch(err => {
  console.error('Fatal:', err);
});
