const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const { Document, Packer, Paragraph, TextRun, ImageRun, AlignmentType, WidthType } = require('docx');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
const IMAGES_DIR = path.join(OUTPUT_DIR, 'images-final-v2');

if (!fs.existsSync(IMAGES_DIR)) {
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
}

// 分类映射
const CATEGORY_MAP = {
  '23': '商城',
  '24': '门店',
  '25': '客户',
  '26': '商品',
  '27': '订单',
  '28': '设置',
  '56': '运营',
  '57': '数据',
  '111': '钱包',
  '118': '营运'
};

// 所有分类的名称（用于过滤）
const VALID_CATEGORIES = Object.keys(CATEGORY_MAP);

// 加载所有数据源
function loadAllData() {
  const allData = {};
  
  const files = [
    'all-docs-final.json',
    'browser-extracted-v3.json', 
    'extracted-data-v2.json',
    'extracted-from-browser.json',
    'batch-ops-extracted.json'
  ];
  
  for (const file of files) {
    const filePath = path.join(OUTPUT_DIR, file);
    if (fs.existsSync(filePath)) {
      try {
        const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        let count = 0;
        let mergedCount = 0;
        for (const [id, doc] of Object.entries(data)) {
          if (doc && doc.text && doc.text.length > 20) {
            // 如果已存在该文档，合并数据，保留有价值的字段
            if (allData[id]) {
              const existing = allData[id];
              // 保留category（如果新文档没有）
              if ((!doc.category || doc.category === 'unknown') && existing.category && existing.category !== 'unknown') {
                doc.category = existing.category;
              }
              // 保留标题（如果新文档标题无效）
              if ((!doc.title || doc.title.length < 5) && existing.title && existing.title.length >= 5) {
                doc.title = existing.title;
              }
              // 保留图片列表（如果新文档没有图片）
              if ((!doc.images || doc.images.length === 0) && existing.images && existing.images.length > 0) {
                doc.images = existing.images;
              }
              mergedCount++;
            }
            allData[id] = doc;
            count++;
          }
        }
        console.log(`  Loaded ${count} docs from ${file} (${mergedCount} merged)`);
      } catch (e) {
        console.error(`  Error loading ${file}: ${e.message}`);
      }
    }
  }
  
  return allData;
}

// 从URL提取category
function getCategoryFromUrl(url) {
  if (!url) return null;
  const match = url.match(/category=([^&]+)/);
  return match ? match[1] : null;
}

// 修复并验证category
function fixCategory(doc) {
  // 如果已有有效category，直接使用
  if (doc.category && VALID_CATEGORIES.includes(doc.category)) {
    return doc.category;
  }
  
  // 尝试从URL提取
  const urlCategory = getCategoryFromUrl(doc.url);
  if (urlCategory && VALID_CATEGORIES.includes(urlCategory)) {
    return urlCategory;
  }
  
  // 尝试从标题推断
  const title = doc.title || '';
  const text = doc.text || '';
  
  // 检查title开头的分类标识
  const titleMatch = title.match(/^(商城|门店|客户|商品|订单|设置|运营|数据|钱包|营运)[-—]/);
  if (titleMatch) {
    const catName = titleMatch[1];
    for (const [catId, name] of Object.entries(CATEGORY_MAP)) {
      if (name === catName) return catId;
    }
  }
  
  return null;
}

