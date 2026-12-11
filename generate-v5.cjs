const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, ImageRun, HeadingLevel,
  AlignmentType, PageBreak, Table, TableRow, TableCell, WidthType,
  BorderStyle, HeightRule, convertInchesToTwip
} = require('docx');

const DATA_FILE = path.join(__dirname, 'help-output', 'browser-extracted-v3.json');
const IMG_DIR = path.join(__dirname, 'help-output', 'images-downloaded');
const OUTPUT_DIR = path.join(__dirname, 'help-output', 'generated-docs');

if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));

const CATEGORY_MAP = {
  '23': '门店', '24': '数据', '25': '客户', '26': '商城', '27': '营运',
  '28': '订单', '56': '商品', '57': '钱包', '111': '设置', '118': '资金'
};

// Fix category mapping based on actual help center structure
const ACTUAL_CATEGORY_MAP = {
  '23': '商城', '24': '门店', '25': '客户', '26': '商品', '27': '订单',
  '28': '设置', '56': '运营', '57': '数据', '111': '钱包', '118': '营运'
};

const CATEGORY_ORDER = ['23', '24', '25', '26', '27', '28', '56', '57', '111', '118'];

function getLocalImagePath(url) {
  if (!url) return null;
  const filename = url.split('/').pop().split('?')[0];
  const localPath = path.join(IMG_DIR, filename);
  if (fs.existsSync(localPath) && fs.statSync(localPath).size > 100) {
    return localPath;
  }
  // Try images-final-v2
  const altPath = path.join(__dirname, 'help-output', 'images-final-v2', filename);
  if (fs.existsSync(altPath) && fs.statSync(altPath).size > 100) {
    return altPath;
  }
  return null;
}

