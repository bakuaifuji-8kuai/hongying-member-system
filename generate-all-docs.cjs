const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, ImageRun, HeadingLevel, AlignmentType, PageBreak, Table, TableRow, TableCell, WidthType, BorderStyle } = require('docx');

const DATA_FILE = path.join(__dirname, 'help-output', 'browser-extracted-v3.json');
const IMAGES_DIR = path.join(__dirname, 'help-output', 'images-final');
const IMG_MAP_FILE = path.join(__dirname, 'help-output', 'img-map.json');
const OUTPUT_DIR = path.join(__dirname, 'help-output');

// 分类名称映射
const CATEGORY_NAMES = {
  '23': '商城',
  '24': '门店',
  '25': '客户',
  '26': '商品',
  '27': '订单',
  '28': '设置',
  '56': '运营',
  '57': '数据',
  '111': '钱包',
  '118': '营运',
};

// 加载数据
const allData = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
const imgMap = fs.existsSync(IMG_MAP_FILE) ? JSON.parse(fs.readFileSync(IMG_MAP_FILE, 'utf-8')) : {};

console.log(`加载 ${Object.keys(allData).length} 篇文档`);
console.log(`图片映射: ${Object.keys(imgMap).length} 张`);

// 按分类分组
const grouped = {};
for (const [id, doc] of Object.entries(allData)) {
  const cat = doc.category || 'unknown';
  if (!grouped[cat]) grouped[cat] = [];
  grouped[cat].push(doc);
}

// 下载缺失的图片
async function downloadMissingImages() {
  const https = require('https');
  const http = require('http');
  // 从已有映射数量开始计数，避免文件名冲突
  let count = Object.keys(imgMap).length;

  for (const [id, doc] of Object.entries(allData)) {
    if (!doc.images) continue;
    for (const url of doc.images) {
      if (imgMap[url]) continue;
      count++;
      const ext = (url.match(/\.(png|jpg|jpeg)/i) || [])[1] || 'png';
      const fname = `img_${String(count).padStart(4, '0')}.${ext}`;
      const filePath = path.join(IMAGES_DIR, fname);
      
      await new Promise((resolve) => {
        const protocol = url.startsWith('https') ? https : http;
        const req = protocol.get(url, (res) => {
          if (res.statusCode === 301 || res.statusCode === 302) {
            req.destroy();
            const protocol2 = res.headers.location.startsWith('https') ? https : http;
            protocol2.get(res.headers.location, (res2) => {
              const chunks = [];
              res2.on('data', c => chunks.push(c));
              res2.on('end', () => {
                fs.writeFileSync(filePath, Buffer.concat(chunks));
                imgMap[url] = fname;
                resolve();
              });
            }).on('error', resolve);
            return;
          }
          const chunks = [];
          res.on('data', c => chunks.push(c));
          res.on('end', () => {
            fs.writeFileSync(filePath, Buffer.concat(chunks));
            imgMap[url] = fname;
            resolve();
          });
        }).on('error', resolve);
        setTimeout(resolve, 5000);
      });
      
      if (count % 20 === 0) console.log(`  下载图片 ${count}...`);
    }
  }
  console.log(`新下载 ${count} 张图片`);
  fs.writeFileSync(IMG_MAP_FILE, JSON.stringify(imgMap, null, 2));
}

// 嵌入单张图片
function embedImage(imgUrl) {
  const paragraphs = [];
  const localFile = imgMap[imgUrl];
  if (localFile && fs.existsSync(path.join(IMAGES_DIR, localFile))) {
    try {
      const imgBuffer = fs.readFileSync(path.join(IMAGES_DIR, localFile));
      paragraphs.push(new Paragraph({
        children: [new ImageRun({
          data: imgBuffer,
          transformation: { width: 500, height: 300 },
          type: 'png',
        })],
        alignment: AlignmentType.CENTER,
        spacing: { before: 100, after: 100 },
      }));
    } catch (e) {
      paragraphs.push(new Paragraph({
        children: [new TextRun({ text: `【此处插入高清截图】`, color: '999999', size: 20, font: 'Microsoft YaHei' })],
        alignment: AlignmentType.CENTER,
        spacing: { before: 50, after: 50 },
      }));
    }
  }
  return paragraphs;
}

// 判断是否是子步骤行（如 （1）、（2）、(1)、(2)、①、② 等）
function isSubStep(line) {
  return /^[（(]\d+[)）]/.test(line) || /^[①②③④⑤⑥⑦⑧⑨⑩]/.test(line) || /^[⓵⓶⓷⓸⓹⓺⓻⓼⓽⓾]/.test(line);
}

// 判断是否是内容块标题（主标题、子标题、子步骤等——这些都是图片放置点）
function isContentBlock(line) {
  return /^[一二三四五六七八九十]、/.test(line) ||
         /^[（(][一二三四五六七八九十]+[)）]/.test(line) ||
         (/^\d+[\.\、]/.test(line) && line.length < 30) ||
         isSubStep(line);
}