// 修复标题
function fixTitle(doc) {
  let title = doc.title || '';
  
  // 检查是否是无效标题
  const invalidPatterns = [
    /^以下帮助文档适用于/,
    /^注意：以下帮助文档/,
    /^一、/,
    /^二、/,
    /^三、/,
    /^四、/,
    /^[0-9]+[、.]/,
    /^文档\s/,
    /Copyright/,
    /^\s*$/,
    /^(商城|客户|商品|营运|订单|运营|数据|门店|设置|钱包|资金)\s*\/?\s*$/
  ];
  
  const isInvalid = invalidPatterns.some(p => p.test(title));
  
  if (isInvalid || !title || title.length < 5) {
    // 尝试从文本内容中提取标题
    const text = doc.text || '';
    const lines = text.split('\n').filter(l => l.trim().length > 5);
    
    // 查找包含"帮助文档"的行
    const helpDocLine = lines.find(l => l.includes('帮助文档'));
    if (helpDocLine) {
      title = helpDocLine.trim();
    } else if (lines.length > 0) {
      title = lines[0].trim();
    } else {
      title = `${doc.id} 帮助文档`;
    }
  }
  
  // 清理标题：去除前缀如 "商城 /"、"客户 /" 等
  title = title.replace(/^(商城|客户|商品|营运|订单|运营|数据|门店|设置|钱包|资金)[-—]\s*/, '');
  title = title.replace(/^(商城|客户|商品|营运|订单|运营|数据|门店|设置|钱包|资金)\s*\/?\s*/, '');
  
  // 去除尾部的 "-灵智数字化方案"
  title = title.replace(/-灵智数字化方案$/, '');
  
  // 确保标题不为空
  if (!title || title.length < 3) {
    title = `${doc.id} 帮助文档`;
  }
  
  return title.trim();
}

// 下载图片
function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Referer': 'https://account.lzstack.com/'
      },
      timeout: 15000
    };
    
    const req = protocol.get(url, options, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        downloadImage(response.headers.location, filepath).then(resolve).catch(reject);
        return;
      }
      if (response.statusCode !== 200) {
        reject(new Error(`HTTP ${response.statusCode}`));
        return;
      }
      const fileStream = fs.createWriteStream(filepath);
      response.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close();
        resolve(filepath);
      });
    });
    
    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Timeout'));
    });
  });
}

// 下载所有图片
async function downloadAllImages(allData) {
  let imgIndex = 0;
  const imageMap = {};
  
  // 收集所有图片URL，为每个文档建立独立的图片路径
  const docImages = {};
  
  for (const [docId, doc] of Object.entries(allData)) {
    const urls = (doc.images || []).filter(u => u && u.startsWith('http'));
    docImages[docId] = urls;
  }
  
  // 收集所有唯一的URL用于下载
  const allUrls = new Set();
  for (const urls of Object.values(docImages)) {
    for (const url of urls) {
      allUrls.add(url);
    }
  }
  
  const uniqueUrls = Array.from(allUrls);
  console.log(`\nDownloading ${uniqueUrls.length} unique images...`);
  
  // 建立URL到本地路径的映射
  const urlToLocal = {};
  
  for (let i = 0; i < uniqueUrls.length; i++) {
    const url = uniqueUrls[i];
    imgIndex++;
    const ext = url.match(/\.(jpg|jpeg|png|gif|webp)/i)?.[1] || 'jpg';
    const filename = `img_${String(imgIndex).padStart(4, '0')}.${ext}`;
    const filepath = path.join(IMAGES_DIR, filename);
    
    if (!fs.existsSync(filepath)) {
      try {
        await downloadImage(url, filepath);
        const stat = fs.statSync(filepath);
        if (stat.size < 100) {
          console.error(`  Warning: Downloaded file too small (${stat.size} bytes): ${url.substring(0, 60)}...`);
        }
        if ((i + 1) % 50 === 0) {
          console.log(`  Downloaded ${i + 1}/${uniqueUrls.length}`);
        }
      } catch (e) {
        console.error(`  Failed: ${url.substring(0, 60)}... - ${e.message}`);
        // 创建一个简单的占位图片（1x1像素的PNG）
        const placeholder = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
        fs.writeFileSync(filepath, placeholder);
      }
    }
    urlToLocal[url] = filepath;
  }
  
  // 为每个文档建立图片路径映射
  for (const [docId, urls] of Object.entries(docImages)) {
    imageMap[docId] = urls.map(url => urlToLocal[url]).filter(Boolean);
  }
  
  console.log(`Downloaded ${imgIndex} images`);
  return imageMap;
}

