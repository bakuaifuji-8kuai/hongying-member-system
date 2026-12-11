const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, ImageRun,
  AlignmentType, PageBreak, WidthType
} = require('docx');

const DATA_FILE = path.join(__dirname, 'help-output', 'browser-extracted-v3.json');
const IMG_DIR = path.join(__dirname, 'help-output', 'images-downloaded');
const OUTPUT_DIR = path.join(__dirname, 'help-output', 'generated-docs');

if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));

const CATEGORY_MAP = {
  '23': '商城', '24': '门店', '25': '客户', '26': '商品', '27': '订单',
  '28': '设置', '56': '运营', '57': '数据', '111': '钱包', '118': '营运'
};

const CATEGORY_ORDER = ['23', '24', '25', '26', '27', '28', '56', '57', '111', '118'];

function getLocalImagePath(url) {
  if (!url) return null;
  let filename = url.split('/').pop().split('?')[0];
  if (!filename || filename === 'img_logo.svg') return null;
  // Only accept png/jpg
  if (!/\.(png|jpe?g|gif|bmp)$/i.test(filename)) return null;
  
  const localPath = path.join(IMG_DIR, filename);
  if (fs.existsSync(localPath) && fs.statSync(localPath).size > 100) {
    return localPath;
  }
  return null;
}

function imageToRun(imagePath, maxWidth = 420) {
  try {
    const imageBuffer = fs.readFileSync(imagePath);
    const ext = path.extname(imagePath).toLowerCase();
    let type = 'png';
    if (ext === '.jpg' || ext === '.jpeg') type = 'jpg';
    else if (ext === '.gif') type = 'gif';
    
    // Read actual image dimensions
    let height = Math.round(maxWidth * 0.7);
    try {
      const buf = imageBuffer.slice(0, 24);
      if (buf[0] === 0x89 && buf[1] === 0x50 && imageBuffer.length > 24) {
        const w = imageBuffer.readUInt32BE(16);
        const h = imageBuffer.readUInt32BE(20);
        if (w > 0 && h > 0) height = Math.round(maxWidth * h / w);
      } else if (buf[0] === 0xFF && buf[1] === 0xD8) {
        // JPEG - keep default height ratio
      }
    } catch(e) {}
    
    return new ImageRun({
      data: imageBuffer,
      transformation: { width: maxWidth, height },
      type
    });
  } catch(e) {
    return null;
  }
}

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

function createToc(documents) {
  const children = [];
  children.push(new Paragraph({
    children: [new TextRun({ text: '目录', bold: true, size: 36, font: 'Microsoft YaHei', color: '2c3e50' })],
    spacing: { after: 400 }
  }));
  
  documents.forEach((doc, idx) => {
    children.push(new Paragraph({
      children: [new TextRun({ text: `${idx + 1}. ${doc.title}`, size: 24, font: 'Microsoft YaHei' })],
      spacing: { after: 120 }
    }));
  });
  
  children.push(new Paragraph({ children: [new PageBreak()] }));
  return children;
}

