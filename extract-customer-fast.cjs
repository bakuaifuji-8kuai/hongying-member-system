const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
const CHROMIUM_PATH = 'C:\\Users\\李\\AppData\\Local\\ms-playwright\\chromium-1228\\chrome-win64\\chrome.exe';

// 使用用户Chrome配置文件（保持登录状态）
const USER_DATA_DIR = process.env.LOCALAPPDATA + '\\Google\\Chrome\\User Data';

const CATEGORY_ID = '25';

async function extractDocContent(page, docId) {
  try {
    const url = `https://account.lzstack.com/help/mall/guide?id=${docId}&category=${CATEGORY_ID}`;
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(3000);
    
    const content = await page.evaluate(() => {
      const el = document.querySelector('.page-content-router');
      if (!el) return null;
      const text = el.innerText.trim();
      const images = Array.from(el.querySelectorAll('img')).map(i => i.src).filter(s => s.startsWith('http'));
      return { text, images };
    });
    return content;
  } catch (e) {
    return null;
  }
}

async function main() {
  console.log('Launching browser with user profile...');
  
  let browser;
  try {
    browser = await chromium.launchPersistentContext(USER_DATA_DIR, {
      executablePath: CHROMIUM_PATH,
      headless: false,
      channel: 'chrome'
    });
  } catch (e) {
    console.log('Cannot use profile (Chrome may be open). Trying without profile...');
    browser = await chromium.launch({
      executablePath: CHROMIUM_PATH,
      headless: false
    });
    browser = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  }
  
  const page = browser.pages ? browser.pages()[0] : await browser.newPage();
  
  // 等待用户登录
  await page.goto('https://account.lzstack.com/help/mall/guide?id=965&category=25', { waitUntil: 'domcontentloaded', timeout: 30000 });
  
  console.log('Checking login status...');
  let loggedIn = false;
  for (let i = 0; i < 60; i++) {
    await page.waitForTimeout(2000);
    try {
      const has = await page.evaluate(() => {
        const el = document.querySelector('.page-content-router');
        return el && el.innerText.length > 100;
      });
      if (has) { loggedIn = true; break; }
    } catch (e) {}
    if (i % 5 === 4) console.log(`  Waiting... ${(i+1)*2}s`);
  }
  
  if (!loggedIn) {
    console.log('Not logged in. Please log in and re-run.');
    return;
  }
  
  console.log('Logged in! Starting extraction...');
  
  // 加载已有数据
  let allData = {};
  const existingFile = path.join(OUTPUT_DIR, 'browser-extracted-v3.json');
  if (fs.existsSync(existingFile)) {
    allData = JSON.parse(fs.readFileSync(existingFile, 'utf-8'));
  }
  
  // 需要提取的客户文档ID（从实际系统获取）
  const ids = [
    '20220713001', '123777', '20220712001', '20220711001', '20220709001',
    '1254', 'UGC202508041356400', '072301', '072302', '072303'
  ];
  
  let extracted = 0;
  for (const id of ids) {
    if (allData[id] && allData[id].text && allData[id].text.length > 50 && allData[id].category === '25') {
      console.log(`  SKIP ${id}: already have`);
      continue;
    }
    
    const content = await extractDocContent(page, id);
    if (content && content.text.length > 50) {
      allData[id] = { id, category: CATEGORY_ID, title: '', text: content.text, images: content.images, url: `https://account.lzstack.com/help/mall/guide?id=${id}&category=${CATEGORY_ID}` };
      extracted++;
      console.log(`  OK ${id}: ${content.text.length} chars, ${content.images.length} imgs`);
    } else {
      console.log(`  FAIL ${id}`);
    }
    
    if (extracted % 3 === 0 && extracted > 0) {
      fs.writeFileSync(existingFile, JSON.stringify(allData, null, 2));
      console.log(`  [SAVED]`);
    }
  }
  
  fs.writeFileSync(existingFile, JSON.stringify(allData, null, 2));
  console.log(`\nDone! ${extracted} new, ${Object.keys(allData).length} total`);
}

main().catch(e => { console.error(e.message); });