// 获取图片base64数据
function getImageData(filepath) {
  if (!fs.existsSync(filepath)) return null;
  try {
    const data = fs.readFileSync(filepath);
    if (data.length < 200) return null; // 太小的可能是占位图
    const ext = path.extname(filepath).toLowerCase().replace('.', '');
    const type = ext === 'jpg' || ext === 'jpeg' ? 'jpg' : ext === 'png' ? 'png' : ext === 'gif' ? 'gif' : 'jpg';
    return { data, type };
  } catch (e) {
    return null;
  }
}

// 生成Word文档
async function generateWordDoc(categoryName, docIds, allData, imageMap) {
  const children = [];
  
  // 计算统计信息
  let totalImages = 0;
  let hasContentCount = 0;
  docIds.forEach(id => {
    if (allData[id]) {
      totalImages += allData[id].images?.length || 0;
      if (allData[id].text && allData[id].text.length > 50) hasContentCount++;
    }
  });
  
  // 封面
  children.push(new Paragraph({
    children: [new TextRun({ text: `${categoryName}分类操作手册`, bold: true, size: 44, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 4000 }
  }));
  children.push(new Paragraph({
    children: [new TextRun({ text: `文档数量：${docIds.length}篇`, size: 24, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 200 }
  }));
  children.push(new Paragraph({
    children: [new TextRun({ text: `包含图片：${totalImages}张`, size: 24, font: '微软雅黑', color: '0066CC' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 200 }
  }));
  children.push(new Paragraph({
    children: [new TextRun({ text: `生成时间：${new Date().toLocaleDateString('zh-CN')}`, size: 24, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 200 }
  }));
  children.push(new Paragraph({ children: [], pageBreakBefore: true }));
  
  // 目录
  children.push(new Paragraph({
    children: [new TextRun({ text: '目  录', bold: true, size: 36, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 400 }
  }));
  
  docIds.forEach((id, index) => {
    const doc = allData[id];
    const title = doc ? (doc._fixedTitle || fixTitle(doc)) : `文档 ${id}`;
    children.push(new Paragraph({
      children: [new TextRun({ text: `${index + 1}. ${title}`, size: 22, font: '微软雅黑' })],
      spacing: { before: 60, after: 60 }
    }));
  });
  
  children.push(new Paragraph({ children: [], pageBreakBefore: true }));
  
  // 文档内容
  for (let i = 0; i < docIds.length; i++) {
    const id = docIds[i];
    const doc = allData[id];
    
    if (!doc) continue;
    
    const title = doc._fixedTitle || fixTitle(doc);
    const text = doc.text || '';
    
    // 文档标题
    children.push(new Paragraph({
      children: [new TextRun({ text: title, bold: true, size: 32, font: '微软雅黑' })],
      spacing: { before: 400, after: 200 }
    }));
    
    // 文档ID（小字体）
    children.push(new Paragraph({
      children: [new TextRun({ text: `文档ID: ${id}`, size: 16, font: '微软雅黑', color: '999999' })],
      spacing: { after: 200 }
    }));
    
    // 文本内容
    const paragraphs = text.split('\n').filter(p => p.trim().length > 0);
    for (const para of paragraphs) {
      // 跳过可能是标题的行（已经在上面单独处理）
      if (para.trim() === title) continue;
      
      // 检查是否是小标题（以"一、"、"二、"等开头）
      const isSubtitle = /^[一二三四五六七八九十]+[、.]/.test(para.trim()) || 
                        /^[0-9]+[、.]/.test(para.trim()) ||
                        /^[0-9]+、/.test(para.trim());
      
      if (isSubtitle) {
        children.push(new Paragraph({
          children: [new TextRun({ text: para.trim(), bold: true, size: 26, font: '微软雅黑' })],
          spacing: { before: 300, after: 100 }
        }));
      } else {
        children.push(new Paragraph({
          children: [new TextRun({ text: para.trim(), size: 22, font: '微软雅黑' })],
          spacing: { before: 60, after: 60 }
        }));
      }
    }
    
    // 图片 - 嵌入下载的图片
    const images = imageMap[id] || [];
    let embeddedCount = 0;
    let skippedCount = 0;
    
    for (const imgPath of images) {
      const imgData = getImageData(imgPath);
      if (imgData) {
        children.push(new Paragraph({
          children: [new ImageRun({
            data: imgData.data,
            transformation: { width: 500, height: 350, keepAspectRatio: true, quality: 90 },
            type: imgData.type
          })],
          alignment: AlignmentType.CENTER,
          spacing: { before: 200, after: 200 }
        }));
        embeddedCount++;
      } else {
        skippedCount++;
      }
    }
    
    if (skippedCount > 0) {
      children.push(new Paragraph({
        children: [new TextRun({ text: `（${skippedCount}张图片因原因无法嵌入）`, size: 18, font: '微软雅黑', color: 'FF6600' })],
        spacing: { before: 100, after: 100 }
      }));
    }
    
    // 分页
    if (i < docIds.length - 1) {
      children.push(new Paragraph({ children: [], pageBreakBefore: true }));
    }
  }
  
  const doc = new Document({ sections: [{ children }] });
  const buffer = await Packer.toBuffer(doc);
  
  const outputFile = path.join(OUTPUT_DIR, `${categoryName}分类操作手册.docx`);
  fs.writeFileSync(outputFile, buffer);
  
  console.log(`Generated: ${categoryName}分类操作手册.docx (${(buffer.length / 1024 / 1024).toFixed(2)} MB, ${docIds.length} docs, ${totalImages} images)`);
}

// 主函数
async function main() {
  console.log('=== 分类文档生成器 v3 ===\n');
  
  // 1. 加载所有数据
  console.log('Step 1: Loading data...');
  const allData = loadAllData();
  console.log(`Total documents loaded: ${Object.keys(allData).length}`);
  
  // 2. 修复所有标题并推断分类
  console.log('\nStep 2: Fixing titles and categories...');
  let fixedCount = 0;
  let uncategorizedCount = 0;
  
  for (const [id, doc] of Object.entries(allData)) {
    doc._fixedTitle = fixTitle(doc);
    doc.category = fixCategory(doc);
    
    if (doc.category && VALID_CATEGORIES.includes(doc.category)) {
      fixedCount++;
    } else {
      uncategorizedCount++;
      console.log(`  Warning: ${id} has no valid category, url=${doc.url}`);
    }
  }
  
  console.log(`  Fixed: ${fixedCount} docs with valid category`);
  console.log(`  Uncategorised: ${uncategorizedCount} docs`);
  
  // 3. 按分类组织文档
  console.log('\nStep 3: Organizing by category...');
  const categories = {};
  for (const [id, doc] of Object.entries(allData)) {
    const catId = doc.category;
    if (catId && VALID_CATEGORIES.includes(catId)) {
      if (!categories[catId]) categories[catId] = [];
      categories[catId].push(id);
    }
  }
  
  for (const [catId, docIds] of Object.entries(categories)) {
    const catName = CATEGORY_MAP[catId] || `分类${catId}`;
    console.log(`  ${catName} (${catId}): ${docIds.length} docs`);
  }
  
  // 4. 下载图片
  console.log('\nStep 4: Downloading images...');
  const imageMap = await downloadAllImages(allData);
  
  // 5. 生成Word文档
  console.log('\nStep 5: Generating Word documents...');
  
  for (const [catId, docIds] of Object.entries(categories)) {
    const catName = CATEGORY_MAP[catId] || `分类${catId}`;
    try {
      await generateWordDoc(catName, docIds, allData, imageMap);
    } catch (err) {
      console.error(`  Error generating ${catName}:`, err.message);
    }
  }
  
  console.log('\n=== 所有文档生成完成! ===');
  
  // 列出生成的文件
  console.log('\n生成的文件列表：');
  const files = fs.readdirSync(OUTPUT_DIR).filter(f => f.endsWith('.docx'));
  files.forEach(f => {
    const stat = fs.statSync(path.join(OUTPUT_DIR, f));
    console.log(`  ${f} (${(stat.size / 1024 / 1024).toFixed(2)} MB)`);
  });
}

main().catch(console.error);