// 生成文档内容段落（图片穿插在章节标题和子步骤后）
function buildContentParagraphs(text, images) {
  const paragraphs = [];
  
  if (!text) return paragraphs;

  const lines = text.split('\n');
  const totalImages = images ? images.length : 0;
  
  if (totalImages === 0) {
    // 无图片时简单处理
    for (const line of lines) {
      const t = line.trim();
      if (!t) {
        paragraphs.push(new Paragraph({ spacing: { after: 100 } }));
        continue;
      }
      const isMainTitle = /^[一二三四五六七八九十]、/.test(t) || /^[（(][一二三四五六七八九十]+[)）]/.test(t);
      const isSubTitle = /^\d+[\.\、]/.test(t) && t.length < 30;
      const isNote = t.startsWith('PS') || t.startsWith('特别注意') || t.startsWith('注意');
      
      if (isMainTitle) {
        paragraphs.push(new Paragraph({
          children: [new TextRun({ text: t, bold: true, size: 28, font: 'Microsoft YaHei' })],
          spacing: { before: 200, after: 100 },
          heading: HeadingLevel.HEADING_2,
        }));
      } else if (isSubTitle || isSubStep(t)) {
        paragraphs.push(new Paragraph({
          children: [new TextRun({ text: t, bold: true, size: 24, font: 'Microsoft YaHei' })],
          spacing: { before: 150, after: 80 },
        }));
      } else if (isNote) {
        paragraphs.push(new Paragraph({
          children: [new TextRun({ text: t, bold: true, color: 'CC0000', size: 22, font: 'Microsoft YaHei' })],
          spacing: { before: 100, after: 100 },
        }));
      } else {
        paragraphs.push(new Paragraph({
          children: [new TextRun({ text: t, size: 22, font: 'Microsoft YaHei' })],
          spacing: { after: 60 },
        }));
      }
    }
    return paragraphs;
  }
  
  // 统计所有内容块位置（图片放置点）
  const blockIndices = []; // 每个内容块在 lines 中的索引
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (t && isContentBlock(t)) {
      blockIndices.push(i);
    }
  }
  
  const totalBlocks = blockIndices.length || 1;
  
  // 计算每个内容块是否应该放置图片
  // 将图片均匀分布到内容块中
  const blockHasImage = new Array(totalBlocks).fill(false);
  if (totalImages > 0 && totalBlocks > 0) {
    if (totalImages >= totalBlocks) {
      // 图片多于内容块：每个块至少1张，多余的从前往后分配
      for (let j = 0; j < totalBlocks; j++) {
        blockHasImage[j] = true;
      }
    } else {
      // 图片少于内容块：均匀分布（使用 floor 避免聚类）
      const step = totalBlocks / totalImages;
      for (let j = 0; j < totalImages; j++) {
        const idx = Math.floor(j * step);
        if (idx < totalBlocks) {
          blockHasImage[idx] = true;
        }
      }
    }
  }
  
  let imgIndex = 0; // 当前图片索引
  let blockIdx = 0; // 当前内容块索引
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    if (!line) {
      paragraphs.push(new Paragraph({ spacing: { after: 100 } }));
      continue;
    }

    // 判断是否是标题
    const isMainTitle = /^[一二三四五六七八九十]、/.test(line) || /^[（(][一二三四五六七八九十]+[)）]/.test(line);
    const isSubTitle = /^\d+[\.\、]/.test(line) && line.length < 30;
    const isStep = isSubStep(line);
    const isNote = line.startsWith('PS') || line.startsWith('特别注意') || line.startsWith('注意');
    const isBlock = isMainTitle || isSubTitle || isStep;

    if (isMainTitle) {
      paragraphs.push(new Paragraph({
        children: [new TextRun({ text: line, bold: true, size: 28, font: 'Microsoft YaHei' })],
        spacing: { before: 200, after: 100 },
        heading: HeadingLevel.HEADING_2,
      }));
    } else if (isSubTitle || isStep) {
      paragraphs.push(new Paragraph({
        children: [new TextRun({ text: line, bold: true, size: 24, font: 'Microsoft YaHei' })],
        spacing: { before: 150, after: 80 },
      }));
    } else if (isNote) {
      paragraphs.push(new Paragraph({
        children: [new TextRun({ text: line, bold: true, color: 'CC0000', size: 22, font: 'Microsoft YaHei' })],
        spacing: { before: 100, after: 100 },
      }));
    } else {
      paragraphs.push(new Paragraph({
        children: [new TextRun({ text: line, size: 22, font: 'Microsoft YaHei' })],
        spacing: { after: 60 },
      }));
    }
    
    // 如果当前行是内容块且被分配了图片，在后面插入图片
    if (isBlock && blockIdx < totalBlocks && blockHasImage[blockIdx] && imgIndex < totalImages) {
      paragraphs.push(...embedImage(images[imgIndex]));
      imgIndex++;
    }
    
    if (isBlock) {
      blockIdx++;
    }
  }

  // 末尾插入剩余图片
  while (imgIndex < totalImages) {
    paragraphs.push(...embedImage(images[imgIndex]));
    imgIndex++;
  }

  return paragraphs;
}

