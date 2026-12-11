const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const https = require('https');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
const IMAGES_DIR = path.join(OUTPUT_DIR, 'images-final');
const DATA_FILE = path.join(OUTPUT_DIR, 'browser-extracted-v3.json');
const COOKIE_FILE = path.join(OUTPUT_DIR, 'cookies.json');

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
    const protocol = url.startsWith('https') ? https : require('http');
    protocol.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        downloadImage(res.headers.location, filename).then(resolve).catch(reject);
        return;
      }
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => { fs.writeFileSync(filePath, Buffer.concat(chunks)); resolve(filePath); });
    }).on('error', reject);
  });
}

async function extractDocContent(page, docId, category) {
  try {
    const url = `https://account.lzstack.com/help/mall/guide?id=${docId}&category=${category}`;
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(3000);
    
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(1000);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);

    return await page.evaluate(() => {
      const area = document.querySelector('.page-content-router') || 
                   document.querySelector('.help-content') || 
                   document.querySelector('main') || 
                   document.body;
      const text = area ? (area.innerText || '') : '';
      const images = [];
      (area || document).querySelectorAll('img').forEach(img => {
        const src = img.src || '';
        if (src && src.startsWith('http') && !src.includes('data:')) images.push(src);
      });
      return { text, images, title: document.title || '' };
    });
  } catch (e) {
    return null;
  }
}

async function main() {
  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  if (!fs.existsSync(IMAGES_DIR)) fs.mkdirSync(IMAGES_DIR, { recursive: true });

  const existingData = loadExistingData();
  console.log(`已有 ${Object.keys(existingData).length} 篇文档`);

  // 启动浏览器
  console.log('启动浏览器...');
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  // 导航到帮助中心
  await page.goto('https://account.lzstack.com/help/mall/guide-list', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(3000);

  let url = page.url();
  console.log(`当前URL: ${url}`);

  if (url.includes('login') || url.includes('signin')) {
    console.log('\n========================================');
    console.log('请在浏览器中完成登录');
    console.log('登录成功后，脚本将自动继续...');
    console.log('========================================\n');
    
    await page.waitForURL(u => !u.toString().includes('login') && !u.toString().includes('signin'), { timeout: 300000 });
    console.log('登录成功！');
    await page.waitForTimeout(3000);
  }

  // 保存cookies
  const cookies = await context.cookies();
  fs.writeFileSync(COOKIE_FILE, JSON.stringify(cookies, null, 2));
  console.log('Cookies已保存');

  let allData = { ...existingData };
  let totalNew = 0;

  for (const cat of CATEGORIES) {
    console.log(`\n=== ${cat.name} (ID:${cat.id}) ===`);
    
    const catUrl = `https://account.lzstack.com/help/mall/guide-list?category=${cat.id}&guide=${cat.guide}`;
    await page.goto(catUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(2000);

    // 获取所有文档ID
    const allDocIds = [];
    let pageNum = 1;
    
    while (true) {
      const docs = await page.evaluate(() => {
        const items = [];
        const seen = new Set();
        document.querySelectorAll('a').forEach(a => {
          const href = a.href || '';
          const match = href.match(/[?&]id=([^&]+)/);
          const text = (a.innerText || a.textContent || '').trim();
          if (match && text.length > 3 && !seen.has(match[1])) {
            seen.add(match[1]);
            items.push({ id: match[1], title: text });
          }
        });
        return items;
      });
      
      console.log(`  第${pageNum}页: ${docs.length}篇`);
      allDocIds.push(...docs);
      
      const nextBtn = await page.$('.el-pagination .btn-next:not(.disabled), .el-icon-arrow-right:not(.is-disabled)');
      if (!nextBtn) break;
      
      const beforeUrl = page.url();
      await nextBtn.click();
      await page.waitForTimeout(2000);
      if (page.url() === beforeUrl) break;
      pageNum++;
    }

    console.log(`  共 ${allDocIds.length} 篇`);

    // 筛选需要提取的
    const toExtract = allDocIds.filter(d => !existingData[d.id] || !existingData[d.id].text || existingData[d.id].text.length < 50);
    console.log(`  需提取: ${toExtract.length}/${allDocIds.length}`);

    for (let i = 0; i < toExtract.length; i++) {
      const doc = toExtract[i];
      console.log(`  [${cat.name}] ${i+1}/${toExtract.length}: ${doc.title}`);
      
      const content = await extractDocContent(page, doc.id, cat.id);
      if (content && content.text && content.text.length > 50) {
        allData[doc.id] = {
          id: doc.id,
          category: cat.id,
          title: content.title || doc.title,
          text: content.text,
          images: content.images,
          url: `https://account.lzstack.com/help/mall/guide?id=${doc.id}&category=${cat.id}`
        };
        totalNew++;
        console.log(`    ${content.text.length}字符, ${content.images.length}图`);
      }

      if (totalNew % 5 === 0) {
        fs.writeFileSync(DATA_FILE, JSON.stringify(allData, null, 2));
      }
    }

    fs.writeFileSync(DATA_FILE, JSON.stringify(allData, null, 2));
    console.log(`  ${cat.name}完成 (${Object.keys(allData).length}篇总计)`);
  }

  console.log(`\n提取完成！共${Object.keys(allData).length}篇，新增${totalNew}篇`);
  
  // 下载新图片
  console.log('下载图片...');
  let imgIdx = 0;
  const imgMap = {};
  for (const [id, doc] of Object.entries(allData)) {
    if (!doc.images) continue;
    for (const imgUrl of doc.images) {
      if (imgMap[imgUrl]) continue;
      imgIdx++;
      const ext = (imgUrl.match(/\.(png|jpg|jpeg)/i) || [])[1] || 'png';
      const fname = `img_${String(imgIdx).padStart(4, '0')}.${ext}`;
      try { await downloadImage(imgUrl, fname); imgMap[imgUrl] = fname; } catch (e) {}
    }
  }
  console.log(`图片: ${imgIdx}张`);
  fs.writeFileSync(path.join(OUTPUT_DIR, 'img-map.json'), JSON.stringify(imgMap, null, 2));

  await browser.close();
  console.log('完成！');
}

main().catch(console.error);