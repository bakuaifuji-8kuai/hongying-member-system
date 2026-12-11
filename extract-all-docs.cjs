const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const HELP_CENTER = 'https://account.lzstack.com/help/mall/guide-list';
const OUTPUT_DIR = path.join(__dirname, 'help-output');
const IMAGES_DIR = path.join(OUTPUT_DIR, 'images-final');
const DATA_FILE = path.join(OUTPUT_DIR, 'browser-extracted-v3.json');

// 分类配置（除超市外）
const CATEGORIES = [
  { name: '商城', id: '23', guide: '1' },
  { name: '门店', id: '24', guide: '1' },
  { name: '客户', id: '25', guide: '2' },
  { name: '商品', id: '26', guide: '2' },
  { name: '订单', id: '27', guide: '2' },
  { name: '设置', id: '28', guide: '2' },
  { name: '数据', id: '57', guide: '2' },
  { name: '钱包', id: '111', guide: '2' },
  { name: '营运', id: '118', guide: '2' },
  { name: '运营', id: '56', guide: '2' },
];

function loadExistingData() {
  if (fs.existsSync(DATA_FILE)) {
    try { return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8')); } catch (e) {}
  }
  return {};
}

function downloadImage(url, filename) {
  return new Promise((resolve, reject) => {
    const filePath = path.join(IMAGES_DIR, filename);
    if (fs.existsSync(filePath)) { resolve(filePath); return; }
    const protocol = url.startsWith('https') ? https : http;
    protocol.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        downloadImage(response.headers.location, filename).then(resolve).catch(reject);
        return;
      }
      const chunks = [];
      response.on('data', (chunk) => chunks.push(chunk));
      response.on('end', () => { fs.writeFileSync(filePath, Buffer.concat(chunks)); resolve(filePath); });
    }).on('error', reject);
  });
}

async function extractDocumentList(page, category) {
  console.log(`\n=== ${category.name} (ID:${category.id}) ===`);
  
  const url = `${HELP_CENTER}?category=${category.id}&guide=${category.guide}`;
  await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(2000);

  // 检查是否需要登录
  const currentUrl = page.url();
  if (currentUrl.includes('login') || currentUrl.includes('signin')) {
    console.log('  需要登录！请在浏览器中登录后按回车继续...');
    await new Promise(resolve => {
      process.stdin.once('data', resolve);
    });
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(2000);
  }

  let allDocs = [];
  let currentPage = 1;
  let hasMore = true;

  while (hasMore) {
    console.log(`  第${currentPage}页`);
    
    // 尝试多种选择器
    const docs = await page.evaluate(() => {
      const items = [];
      // 尝试从表格行中提取
      const rows = document.querySelectorAll('tr, .el-table__row, [class*="table"] [class*="row"]');
      rows.forEach(row => {
        const links = row.querySelectorAll('a');
        links.forEach(a => {
          const href = a.href || '';
          const match = href.match(/[?&]id=([^&]+)/);
          const text = (a.innerText || a.textContent || '').trim();
          if (match && text.length > 2) {
            items.push({ id: match[1], title: text });
          }
        });
      });
      
      // 如果表格方式没找到，尝试所有链接
      if (items.length === 0) {
        const allLinks = document.querySelectorAll('a');
        const seen = new Set();
        allLinks.forEach(a => {
          const href = a.href || '';
          const match = href.match(/[?&]id=([^&]+)/);
          const text = (a.innerText || a.textContent || '').trim();
          if (match && text.length > 3 && !seen.has(match[1])) {
            seen.add(match[1]);
            items.push({ id: match[1], title: text });
          }
        });
      }
      
      return items;
    });

    console.log(`  找到 ${docs.length} 篇文档`);
    allDocs.push(...docs);

    // 翻页
    const nextBtn = await page.$('.el-pagination .btn-next:not(.disabled), button:has-text(">"), .pagination li:not(.disabled) .next, .el-icon-arrow-right');
    if (nextBtn && docs.length > 0) {
      try {
        const beforeUrl = page.url();
        await nextBtn.click();
        await page.waitForTimeout(2000);
        const afterUrl = page.url();
        if (beforeUrl === afterUrl) {
          // URL没变，可能没翻页成功
          hasMore = false;
        } else {
          currentPage++;
        }
      } catch (e) {
        hasMore = false;
      }
    } else {
      hasMore = false;
    }
  }

  console.log(`  共 ${allDocs.length} 篇`);
  return allDocs.map(d => ({ ...d, category: category.id, categoryName: category.name }));
}

