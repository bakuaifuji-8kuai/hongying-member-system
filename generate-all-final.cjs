const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const { Document, Packer, Paragraph, TextRun, ImageRun, AlignmentType, HeadingLevel } = require('docx');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
const IMAGES_DIR = path.join(OUTPUT_DIR, 'images-final');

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

// 加载所有数据源
function loadAllData() {
  const allData = {};
  
  // 数据源1: extracted-data-v2.json (最新提取)
  const file1 = path.join(OUTPUT_DIR, 'extracted-data-v2.json');
  if (fs.existsSync(file1)) {
    const data = JSON.parse(fs.readFileSync(file1, 'utf-8'));
    for (const [id, doc] of Object.entries(data)) {
      allData[id] = doc;
    }
    console.log(`Loaded from extracted-data-v2.json: ${Object.keys(data).length} docs`);
  }
  
  // 数据源2: extracted-from-browser.json (商城、门店等)
  const file2 = path.join(OUTPUT_DIR, 'extracted-from-browser.json');
  if (fs.existsSync(file2)) {
    const data = JSON.parse(fs.readFileSync(file2, 'utf-8'));
    for (const [id, doc] of Object.entries(data)) {
      if (!allData[id]) {
        // 修复category字段
        if (doc.url) {
          const urlParams = new URLSearchParams(doc.url.split('?')[1] || '');
          const catId = urlParams.get('category');
          if (catId) {
            doc.category = catId;
          }
        }
        allData[id] = doc;
      }
    }
    console.log(`Loaded from extracted-from-browser.json: ${Object.keys(data).length} docs`);
  }
  
  // 数据源3: batch-ops-extracted.json (运营分类)
  const file3 = path.join(OUTPUT_DIR, 'batch-ops-extracted.json');
  if (fs.existsSync(file3)) {
    const data = JSON.parse(fs.readFileSync(file3, 'utf-8'));
    for (const [id, doc] of Object.entries(data)) {
      if (!allData[id]) {
        doc.category = doc.category || '56'; // 运营分类
        allData[id] = doc;
      }
    }
    console.log(`Loaded from batch-ops-extracted.json: ${Object.keys(data).length} docs`);
  }
  
  return allData;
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
    /Copyright/
  ];
  
  const isInvalid = invalidPatterns.some(p => p.test(title));
  
  if (isInvalid || !title || title.length < 5) {
    // 尝试从URL或其他信息重建标题
    if (doc.url) {
      const urlTitle = doc.title || '';
      // 尝试从页面标题重建
      const h1Match = doc.text ? doc.text.match(/^(.*?帮助文档)/m) : null;
      if (h1Match) {
        title = h1Match[1];
      } else {
        title = `${doc.id} 帮助文档`;
      }
    } else {
      title = `${doc.id} 帮助文档`;
    }
  }
  
  return title;
}

// 下载图片
async function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    protocol.get(url, (response) => {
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
    }).on('error', reject);
  });
}

// 下载所有图片
async function downloadAllImages(allData) {
  let imgIndex = 0;
  const imageMap = {};
  const totalImages = Object.values(allData).reduce((sum, doc) => sum + (doc.images?.length || 0), 0);
  
  console.log(`\nDownloading ${totalImages} images...`);
  
  for (const [docId, doc] of Object.entries(allData)) {
    const urls = doc.images || [];
    const localPaths = [];
    
    for (const url of urls) {
      imgIndex++;
      const ext = url.match(/\.(jpg|jpeg|png|gif|webp)/i)?.[1] || 'jpg';
      const filename = `img_${String(imgIndex).padStart(4, '0')}.${ext}`;
      const filepath = path.join(IMAGES_DIR, filename);
      
      if (!fs.existsSync(filepath)) {
        try {
          await downloadImage(url, filepath);
          if (imgIndex % 10 === 0) {
            console.log(`  Downloaded ${imgIndex}/${totalImages}`);
          }
        } catch (e) {
          console.error(`  Failed: ${url.substring(0, 50)}... - ${e.message}`);
          continue;
        }
      }
      localPaths.push(filepath);
    }
    imageMap[docId] = localPaths;
  }
  
  console.log(`Downloaded ${imgIndex} images`);
  return imageMap;
}

