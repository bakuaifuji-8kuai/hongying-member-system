const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
const CHROMIUM_PATH = 'C:\\Users\\李\\AppData\\Local\\ms-playwright\\chromium-1228\\chrome-win64\\chrome.exe';

// Categories to extract (excluding 超市)
const CATEGORIES = [
  { id: '23', name: '商城' },
  { id: '24', name: '门店' },
  { id: '25', name: '客户' },
  { id: '26', name: '商品' },
  { id: '27', name: '订单' },
  { id: '28', name: '设置' },
  { id: '56', name: '运营' },
  { id: '57', name: '数据' },
  { id: '111', name: '钱包' },
  { id: '118', name: '营运' },
];

async function extractDocIds(page, categoryId) {
  console.log(`  Extracting doc IDs for category ${categoryId}...`);
  
  // Navigate to category page
  await page.goto(`https://account.lzstack.com/help/mall/guide-list?category=${categoryId}&guide=2`, {
    waitUntil: 'networkidle',
    timeout: 30000
  });
  
  await page.waitForTimeout(2000);
  
  // Extract doc IDs from the page
  const docIds = await page.evaluate(() => {
    const docs = [];
    // Try to find document links
    const items = document.querySelectorAll('[class*="ant-list-item"]');
    items.forEach(item => {
      const text = item.textContent.trim();
      const title = text.split('\n')[0].trim();
      // Check if the item has an onclick handler with the ID
      const onclick = item.getAttribute('onclick') || '';
      const idMatch = onclick.match(/id=([^&'\"]+)/);
      if (idMatch) {
        docs.push({ id: idMatch[1], title });
      }
    });
    return docs;
  });
  
  // If we couldn't extract IDs from the DOM, try clicking each item
  if (docIds.length === 0) {
    console.log('  No IDs from DOM, trying click method...');
    const items = await page.$$('[class*="ant-list-item"]');
    for (const item of items) {
      try {
        const text = await item.textContent();
        const title = text.trim().split('\n')[0].trim();
        if (title.includes('帮助文档') || title.includes('指引') || title.includes('介绍')) {
          await item.click();
          await page.waitForTimeout(2000);
          const url = page.url();
          const idMatch = url.match(/id=([^&]+)/);
          if (idMatch) {
            docIds.push({ id: idMatch[1], title });
          }
          await page.goBack({ waitUntil: 'networkidle' });
          await page.waitForTimeout(1000);
        }
      } catch (e) {
        console.log(`  Error clicking item: ${e.message}`);
      }
    }
  }
  
  // Handle pagination
  let pageNum = 1;
  let hasMore = true;
  
  while (hasMore && pageNum < 10) {
    pageNum++;
    try {
      await page.goto(`https://account.lzstack.com/help/mall/guide-list?category=${categoryId}&guide=2&page=${pageNum}`, {
        waitUntil: 'networkidle',
        timeout: 15000
      });
      await page.waitForTimeout(2000);
      
      const moreIds = await page.evaluate(() => {
        const docs = [];
        const items = document.querySelectorAll('[class*="ant-list-item"]');
        items.forEach(item => {
          const text = item.textContent.trim();
          const title = text.split('\n')[0].trim();
          const onclick = item.getAttribute('onclick') || '';
          const idMatch = onclick.match(/id=([^&'\"]+)/);
          if (idMatch) {
            docs.push({ id: idMatch[1], title });
          }
        });
        return docs;
      });
      
      if (moreIds.length === 0) {
        hasMore = false;
      } else {
        docIds.push(...moreIds);
        console.log(`  Page ${pageNum}: ${moreIds.length} docs`);
      }
    } catch (e) {
      hasMore = false;
    }
  }
  
  return docIds;
}

async function extractDocContent(page, docId, categoryId) {
  try {
    await page.goto(`https://account.lzstack.com/help/mall/guide?id=${docId}&category=${categoryId}`, {
      waitUntil: 'networkidle',
      timeout: 20000
    });
    await page.waitForTimeout(2000);
    
    const content = await page.evaluate(() => {
      const contentEl = document.querySelector('.page-content-router');
      if (!contentEl) return null;
      
      const h1 = contentEl.querySelector('h1');
      let title = h1 ? h1.textContent.trim() : '';
      
      const text = contentEl.innerText.trim();
      
      const images = Array.from(contentEl.querySelectorAll('img'))
        .map(img => img.src)
        .filter(src => src && !src.includes('svg') && !src.includes('logo') && src.startsWith('http'));
      
      return { title, text, images, url: location.href };
    });
    
    return content;
  } catch (e) {
    console.log(`  Error extracting doc ${docId}: ${e.message}`);
    return null;
  }
}

async function main() {
  console.log('=== Document Extractor (Playwright) ===\n');
  
  const browser = await chromium.launch({
    executablePath: CHROMIUM_PATH,
    headless: false
  });
  
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 }
  });
  
  const page = await context.newPage();
  
  // Load existing data
  let allData = {};
  const existingFile = path.join(OUTPUT_DIR, 'browser-extracted-v3.json');
  if (fs.existsSync(existingFile)) {
    allData = JSON.parse(fs.readFileSync(existingFile, 'utf-8'));
    console.log(`Loaded ${Object.keys(allData).length} existing docs`);
  }
  
  for (const cat of CATEGORIES) {
    console.log(`\n=== Category: ${cat.name} (${cat.id}) ===`);
    
    const docIds = await extractDocIds(page, cat.id);
    console.log(`  Found ${docIds.length} documents`);
    
    // Extract content for missing documents
    let extracted = 0;
    let skipped = 0;
    
    for (const doc of docIds) {
      if (allData[doc.id] && allData[doc.id].text && allData[doc.id].text.length > 50) {
        skipped++;
        continue;
      }
      
      const content = await extractDocContent(page, doc.id, cat.id);
      if (content && content.text && content.text.length > 50) {
        allData[doc.id] = {
          id: doc.id,
          category: cat.id,
          title: content.title || doc.title,
          text: content.text,
          images: content.images,
          url: content.url
        };
        extracted++;
        console.log(`  [${extracted}] ${doc.id}: ${doc.title} (${content.text.length} chars, ${content.images.length} images)`);
      }
      
      // Save periodically
      if (extracted % 5 === 0 && extracted > 0) {
        fs.writeFileSync(existingFile, JSON.stringify(allData, null, 2));
        console.log(`  Saved ${Object.keys(allData).length} docs`);
      }
    }
    
    console.log(`  Category ${cat.name}: ${extracted} new, ${skipped} skipped`);
  }
  
  // Final save
  fs.writeFileSync(existingFile, JSON.stringify(allData, null, 2));
  console.log(`\nFinal: ${Object.keys(allData).length} docs saved`);
  
  await browser.close();
  console.log('Done!');
}

main().catch(console.error);