async function extractDocumentContent(page, doc) {
  try {
    const url = `https://account.lzstack.com/help/mall/guide?id=${doc.id}&category=${doc.category}`;
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(3000);

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(1000);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);

    const content = await page.evaluate(() => {
      const contentArea = document.querySelector('.page-content-router') || 
                          document.querySelector('.help-content') || 
                          document.querySelector('.guide-content') ||
                          document.querySelector('main') || 
                          document.querySelector('.content') ||
                          document.body;
      
      const text = content ? (content.innerText || '') : '';
      
      const images = [];
      const imgElements = (content || document).querySelectorAll('img');
      imgElements.forEach(img => {
        const src = img.src || img.getAttribute('data-src') || '';
        if (src && !src.startsWith('data:') && src.startsWith('http')) {
          images.push(src);
        }
      });

      return { text, images, title: document.title || '' };
    });

    return {
      id: doc.id,
      category: doc.category,
      title: content.title || doc.title,
      text: content.text,
      images: content.images,
      url: url
    };
  } catch (e) {
    console.log(`  失败: ${e.message}`);
    return null;
  }
}

async function main() {
  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  if (!fs.existsSync(IMAGES_DIR)) fs.mkdirSync(IMAGES_DIR, { recursive: true });

  const existingData = loadExistingData();
  console.log(`已有 ${Object.keys(existingData).length} 篇文档数据`);

  // 尝试连接已运行的Chrome (CDP)
  let browser;
  try {
    browser = await chromium.connectOverCDP('http://localhost:9222');
    console.log('已连接到Chrome');
  } catch (e) {
    // 尝试启动Chrome并连接
    console.log('启动Chrome...');
    const USER_DATA_DIR = process.env.LOCALAPPDATA + '\\Google\\Chrome\\User Data';
    try {
      browser = await chromium.launchPersistentContext(USER_DATA_DIR, {
        headless: false,
        args: ['--remote-debugging-port=9222']
      });
    } catch (e2) {
      console.log('无法使用Chrome配置文件，使用普通模式');
      console.log('如果看到登录页面，请在浏览器中登录后按回车继续...');
      browser = await chromium.launch({ headless: false });
    }
  }

  const context = browser.contexts ? browser.contexts()[0] : browser;
  const pages = context.pages ? context.pages() : [await context.newPage()];
  const page = pages[0] || await context.newPage();

  // 先导航到帮助中心看看是否需要登录
  console.log('导航到帮助中心...');
  await page.goto(HELP_CENTER, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(3000);

  const currentUrl = page.url();
  console.log(`当前URL: ${currentUrl}`);
  
  if (currentUrl.includes('login') || currentUrl.includes('signin')) {
    console.log('\n!!! 需要登录 !!!');
    console.log('请在浏览器中完成登录，然后按回车继续...');
    await new Promise(resolve => process.stdin.once('data', resolve));
    await page.goto(HELP_CENTER, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(3000);
  }

  let allData = { ...existingData };
  let totalNew = 0;

  for (const cat of CATEGORIES) {
    const docs = await extractDocumentList(page, cat);
    
    if (docs.length === 0) {
      console.log(`  跳过（无文档或需要登录）`);
      continue;
    }

    const docsToExtract = docs.filter(d => !existingData[d.id] || !existingData[d.id].text || existingData[d.id].text.length < 50);
    console.log(`  需提取: ${docsToExtract.length}/${docs.length}`);

    for (let i = 0; i < docsToExtract.length; i++) {
      const doc = docsToExtract[i];
      console.log(`  [${cat.name}] ${i+1}/${docsToExtract.length}: ${doc.title}`);
      
      const result = await extractDocumentContent(page, doc);
      if (result && result.text && result.text.length > 50) {
        allData[result.id] = result;
        totalNew++;
        console.log(`    ${result.text.length}字符, ${result.images.length}张图`);
      }

      if (totalNew % 5 === 0) {
        fs.writeFileSync(DATA_FILE, JSON.stringify(allData, null, 2));
      }
    }

    fs.writeFileSync(DATA_FILE, JSON.stringify(allData, null, 2));
    console.log(`  ${cat.name}完成，共${Object.keys(allData).length}篇`);
  }

  fs.writeFileSync(DATA_FILE, JSON.stringify(allData, null, 2));
  console.log(`\n提取完成！共${Object.keys(allData).length}篇，新增${totalNew}篇`);

  // 下载图片
  console.log('下载图片...');
  let imgIdx = 0;
  const imgMap = {};
  for (const [id, doc] of Object.entries(allData)) {
    if (!doc.images) continue;
    for (const url of doc.images) {
      if (imgMap[url]) continue;
      imgIdx++;
      const ext = (url.match(/\.(png|jpg|jpeg)/i) || [])[1] || 'png';
      const fname = `img_${String(imgIdx).padStart(4, '0')}.${ext}`;
      try {
        await downloadImage(url, fname);
        imgMap[url] = fname;
      } catch (e) {}
    }
  }
  console.log(`图片: ${imgIdx}张`);
  fs.writeFileSync(path.join(OUTPUT_DIR, 'img-map.json'), JSON.stringify(imgMap, null, 2));

  await browser.close();
  console.log('完成！');
}

main().catch(console.error);