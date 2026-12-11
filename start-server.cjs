// 批量提取文档内容的脚本
// 在浏览器中执行此脚本以批量提取文档内容

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
const IDS_FILE = path.join(OUTPUT_DIR, 'all-category-ids.json');

// 读取分类ID
const categoryData = JSON.parse(fs.readFileSync(IDS_FILE, 'utf-8'));

// 所有分类的文档ID
let allDocIds = [];
for (const [catName, catInfo] of Object.entries(categoryData)) {
  for (const docId of catInfo.ids) {
    allDocIds.push({
      id: docId,
      category: catName,
      categoryId: catInfo.id
    });
  }
}

console.log(`总文档数: ${allDocIds.length}`);

// 启动HTTP服务器接收数据
const server = http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST,OPTIONS,GET'
  });
  
  if (req.method === 'POST' && req.url === '/save-doc') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const doc = JSON.parse(body);
        const outputFile = path.join(OUTPUT_DIR, 'extracted-from-browser.json');
        let allDocs = {};
        if (fs.existsSync(outputFile)) {
          allDocs = JSON.parse(fs.readFileSync(outputFile, 'utf-8'));
        }
        allDocs[doc.id] = doc;
        fs.writeFileSync(outputFile, JSON.stringify(allDocs, null, 2));
        res.end(JSON.stringify({ success: true, id: doc.id, total: Object.keys(allDocs).length }));
      } catch (e) {
        res.end(JSON.stringify({ success: false, error: e.message }));
      }
    });
  } else if (req.method === 'GET' && req.url === '/status') {
    const outputFile = path.join(OUTPUT_DIR, 'extracted-from-browser.json');
    let count = 0;
    if (fs.existsSync(outputFile)) {
      const docs = JSON.parse(fs.readFileSync(outputFile, 'utf-8'));
      count = Object.keys(docs).length;
    }
    res.end(JSON.stringify({ total: allDocIds.length, extracted: count }));
  } else {
    res.end(JSON.stringify({ ok: true }));
  }
});

const PORT = 9890;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`服务器已启动: http://127.0.0.1:${PORT}`);
  console.log(`等待浏览器提取文档内容...`);
  console.log(`总文档数: ${allDocIds.length}`);
});