// Parse document text into structured format with sections and image placeholders
function parseDocumentText(doc) {
  const text = doc.text || '';
  const images = (doc.images || [])
    .map(url => ({ url, localPath: getLocalImagePath(url) }))
    .filter(img => img.localPath);
  
  const children = [];
  const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  
  let imgIndex = 0;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Skip navigation/header lines
    if (/^(帮助中心|搜索|购百数字化解决方案|灵智数字化方案|概况|功能更新|常见问题|操作指引|企微端功能|商城|客户|商品|营运|订单|运营|数据|门店|设置|钱包|资金|超市)$/.test(line)) {
      continue;
    }
    if (/^https?:\/\//.test(line)) continue;
    if (/^Copyright/.test(line)) continue;
    if (/^\d{4}-\d{2}-\d{2}/.test(line) && line.length < 25) continue;
    if (/^[\u4e00-\u9fff]+[-—][\u4e00-\u9fff]+帮助文档/.test(line) && line.length < 60) continue;
    
    // Detect heading patterns
    const mainHeadingMatch = line.match(/^([一二三四五六七八九十]+)[、.](.+)/);
    const numberedHeading = line.match(/^(\d+)[、.](.+)/);
    const subHeading = line.match(/^（([一二三四五六七八九十\d]+)）(.+)/);
    const isNote = /^注意[：:]/.test(line);
    
    if (mainHeadingMatch) {
      // Main section heading
      children.push(new Paragraph({
        children: [new TextRun({ text: line, bold: true, size: 30, font: 'Microsoft YaHei', color: '1a5fb4' })],
        spacing: { before: 300, after: 150 }
      }));
      
      // Insert first image after main heading if available
      if (imgIndex < images.length) {
        const img = images[imgIndex];
        const imgRun = imageToRun(img.localPath);
        if (imgRun) {
          children.push(new Paragraph({
            children: [imgRun],
            alignment: AlignmentType.CENTER,
            spacing: { before: 150, after: 150 }
          }));
          imgIndex++;
        }
      }
      
    } else if (numberedHeading) {
      // Numbered sub-heading
      children.push(new Paragraph({
        children: [new TextRun({ text: line, bold: true, size: 26, font: 'Microsoft YaHei' })],
        spacing: { before: 240, after: 120 }
      }));
      
      // Insert image after numbered heading if available
      if (imgIndex < images.length) {
        const img = images[imgIndex];
        const imgRun = imageToRun(img.localPath);
        if (imgRun) {
          children.push(new Paragraph({
            children: [imgRun],
            alignment: AlignmentType.CENTER,
            spacing: { before: 120, after: 120 }
          }));
          imgIndex++;
        }
      }
      
    } else if (subHeading) {
      // Sub-sub-heading with parentheses
      children.push(new Paragraph({
        children: [new TextRun({ text: line, bold: true, size: 24, font: 'Microsoft YaHei' })],
        spacing: { before: 200, after: 100 }
      }));
      
      // Insert image after sub-heading if available
      if (imgIndex < images.length) {
        const img = images[imgIndex];
        const imgRun = imageToRun(img.localPath);
        if (imgRun) {
          children.push(new Paragraph({
            children: [imgRun],
            alignment: AlignmentType.CENTER,
            spacing: { before: 100, after: 100 }
          }));
          imgIndex++;
        }
      }
      
    } else if (isNote) {
      // Note/warning text
      children.push(new Paragraph({
        children: [new TextRun({ text: line, size: 22, font: 'Microsoft YaHei', color: 'e67e22', italics: true })],
        spacing: { before: 100, after: 80 }
      }));
      
    } else {
      // Regular text - accumulate consecutive lines
      let paraText = line;
      while (i + 1 < lines.length) {
        const nextLine = lines[i + 1];
        // Stop if next line is a heading or special line
        if (/^([一二三四五六七八九十]+)[、.]/.test(nextLine) ||
            /^(\d+)[、.]/.test(nextLine) ||
            /^（[一二三四五六七八九十\d]+）/.test(nextLine) ||
            /^注意[：:]/.test(nextLine)) {
          break;
        }
        // Stop if next line is navigation
        if (/^(帮助中心|搜索|购百数字化解决方案|灵智数字化方案|概况|功能更新|常见问题|操作指引|企微端功能|商城|客户|商品|营运|订单|运营|数据|门店|设置|钱包|资金|超市)$/.test(nextLine)) {
          break;
        }
        paraText += nextLine;
        i++;
      }
      
      children.push(new Paragraph({
        children: [new TextRun({ text: paraText, size: 22, font: 'Microsoft YaHei' })],
        spacing: { before: 80, after: 80 }
      }));
    }
  }
  
  // Insert remaining images at the end
  while (imgIndex < images.length) {
    const img = images[imgIndex];
    const imgRun = imageToRun(img.localPath);
    if (imgRun) {
      children.push(new Paragraph({
        children: [imgRun],
        alignment: AlignmentType.CENTER,
        spacing: { before: 200, after: 200 }
      }));
    }
    imgIndex++;
  }
  
  return children;
}

function generateDocument(doc) {
  const children = [];
  const title = doc.title || doc.id;
  
  // Document title
  children.push(new Paragraph({
    children: [new TextRun({ text: title, bold: true, size: 36, font: 'Microsoft YaHei', color: '2c3e50' })],
    spacing: { before: 200, after: 200 }
  }));
  
  // Parse document with inline images
  const contentChildren = parseDocumentText(doc);
  children.push(...contentChildren);
  
  // Page break after each document
  children.push(new Paragraph({ children: [new PageBreak()] }));
  
  return children;
}

function generateCategoryDoc(categoryId) {
  const categoryName = CATEGORY_MAP[categoryId] || categoryId;
  
  // Get all documents for this category
  const docs = Object.entries(data)
    .filter(([id, doc]) => doc.category === categoryId)
    .map(([id, doc]) => ({ id, ...doc }))
    .sort((a, b) => (a.title || '').localeCompare(b.title || '', 'zh-CN'));
  
  if (docs.length === 0) {
    console.log(`  No documents for category ${categoryId} (${categoryName})`);
    return;
  }
  
  console.log(`  Generating ${categoryName} (${categoryId}): ${docs.length} documents`);
  
  const children = [];
  
  // Cover page
  children.push(...createCover(categoryName, docs.length));
  
  // Table of contents
  children.push(...createToc(docs));
  
  // Each document with its own images
  for (const doc of docs) {
    const docChildren = generateDocument(doc);
    children.push(...docChildren);
  }
  
  // Create document
  const doc = new Document({
    styles: {
      default: {
        document: {
          run: { font: 'Microsoft YaHei', size: 22 }
        }
      }
    },
    sections: [{
      children
    }]
  });
  
  const outputPath = path.join(OUTPUT_DIR, `${categoryName}分类操作手册.docx`);
  
  Packer.toBuffer(doc).then(buffer => {
    fs.writeFileSync(outputPath, buffer);
    const sizeKB = Math.round(buffer.length / 1024);
    console.log(`    Created: ${outputPath} (${sizeKB} KB)`);
  }).catch(err => {
    console.error(`    Error generating ${categoryName}:`, err.message);
  });
  
  return outputPath;
}

// Generate all categories
console.log('Starting document generation (v6 - with fixed image positioning)...\n');

CATEGORY_ORDER.forEach(catId => {
  generateCategoryDoc(catId);
});

console.log('\nGeneration started. Waiting for completion...');

setTimeout(() => {
  const files = fs.readdirSync(OUTPUT_DIR).filter(f => f.endsWith('.docx')).sort();
  console.log(`\nGenerated ${files.length} documents:`);
  let totalSize = 0;
  files.forEach(f => {
    const stat = fs.statSync(path.join(OUTPUT_DIR, f));
    totalSize += stat.size;
    console.log(`  ${f} - ${Math.round(stat.size / 1024)} KB`);
  });
  console.log(`Total size: ${Math.round(totalSize / 1024)} KB`);
}, 8000);