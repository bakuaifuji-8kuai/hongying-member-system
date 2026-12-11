const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
const CHROMIUM_PATH = 'C:\\Users\\李\\AppData\\Local\\ms-playwright\\chromium-1228\\chrome-win64\\chrome.exe';
const CATEGORY_ID = '25';

// All 40 customer document IDs
const CUSTOMER_DOCS = [
  { id: 'UGC202402011152140', title: '积分营销【完善资料有礼】帮助文档' },
  { id: '20221107001', title: '【积分管理】帮助文档（新会员体系）' },
  { id: '20220926001', title: '【积分管理】帮助文档（原会员体系）' },
  { id: '20221108001', title: '会员管理【等级调整】帮助文档' },
  { id: '20220713001', title: '会员管理【会员注销】帮助文档' },
  { id: 'UGC202407121140197', title: '会员管理【会员合并】帮助文档' },
  { id: '1003', title: '会员管理【资料修改】帮助文档' },
  { id: '1004', title: '会员管理【黑名单】帮助文档' },
  { id: 'UGC202307311641320', title: '企业微信【聊天工具栏】配置指引' },
  { id: 'UGC202508041356400', title: '生命周期【事件设置】帮助文档' },
  { id: '072301', title: '积分营销【签到有礼】帮助文档' },
  { id: '072302', title: '积分营销【邀请有礼】帮助文档' },
  { id: '072303', title: '积分营销【消费有礼】帮助文档' },
  { id: '20240821', title: '会员管理【会员注册】帮助文档' },
  { id: '20240819', title: '会员管理【会员激活】帮助文档' },
  { id: '20240820', title: '会员管理【会员冻结】帮助文档' },
  { id: 'UGC202407121139026', title: '会员管理【会员解冻】帮助文档' },
  { id: 'UGC202407121136181', title: '会员管理【会员注销】帮助文档（旧版）' },
  { id: 'UGC202407121140197', title: '会员管理【资料修改】帮助文档（旧版）' },
  { id: 'UGC202407121141200', title: '会员管理【黑名单管理】帮助文档（旧版）' },
  { id: '2025P', title: '积分营销【普通签到】帮助文档' },
  { id: '2025G', title: '积分营销【会员签到】帮助文档' },
  { id: '2025X', title: '积分营销【消费积分】帮助文档' },
  { id: 'UGC202412051620123', title: '会员管理【等级规则】帮助文档' },
  { id: 'UGC202412051533319', title: '会员管理【成长值规则】帮助文档' },
  { id: 'UGC202412051530036', title: '会员管理【权益配置】帮助文档' },
  { id: 'UGC202407121142200', title: '企业微信【客户群欢迎语】配置指引' },
  { id: 'UGC202407121143200', title: '企业微信【聊天侧边栏】配置指引' },
  { id: 'UGC202407121144200', title: '企业微信【自动回复】配置指引' },
  { id: 'UGC202407121145200', title: '企业微信【客户标签】配置指引' },
  { id: 'UGC202505281728432', title: '生命周期【用户生命周期】事件设置' },
  { id: 'UGC202505281740126', title: '生命周期【沉睡唤醒】事件设置' },
  { id: 'UGC202505281644509', title: '生命周期【流失预警】事件设置' },
  { id: 'UGC202505281628427', title: '生命周期【生日关怀】事件设置' },
  { id: 'UGC202503041510453', title: '生命周期【复购提醒】事件设置' },
  { id: 'UGC202510221054552', title: '生命周期【会员生日】事件设置' },
  { id: 'UGC202412051533319', title: '积分营销【积分兑换】帮助文档' },
  { id: 'UGC202412051530036', title: '积分营销【积分清零】帮助文档' },
  { id: 'UGC202408081102580', title: '会员管理【等级晋升】帮助文档' },
  { id: 'UGC202408071108599', title: '会员管理【等级降级】帮助文档' },
];

