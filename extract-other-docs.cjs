const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
const DATA_FILE = path.join(OUTPUT_DIR, 'all-other-docs-extracted.json');
const IDS_FILE = path.join(OUTPUT_DIR, 'all-category-ids.json');

const CATEGORIES = [
  { name: '商城', id: 23 },
  { name: '客户', id: 25 },
  { name: '商品', id: 26 },
  { name: '订单', id: 27 },
  { name: '设置', id: 28 },
  { name: '数据', id: 57 },
  { name: '门店', id: 24 },
  { name: '钱包', id: 111 },
  { name: '营运', id: 118 },
];

async function fetchHTML(url) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'text/html,application/xhtml+xml',
      }
    };
    protocol.get(url, options, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        fetchHTML(response.headers.location).then(resolve).catch(reject);
        return;
      }
      if (response.statusCode !== 200) {
        reject(new Error(`HTTP ${response.statusCode}`));
        return;
      }
      let data = '';
      response.on('data', chunk => data += chunk);
      response.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function extractMeta(html, docId) {
  const titleMatch = html.match(/<title>(.*?)<\/title>/);
  const descMatch = html.match(/<meta\s+name="description"\s+content="(.*?)"/);
  const title = titleMatch ? titleMatch[1].replace('-灵智数字化方案', '') : '';
  const description = descMatch ? descMatch[1] : '';
  
  return {
    id: docId,
    title: title,
    description: description,
    url: `https://account.lzstack.com/help/mall/guide?id=${docId}`,
    text: description,
    images: []
  };
}

async function main() {
  console.log('开始提取所有分类文档...\n');
  
  const allDocs = {};
  const idsData = {};
  
  for (const cat of CATEGORIES) {
    console.log(`\n处理分类: ${cat.name} (category=${cat.id})`);
    
    const ids = idsData[cat.id] || [];
    if (ids.length === 0) {
      console.log(`  跳过：没有文档ID`);
      continue;
    }
    
    console.log(`  文档数量: ${ids.length}`);
    
    for (let i = 0; i < ids.length; i++) {
      const docId = ids[i];
      try {
        const url = `https://account.lzstack.com/help/mall/guide?id=${docId}`;
        const html = await fetchHTML(url);
        const doc = extractMeta(html, docId);
        doc.category = cat.name;
        allDocs[docId] = doc;
        console.log(`  [${i+1}/${ids.length}] ${doc.title.substring(0, 30)}`);
      } catch (e) {
        console.error(`  [${i+1}/${ids.length}] 失败: ${docId} - ${e.message}`);
      }
    }
  }
  
  fs.writeFileSync(DATA_FILE, JSON.stringify(allDocs, null, 2));
  console.log(`\n\n完成！共提取 ${Object.keys(allDocs).length} 篇文档`);
  console.log(`数据已保存: ${DATA_FILE}`);
}

main().catch(console.error);