// 获取图片base64数据
function getImageData(filepath) {
  if (!fs.existsSync(filepath)) return null;
  const data = fs.readFileSync(filepath);
  const ext = path.extname(filepath).toLowerCase().replace('.', '');
  const type = ext === 'jpg' || ext === 'jpeg' ? 'jpg' : ext === 'png' ? 'png' : 'jpg';
  return { data, type };
}

// 生成Word文档
async function generateWordDoc(categoryName, docIds, allData, imageMap) {
  const children = [];
  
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
  
  let totalImages = 0;
  let hasContentCount = 0;
  docIds.forEach(id => {
    if (allData[id]) {
      totalImages += allData[id].images?.length || 0;
      if (allData[id].text && allData[id].text.length > 50) hasContentCount++;
    }
  });
  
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
      children: [new TextRun({ text: `${index + 1}. ${title}`, size: 24, font: '微软雅黑' })],
      spacing: { before: 100, after: 100 }
    }));
  });
  
  children.push(new Paragraph({ children: [], pageBreakBefore: true }));
  
  // 文档内容
  for (let i = 0; i < docIds.length; i++) {
    const id = docIds[i];
    const doc = allData[id];
    
    if (!doc) {
      children.push(new Paragraph({
        children: [new TextRun({ text: `文档 ${id}（暂无内容）`, bold: true, size: 32, font: '微软雅黑' })],
        spacing: { before: 1000, after: 500 }
      }));
      children.push(new Paragraph({ children: [], pageBreakBefore: true }));
      continue;
    }
    
    const title = doc._fixedTitle || fixTitle(doc);
    
    // 标题
    children.push(new Paragraph({
      children: [new TextRun({ text: `${i + 1}、${title}`, bold: true, size: 32, font: '微软雅黑' })],
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 400, after: 200 }
    }));
    
    // 原文链接
    if (doc.url) {
      children.push(new Paragraph({
        children: [new TextRun({ text: `原文链接：${doc.url}`, size: 20, font: '微软雅黑', color: '888888' })],
        spacing: { before: 50 }
      }));
    }
    
    // 文本内容
    const text = doc.text || '';
    const paragraphs = text.split('\n').filter(p => p.trim().length > 0);
    for (const para of paragraphs) {
      children.push(new Paragraph({
        children: [new TextRun({ text: para.trim(), size: 24, font: '微软雅黑' })],
        spacing: { before: 60, after: 60 }
      }));
    }
    
    // 图片
    const images = imageMap[id] || [];
    for (const imgPath of images) {
      const imgData = getImageData(imgPath);
      if (imgData) {
        children.push(new Paragraph({
          children: [new ImageRun({
            data: imgData.data,
            transformation: { width: 500, height: 350, keepAspectRatio: true, quality: 100 },
            type: imgData.type
          })],
          alignment: AlignmentType.CENTER,
          spacing: { before: 200, after: 200 }
        }));
      }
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
  console.log('=== 分类文档生成器 ===\n');
  
  // 1. 加载所有数据
  console.log('Step 1: Loading data...');
  const allData = loadAllData();
  console.log(`Total documents loaded: ${Object.keys(allData).length}`);
  
  // 2. 修复所有标题
  console.log('\nStep 2: Fixing titles...');
  for (const [id, doc] of Object.entries(allData)) {
    doc._fixedTitle = fixTitle(doc);
  }
  
  // 3. 按分类组织文档
  console.log('\nStep 3: Organizing by category...');
  const categories = {};
  for (const [id, doc] of Object.entries(allData)) {
    const catId = doc.category || 'unknown';
    if (!categories[catId]) categories[catId] = [];
    categories[catId].push(id);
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
  
  console.log('\n=== All documents generated! ===');
}

main().catch(console.error);
