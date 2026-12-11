const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

async function extractAll() {
  const todoIds = JSON.parse(fs.readFileSync('help-output/todo-ids.json', 'utf8'));
  const docsDir = 'help-output/docs';
  
  // Check which docs already exist with good content
  const existingFiles = fs.readdirSync(docsDir);
  const existingIds = new Set();
  
  // Load existing docs to check content quality
  for (const file of existingFiles) {
    if (file.endsWith('.json')) {
      try {
        const data = JSON.parse(fs.readFileSync(path.join(docsDir, file), 'utf8'));
        if (data.text && data.text.length > 200) {
          existingIds.add(data.id || file.replace('.json', ''));
        }
      } catch (e) {}
    }
  }
  
  console.log(`Already have ${existingIds.size} docs with good content`);
  
  // Filter out already extracted ones
  const toExtract = todoIds.filter(d => !existingIds.has(d.id) && !existingIds.has(d.id.replace('UGC', '')));
  
  console.log(`Need to extract ${toExtract.length} docs`);
  
  // Launch browser
  console.log('Launching browser...');
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  });
  
  const page = await context.newPage();
  
  // Extract function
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
      
      await page.goto(url, { waitUntil: 'networkidle', timeout: 15000 }).catch(async () => {
        // Try with domcontentloaded instead
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
      });
      
      // Wait for content to load
      await page.waitForSelector('.title_index_3nSX5S, h1', { timeout: 5000 }).catch(() => {});
      await page.waitForTimeout(1500);
      
      const data = await extractPage();
      
      if (data.title && data.text.length > 100) {
        const saveData = {
          id: doc.id,
          title: data.title,
          text: data.text,
          images: data.images
        };
        
        // Save to file
        const filePath = path.join(docsDir, `${doc.id}.json`);
        fs.writeFileSync(filePath, JSON.stringify(saveData, null, 2));
        
        console.log(`  ✓ OK: ${data.title} (text:${data.text.length}, imgs:${data.images.length})`);
        success++;
      } else {
        console.log(`  ✗ No content (title:${data.title}, text:${data.text.length})`);
        
        // Try with HTML approach as fallback
        const htmlData = await page.evaluate(() => {
          const contentEl = document.querySelector('.w-e-text_index_RdJali');
          return contentEl ? contentEl.innerHTML.substring(0, 20000) : '';
        });
        
        if (htmlData && htmlData.length > 100) {
          const saveData = {
            id: doc.id,
            title: doc.title,
            text: data.text,
            html: htmlData,
            images: data.images
          };
          
          const filePath = path.join(docsDir, `${doc.id}.json`);
          fs.writeFileSync(filePath, JSON.stringify(saveData, null, 2));
          console.log(`  ✓ Saved with HTML fallback (${htmlData.length} chars)`);
          success++;
        } else {
          fail++;
        }
      }
    } catch (err) {
      console.log(`  ✗ Error: ${err.message}`);
      fail++;
    }
    
    // Progress save every 10 docs
    if ((i + 1) % 10 === 0) {
      console.log(`  --- Progress: ${success} ok, ${fail} failed ---`);
    }
  }
  
  await browser.close();
  
  console.log(`\n=== Summary ===`);
  console.log(`Total: ${toExtract.length}`);
  console.log(`Success: ${success}`);
  console.log(`Failed: ${fail}`);
}

extractAll().catch(console.error);
