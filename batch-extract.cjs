// 批量提取文档的Node.js脚本
// 使用方式：node batch-extract.cjs

const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
const DATA_FILE = path.join(OUTPUT_DIR, 'extracted-from-browser.json');

// 读取分类ID数据
const categoryData = JSON.parse(fs.readFileSync(path.join(OUTPUT_DIR, 'all-category-ids.json'), 'utf-8'));

// 加载已提取的文档
function loadExtracted() {
  if (fs.existsSync(DATA_FILE)) {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  }
  return {};
}

// 保存文档
function saveDoc(id, data) {
  const extracted = loadExtracted();
  if (!extracted[id]) {
    extracted[id] = data;
    fs.writeFileSync(DATA_FILE, JSON.stringify(extracted, null, 2));
    console.log(`已保存: ${id} - ${data.title}`);
    return true;
  }
  return false;
}

// 主函数
async function main() {
  const extracted = loadExtracted();
  console.log(`当前已提取 ${Object.keys(extracted).length} 篇文档`);
  
  // 统计各分类进度
  for (const [catName, catInfo] of Object.entries(categoryData)) {
    let done = 0;
    for (const id of catInfo.ids) {
      if (extracted[id]) done++;
    }
    console.log(`${catName}: ${done}/${catInfo.ids.length}`);
  }
  
  console.log('\n提示：请在浏览器中执行批量提取脚本以加快速度');
}

main().catch(console.error);