// 生成封面
function createCover(categoryName, docCount) {
  return [
    new Paragraph({ spacing: { before: 3000 } }),
    new Paragraph({
      children: [new TextRun({ text: '泓盈智慧零售系统', size: 52, bold: true, font: 'Microsoft YaHei', color: '1a5fb4' })],
      alignment: AlignmentType.CENTER,
    }),
    new Paragraph({ spacing: { after: 400 } }),
    new Paragraph({
      children: [new TextRun({ text: `${categoryName}分类操作手册`, size: 44, bold: true, font: 'Microsoft YaHei' })],
      alignment: AlignmentType.CENTER,
    }),
    new Paragraph({ spacing: { after: 600 } }),
    new Paragraph({
      children: [new TextRun({ text: `共 ${docCount} 篇帮助文档`, size: 28, color: '666666', font: 'Microsoft YaHei' })],
      alignment: AlignmentType.CENTER,
    }),
    new Paragraph({ spacing: { after: 200 } }),
    new Paragraph({
      children: [new TextRun({ text: new Date().toLocaleDateString('zh-CN'), size: 24, color: '888888', font: 'Microsoft YaHei' })],
      alignment: AlignmentType.CENTER,
    }),
    new Paragraph({ children: [new PageBreak()] }),
  ];
}

// 生成单个分类文档
async function generateCategoryDoc(categoryId, docs) {
  const categoryName = CATEGORY_NAMES[categoryId] || `分类${categoryId}`;
  const safeName = categoryName.replace(/[\\/:*?"<>|]/g, '_');
  const outputPath = path.join(OUTPUT_DIR, `${safeName}分类操作手册.docx`);
  
  console.log(`\n生成 ${categoryName}分类 (${docs.length}篇)...`);
  
  const children = [];
  
  // 封面
  children.push(...createCover(categoryName, docs.length));
  
  // 目录
  children.push(new Paragraph({
    children: [new TextRun({ text: '目录', size: 36, bold: true, font: 'Microsoft YaHei' })],
    alignment: AlignmentType.CENTER,
    heading: HeadingLevel.HEADING_1,
  }));
  children.push(new Paragraph({ spacing: { after: 200 } }));
  
  for (let i = 0; i < docs.length; i++) {
    const doc = docs[i];
    const title = doc.title || `文档 ${doc.id}`;
    children.push(new Paragraph({
      children: [new TextRun({ text: `${i + 1}. ${title}`, size: 22, font: 'Microsoft YaHei' })],
      spacing: { after: 80 },
    }));
  }
  
  children.push(new Paragraph({ children: [new PageBreak()] }));
  
  // 文档内容
  for (let i = 0; i < docs.length; i++) {
    const doc = docs[i];
    const title = doc.title || `文档 ${doc.id}`;
    const text = doc.text || '';
    const images = doc.images || [];
    
    console.log(`  [${i+1}/${docs.length}] ${title} (${text.length}字符, ${images.length}图)`);
    
    // 文档标题
    children.push(new Paragraph({
      children: [new TextRun({ text: `${i + 1}. ${title}`, size: 32, bold: true, font: 'Microsoft YaHei', color: '1a5fb4' })],
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 200, after: 200 },
    }));
    
    // 文档内容
    children.push(...buildContentParagraphs(text, images));
    
    // 分页
    children.push(new Paragraph({ children: [new PageBreak()] }));
  }
  
  const doc = new Document({
    styles: {
      default: {
        document: {
          run: { font: 'Microsoft YaHei', size: 22 },
        },
      },
    },
    sections: [{
      properties: {
        page: {
          size: { width: 11906, height: 16838 },
          margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 },
        },
      },
      children,
    }],
  });
  
  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(outputPath, buffer);
  console.log(`  已保存: ${outputPath} (${(buffer.length / 1024 / 1024).toFixed(2)}MB)`);
}

async function main() {
  // 先下载缺失图片
  console.log('检查并下载图片...');
  await downloadMissingImages();
  
  // 按分类生成文档
  for (const [catId, docs] of Object.entries(grouped)) {
    await generateCategoryDoc(catId, docs);
  }
  
  console.log('\n=== 全部完成 ===');
  for (const [catId, docs] of Object.entries(grouped)) {
    const name = CATEGORY_NAMES[catId] || catId;
    console.log(`  ${name}: ${docs.length}篇`);
  }
}

main().catch(console.error);