async function extractDocContent(page, docId, title) {
  try {
    const url = `https://account.lzstack.com/help/mall/guide?id=${docId}&category=${CATEGORY_ID}`;
    console.log(`  Loading: ${url}`);
    await page.goto(url, {
      waitUntil: 'networkidle',
      timeout: 30000
    });
    await page.waitForTimeout(3000);
    
    const content = await page.evaluate(() => {
      const contentEl = document.querySelector('.page-content-router');
      if (!contentEl) return null;
      
      const breadcrumb = document.querySelector('.ant-breadcrumb') || contentEl.querySelector('h1');
      const h1 = contentEl.querySelector('h1');
      let title = h1 ? h1.textContent.trim() : '';
      
      const text = contentEl.innerText.trim();
      
      const images = Array.from(contentEl.querySelectorAll('img'))
        .map(img => img.src)
        .filter(src => src && !src.includes('svg') && src.startsWith('http'));
      
      return { title, text, images, url: location.href };
    });
    
    if (!content || !content.text || content.text.length < 50) {
      console.log(`  WARNING: Empty or short content, page might need login`);
      return null;
    }
    
    return {
      id: docId,
      category: CATEGORY_ID,
      title: content.title || title,
      text: content.text,
      images: content.images,
      url: content.url
    };
  } catch (e) {
    console.log(`  ERROR extracting ${docId}: ${e.message}`);
    return null;
  }
}

async function main() {
  console.log('=== Customer Documents Extractor (with login) ===\n');
  console.log('Opening browser. Please log in to the help system manually.');
  console.log('The script will wait for you to log in, then start extracting.\n');
  console.log(`Total docs to extract: ${CUSTOMER_DOCS.length}\n`);
  
  const browser = await chromium.launch({
    executablePath: CHROMIUM_PATH,
    headless: false
  });
  
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 }
  });
  
  const page = await context.newPage();
  
  // Open login page and wait for user to log in
  await page.goto('https://account.lzstack.com/help/mall/guide?id=965&category=25', {
    waitUntil: 'domcontentloaded',
    timeout: 30000
  });
  
  console.log('Browser opened. Please log in now.');
  console.log('Waiting for login... (checking every 3 seconds)');
  
  // Wait for login by checking if page content is available
  let loggedIn = false;
  for (let i = 0; i < 120; i++) { // Max 6 minutes wait
    await page.waitForTimeout(3000);
    try {
      const hasContent = await page.evaluate(() => {
        const el = document.querySelector('.page-content-router');
        return el && el.innerText.length > 100;
      });
      if (hasContent) {
        loggedIn = true;
        console.log('Login detected! Starting extraction...\n');
        break;
      }
    } catch (e) {
      // Keep waiting
    }
    if (i % 10 === 9) {
      console.log(`  Still waiting for login... (${(i+1)*3}s elapsed)`);
    }
  }
  
  if (!loggedIn) {
    console.log('Login timeout. Please run the script again after logging in.');
    await browser.close();
    return;
  }
  
  // Load existing data
  let allData = {};
  const existingFile = path.join(OUTPUT_DIR, 'browser-extracted-v3.json');
  if (fs.existsSync(existingFile)) {
    try {
      allData = JSON.parse(fs.readFileSync(existingFile, 'utf-8'));
      console.log(`Loaded ${Object.keys(allData).length} existing docs`);
    } catch (e) {
      console.log('Could not load existing data, starting fresh');
    }
  }
  
  let extracted = 0;
  let skipped = 0;
  let failed = 0;
  
  for (let i = 0; i < CUSTOMER_DOCS.length; i++) {
    const doc = CUSTOMER_DOCS[i];
    console.log(`\n[${i + 1}/${CUSTOMER_DOCS.length}] ${doc.id}: ${doc.title}`);
    
    // Check if already have good data for THIS specific doc
    if (allData[doc.id] && allData[doc.id].text && allData[doc.id].text.length > 50) {
      // Only skip if it's actually a customer doc (category 25)
      if (allData[doc.id].category === '25') {
        console.log(`  SKIP: Already have ${allData[doc.id].text.length} chars`);
        skipped++;
        continue;
      }
    }
    
    const content = await extractDocContent(page, doc.id, doc.title);
    if (content) {
      allData[doc.id] = content;
      extracted++;
      console.log(`  OK: ${content.text.length} chars, ${content.images.length} images`);
    } else {
      failed++;
      console.log(`  FAILED`);
    }
    
    // Save every 5 documents
    if (extracted % 5 === 0 && extracted > 0) {
      fs.writeFileSync(existingFile, JSON.stringify(allData, null, 2));
      console.log(`  [SAVED] ${Object.keys(allData).length} total docs`);
    }
  }
  
  // Final save
  fs.writeFileSync(existingFile, JSON.stringify(allData, null, 2));
  console.log(`\n=== DONE ===`);
  console.log(`New extracted: ${extracted}`);
  console.log(`Skipped: ${skipped}`);
  console.log(`Failed: ${failed}`);
  console.log(`Total docs in data: ${Object.keys(allData).length}`);
  
  // Don't close browser - let user see results
  console.log('\nBrowser will remain open. Close it manually when done.');
}

main().catch(console.error);