function imageToRun(imagePath, maxWidth = 420) {
  try {
    const imageBuffer = fs.readFileSync(imagePath);
    // Try to detect type from filename
    const ext = path.extname(imagePath).toLowerCase();
    let type = 'png';
    if (ext === '.jpg' || ext === '.jpeg') type = 'jpg';
    else if (ext === '.gif') type = 'gif';
    else if (ext === '.bmp') type = 'bmp';
    
    // Get actual image dimensions to maintain aspect ratio
    let height = Math.round(maxWidth * 0.7);
    try {
      // Simple detection by file signature
      const buf = imageBuffer.slice(0, 8);
      if (buf[0] === 0x89 && buf[1] === 0x50) { // PNG
        type = 'png';
        // Read IHDR for dimensions
        if (imageBuffer.length > 24) {
          const w = imageBuffer.readUInt32BE(16);
          const h = imageBuffer.readUInt32BE(20);
          if (w > 0 && h > 0) height = Math.round(maxWidth * h / w);
        }
      } else if (buf[0] === 0xFF && buf[1] === 0xD8) { // JPEG
        type = 'jpg';
      } else if (buf[0] === 0x47 && buf[1] === 0x49) { // GIF
        type = 'gif';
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

// Clean and parse text into structured sections
function parseTextToSections(text) {
  if (!text) return [];
  
  // Split by newlines and clean up
  const rawLines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  
  // Remove navigation/header lines
  const navPattern = /^(帮助中心|搜索|购百数字化解决方案|灵智数字化方案|概况|功能更新|常见问题|操作指引|企微端功能|商城|客户|商品|营运|订单|运营|数据|门店|设置|钱包|资金|超市)$/;
  const cleanLines = rawLines.filter(line => {
    if (navPattern.test(line)) return false;
    if (/^https?:\/\//.test(line)) return false;
    if (/^Copyright/.test(line)) return false;
    if (/^\d{4}-\d{2}-\d{2}/.test(line) && line.length < 25) return false;
    if (/^[\u4e00-\u9fff]+[-—][\u4e00-\u9fff]+帮助文档/.test(line) && line.length < 60) return false;
    return true;
  });
  
  // Group lines into sections based on heading patterns
  const sections = [];
  let currentSection = { heading: '', lines: [] };
  
  for (const line of cleanLines) {
    const headingMatch1 = line.match(/^([一二三四五六七八九十]+)[、.](.+)/);
    const headingMatch2 = line.match(/^(\d+)[、.](.+)/);
    const subHeadingMatch = line.match(/^（([一二三四五六七八九十\d]+)）(.+)/);
    
    if (headingMatch1 || headingMatch2 || subHeadingMatch) {
      // Save previous section
      if (currentSection.lines.length > 0) {
        sections.push(currentSection);
      }
      currentSection = { heading: line, lines: [] };
    } else {
      currentSection.lines.push(line);
    }
  }
  
  if (currentSection.lines.length > 0 || currentSection.heading) {
    sections.push(currentSection);
  }
  
  return sections;
}

function generateDocumentContent(doc) {
  const children = [];
  const title = doc.title || doc.id;
  const text = doc.text || '';
  const images = (doc.images || []).filter(url => getLocalImagePath(url));
  
  // Document title
  children.push(new Paragraph({
    children: [new TextRun({ text: title, bold: true, size: 36, font: 'Microsoft YaHei', color: '2c3e50' })],
    spacing: { before: 200, after: 200 }
  }));
  
  // Parse text into sections
  const sections = parseTextToSections(text);
  
  // Assign images to sections (distribute evenly)
  const imagesPerSection = sections.length > 0 && images.length > 0 
    ? Math.max(1, Math.ceil(images.length / sections.length))
    : 0;
  
  let imgIdx = 0;
  
  for (let sIdx = 0; sIdx < sections.length; sIdx++) {
    const section = sections[sIdx];
    
    // Add section heading
    if (section.heading) {
      const isMainHeading = /^[一二三四五六七八九十]+[、.]/.test(section.heading);
      children.push(new Paragraph({
        children: [new TextRun({ 
          text: section.heading, 
          bold: true, 
          size: isMainHeading ? 30 : 26, 
          font: 'Microsoft YaHei',
          color: isMainHeading ? '1a5fb4' : '2c3e50'
        })],
        spacing: { before: 240, after: 120 }
      }));
    }
    
    // Add section text
    for (const line of section.lines) {
      // Check if line looks like a sub-heading (short, no sentence-ending)
      const isShortLine = line.length < 35 && !/[。；！？.]/.test(line) && !/^[a-zA-Z]/.test(line);
      const isNumbered = /^(\d+)[、.]/.test(line) || /^（\d+）/.test(line);
      
      if (isShortLine && !/[，、：]/.test(line)) {
        // It's a sub-heading
        children.push(new Paragraph({
          children: [new TextRun({ text: line, bold: true, size: 24, font: 'Microsoft YaHei' })],
          spacing: { before: 160, after: 80 }
        }));
      } else if (isNumbered) {
        children.push(new Paragraph({
          children: [new TextRun({ text: line, bold: true, size: 24, font: 'Microsoft YaHei' })],
          spacing: { before: 120, after: 60 }
        }));
      } else {
        // Regular text - accumulate consecutive lines into a paragraph
        let paraText = line;
        children.push(new Paragraph({
          children: [new TextRun({ text: paraText, size: 22, font: 'Microsoft YaHei' })],
          spacing: { before: 60, after: 60 }
        }));
      }
    }
    
    // Insert images after this section
    if (imagesPerSection > 0 && imgIdx < images.length) {
      const endIdx = Math.min(imgIdx + imagesPerSection, images.length);
      for (; imgIdx < endIdx; imgIdx++) {
        const img = images[imgIdx];
        const imgPath = getLocalImagePath(img);
        if (imgPath) {
          const imgRun = imageToRun(imgPath);
          if (imgRun) {
            children.push(new Paragraph({
              children: [imgRun],
              alignment: AlignmentType.CENTER,
              spacing: { before: 200, after: 200 }
            }));
          }
        }
      }
    }
  }
  
  // If no sections parsed, just add raw text
  if (sections.length === 0 && text.length > 0) {
    children.push(new Paragraph({
      children: [new TextRun({ text: text, size: 22, font: 'Microsoft YaHei' })],
      spacing: { before: 100, after: 100 }
    }));
  }
  
  // Add remaining images at the end
  while (imgIdx < images.length) {
    const img = images[imgIdx];
    const imgPath = getLocalImagePath(img);
    if (imgPath) {
      const imgRun = imageToRun(imgPath);
      if (imgRun) {
        children.push(new Paragraph({
          children: [imgRun],
          alignment: AlignmentType.CENTER,
          spacing: { before: 200, after: 200 }
        }));
      }
    }
    imgIdx++;
  }
  
  // Page break
  children.push(new Paragraph({ children: [new PageBreak()] }));
  
  return children;
}

function generateCategoryDoc(categoryId) {
  const categoryName = ACTUAL_CATEGORY_MAP[categoryId] || CATEGORY_MAP[categoryId] || categoryId;
  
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
  
  // Each document
  for (const doc of docs) {
    const docChildren = generateDocumentContent(doc);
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
console.log('Starting document generation...\n');

CATEGORY_ORDER.forEach(catId => {
  generateCategoryDoc(catId);
});

console.log('\nGeneration complete!');
console.log(`Output directory: ${OUTPUT_DIR}`);

// Print stats
setTimeout(() => {
  const files = fs.readdirSync(OUTPUT_DIR).filter(f => f.endsWith('.docx'));
  console.log(`\nGenerated ${files.length} documents:`);
  files.forEach(f => {
    const stat = fs.statSync(path.join(OUTPUT_DIR, f));
    console.log(`  ${f} - ${Math.round(stat.size / 1024)} KB`);
  });
}, 5000);