const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const outputDir = 'd:\\天虹会员系统\\help-output';
const imageDir = path.join(outputDir, 'images');

// 确保目录存在
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });
if (!fs.existsSync(imageDir)) fs.mkdirSync(imageDir, { recursive: true });

// 读取文档ID列表
const docIds = JSON.parse(fs.readFileSync(path.join(outputDir, 'doc-ids.json'), 'utf8'));

console.log(`共 ${docIds.length} 篇文档待处理`);

// 图片下载函数
function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    protocol.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        downloadImage(response.headers.location, filepath).then(resolve).catch(reject);
        return;
      }
      const file = fs.createWriteStream(filepath);
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve(filepath);
      });
    }).on('error', reject);
  });
}

// 生成详情提取的JavaScript代码
function getExtractScript() {
  return `
const guideEl = document.querySelector('.guide_index_31_HKZ');
const contentEl = guideEl?.querySelector('.w-e-text_index_RdJali');
const title = document.querySelector('h1')?.textContent?.trim() || '';
let html = '';
let images = [];
let text = '';

if (contentEl) {
  html = contentEl.innerHTML;
  text = contentEl.innerText;
  
  // 提取图片URL
  const imgRegex = /<img[^>]*src=["']([^"']+)["'][^>]*>/g;
  let match;
  const seen = new Set();
  while ((match = imgRegex.exec(html)) !== null) {
    const src = match[1];
    if (!seen.has(src) && !src.includes('logo') && !src.includes('icon') && !src.includes('svg')) {
      seen.add(src);
      images.push(src);
    }
  }
}

JSON.stringify({ title, text, html, images });
  `;
}

// 主函数 - 提取单篇文档详情
async function extractDocDetail(docId, docTitle) {
  const url = `https://account.lzstack.com/help/mall/guide?id=${docId}&category=56`;
  console.log(`\n提取文档: ${docTitle}`);
  console.log(`URL: ${url}`);
  
  // 返回提取脚本，供浏览器执行
  return {
    id: docId,
    title: docTitle,
    url: url,
    extractScript: getExtractScript()
  };
}

// 下载所有图片
async function downloadAllImages(imageUrls) {
  const downloaded = [];
  for (let i = 0; i < imageUrls.length; i++) {
    const url = imageUrls[i];
    const imgName = url.split('/').pop().split('?')[0];
    const imgPath = path.join(imageDir, imgName);
    
    if (fs.existsSync(imgPath)) {
      downloaded.push({ url, name: imgName, status: 'exists' });
      continue;
    }
    
    try {
      await downloadImage(url, imgPath);
      downloaded.push({ url, name: imgName, status: 'downloaded' });
      console.log(`  [${i + 1}/${imageUrls.length}] ${imgName}`);
    } catch (err) {
      downloaded.push({ url, name: imgName, status: 'failed', error: err.message });
      console.log(`  [${i + 1}/${imageUrls.length}] 失败: ${imgName}`);
    }
  }
  return downloaded;
}

// 保存数据
function saveData(data, filename) {
  const filepath = path.join(outputDir, filename);
  fs.writeFileSync(filepath, JSON.stringify(data, null, 2), 'utf8');
  console.log(`\n已保存到 ${filepath}`);
}

// 导出脚本内容，供浏览器执行
console.log('\n=== 提取脚本说明 ===');
console.log('请在浏览器中逐篇访问文档详情页，执行以下JavaScript提取内容：\n');
console.log(getExtractScript());

// 生成待处理文档列表
const todoList = docIds.map((doc, index) => ({
  index: index + 1,
  id: doc.id,
  title: doc.title,
  url: `https://account.lzstack.com/help/mall/guide?id=${doc.id}&category=56`
}));

saveData(todoList, 'todo-list.json');
console.log(`\n待处理文档列表已保存到 todo-list.json`);
console.log(`共 ${todoList.length} 篇文档待处理`);
