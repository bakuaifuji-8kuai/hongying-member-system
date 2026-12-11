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

// Category mapping
const CATEGORY_MAP = {
  '23': '门店', '24': '数据', '25': '客户', '26': '商城', '27': '营运',
  '28': '订单', '56': '商品', '57': '钱包', '111': '设置', '118': '资金'
};

const CATEGORY_ORDER = ['23', '24', '25', '26', '27', '28', '56', '57', '111', '118'];

function getLocalImagePath(url) {
  if (!url) return null;
  const filename = url.split('/').pop();
  const localPath = path.join(IMG_DIR, filename);
  if (fs.existsSync(localPath) && fs.statSync(localPath).size > 100) {
    return localPath;
  }
  return null;
}

function imageToRun(imagePath, maxWidth = 450) {
  try {
    const imageBuffer = fs.readFileSync(imagePath);
    return new ImageRun({
      data: imageBuffer,
      transformation: { width: maxWidth, height: Math.round(maxWidth * 0.7) },
      type: 'png'
    });
  } catch(e) {
    // Try as JPEG
    try {
      return new ImageRun({
        data: fs.readFileSync(imagePath),
        transformation: { width: maxWidth, height: Math.round(maxWidth * 0.7) },
        type: 'jpg'
      });
    } catch(e2) {
      return null;
    }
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

function parseDocumentText(text, images) {
  const children = [];
  const lines = text.split('\n').filter(l => l.trim().length > 0);
  
  let imgIndex = 0;
  const localImages = (images || [])
    .map(url => ({ url, localPath: getLocalImagePath(url) }))
    .filter(img => img.localPath);
  
  // Process lines and interleave images
  let i = 0;
  let sectionCount = 0;
  
  while (i < lines.length) {
    const line = lines[i].trim();
    const nextLine = lines[i + 1]?.trim() || '';
    
    // Skip navigation/header lines
    if (/^(帮助中心|搜索|购百数字化解决方案|概况|功能更新|常见问题|操作指引|企微端功能|商城|客户|商品|营运|订单|运营|数据|门店|设置|钱包|资金|超市)$/.test(line)) {
      i++;
      continue;
    }
    if (/^https?:\/\//.test(line) && line.length > 30) {
      i++;
      continue;
    }
    if (/^Copyright/.test(line)) {
      i++;
      continue;
    }
    // Skip date lines
    if (/^\d{4}-\d{2}-\d{2}/.test(line) && line.length < 25) {
      i++;
      continue;
    }
    // Skip breadcrumb lines like "分类名 / 文档名"
    if (/^[\u4e00-\u9fff]+\/[\u4e00-\u9fff]+/.test(line) && line.length < 50) {
      i++;
      continue;
    }
    
    // Detect heading patterns
    const headingMatch = line.match(/^([一二三四五六七八九十]+)[、.](.+)/);
    const numberedMatch = line.match(/^(\d+)[、.](.+)/);
    const subHeadingMatch = line.match(/^（[一二三四五六七八九十\d]+）(.+)/);
    
    let isHeading = false;
    let headingLevel = 0;
    
    if (headingMatch) {
      isHeading = true;
      headingLevel = 1;
    } else if (numberedMatch && line.length < 40) {
      isHeading = true;
      headingLevel = 2;
    } else if (subHeadingMatch && line.length < 60) {
      isHeading = true;
      headingLevel = 3;
    } else if (line.length < 25 && !/[。；]/.test(line) && !/^[a-zA-Z]/.test(line)) {
      // Short line without sentence-ending punctuation - might be a heading
      if (!/[，、：]/.test(line) && line.length > 4) {
        isHeading = true;
        headingLevel = 2;
      }
    }
    
    if (isHeading && line.length < 80) {
      if (headingLevel === 1) {
        children.push(new Paragraph({
          children: [new TextRun({ text: line, bold: true, size: 32, font: 'Microsoft YaHei', color: '1a5fb4' })],
          spacing: { before: 300, after: 200 }
        }));
      } else if (headingLevel === 2) {
        children.push(new Paragraph({
          children: [new TextRun({ text: line, bold: true, size: 28, font: 'Microsoft YaHei' })],
          spacing: { before: 240, after: 120 }
        }));
      } else {
        children.push(new Paragraph({
          children: [new TextRun({ text: line, bold: true, size: 26, font: 'Microsoft YaHei' })],
          spacing: { before: 200, after: 100 }
        }));
      }
      sectionCount++;
      
      // Insert image after certain headings
      if (imgIndex < localImages.length && headingLevel <= 2 && sectionCount % 1 === 0) {
        const img = localImages[imgIndex];
        const imgRun = imageToRun(img.localPath);
        if (imgRun) {
          children.push(new Paragraph({
            children: [imgRun],
            alignment: AlignmentType.CENTER,
            spacing: { before: 200, after: 200 }
          }));
          imgIndex++;
        }
      }
    } else {
      // Regular paragraph text
      // Accumulate consecutive non-heading lines into a paragraph
      let paraText = line;
      i++;
      while (i < lines.length) {
        const nextLine = lines[i].trim();
        // Check if next line is a heading or should break
        const isNextHeading = /^([一二三四五六七八九十]+)[、.]/.test(nextLine) || 
                             /^(\d+)[、.]/.test(nextLine) ||
                             /^（[一二三四五六七八九十\d]+）/.test(nextLine);
        const isNavLine = /^(帮助中心|搜索|购百数字化解决方案|Copyright)/.test(nextLine);
        const isBreadcrumb = /^[\u4e00-\u9fff]+\/[\u4e00-\u9fff]+/.test(nextLine) && nextLine.length < 50;
        
        if (isNextHeading || isNavLine || isBreadcrumb || nextLine === '') break;
        
        // Skip very short lines that look like navigation
        if (nextLine.length < 4 && !/[。；：]/.test(nextLine)) {
          i++;
          continue;
        }
        
        paraText += nextLine;
        i++;
      }
      
      if (paraText.length > 0) {
        children.push(new Paragraph({
          children: [new TextRun({ text: paraText, size: 24, font: 'Microsoft YaHei' })],
          spacing: { before: 60, after: 60 }
        }));
      }
      
      // Insert image after some paragraphs based on position
      if (imgIndex < localImages.length && sectionCount > 0) {
        // Insert images at intervals
        const totalParagraphs = children.filter(c => c instanceof Paragraph).length;
        if (totalParagraphs % 3 === 0) {
          const img = localImages[imgIndex];
          const imgRun = imageToRun(img.localPath);
          if (imgRun) {
            children.push(new Paragraph({
              children: [imgRun],
              alignment: AlignmentType.CENTER,
              spacing: { before: 200, after: 200 }
            }));
            imgIndex++;
          }
        }
      }
    }
    i++;
  }
  
  // Insert any remaining images at the end
  while (imgIndex < localImages.length && imgIndex < localImages.length) {
    const img = localImages[imgIndex];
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

function generateDocument(docId, doc, categoryName) {
  const title = doc.title || docId;
  const text = doc.text || '';
  const images = doc.images || [];
  
  const children = [];
  
  // Document title
  children.push(new Paragraph({
    children: [new TextRun({ text: title, bold: true, size: 36, font: 'Microsoft YaHei', color: '2c3e50' })],
    spacing: { before: 200, after: 200 }
  }));
  
  // Date/source line
  if (doc.url) {
    children.push(new Paragraph({
      children: [new TextRun({ text: `来源：${doc.url}`, size: 20, color: '999999', font: 'Microsoft YaHei' })],
      spacing: { after: 200 }
    }));
  }
  
  // Parse text and interleave images
  const contentChildren = parseDocumentText(text, images);
  children.push(...contentChildren);
  
  // Page break after each document
  children.push(new Paragraph({ children: [new PageBreak()] }));
  
  return { title, children };
}

async function generateCategoryDocs() {
  // Group documents by category
  const byCategory = {};
  Object.entries(data).forEach(([docId, doc]) => {
    const cat = doc.category || 'other';
    if (!byCategory[cat]) byCategory[cat] = [];
    byCategory[cat].push({ id: docId, ...doc });
  });
  
  console.log('Categories:', Object.keys(byCategory).map(c => `${c}(${CATEGORY_MAP[c] || '?'})`));
  
  // Generate one document per category
  for (const catId of CATEGORY_ORDER) {
    const docs = byCategory[catId];
    if (!docs || docs.length === 0) continue;
    
    const categoryName = CATEGORY_MAP[catId] || catId;
    const docChildren = [];
    
    // Add cover page
    docChildren.push(...createCover(categoryName, docs.length));
    
    // Add table of contents
    docChildren.push(new Paragraph({
      children: [new TextRun({ text: '目  录', bold: true, size: 36, font: 'Microsoft YaHei' })],
      alignment: AlignmentType.CENTER,
      spacing: { after: 400 }
    }));
    
    docs.forEach((doc, idx) => {
      let title = doc.title || doc.id;
      // Clean title
      title = title.replace(/^(商城|客户|商品|营运|订单|运营|数据|门店|设置|钱包|资金)[-—]\s*/, '');
      title = title.replace(/^(商城|客户|商品|营运|订单|运营|数据|门店|设置|钱包|资金)\s*\/?\s*/, '');
      title = title.replace(/-灵智数字化方案$/, '');
      
      docChildren.push(new Paragraph({
        children: [new TextRun({ text: `${idx + 1}. ${title}`, size: 24, font: 'Microsoft YaHei' })],
        spacing: { before: 80, after: 80 }
      }));
    });
    
    docChildren.push(new Paragraph({ children: [new PageBreak()] }));
    
    // Add each document's content
    docs.forEach((doc) => {
      const { children } = generateDocument(doc.id, doc, categoryName);
      docChildren.push(...children);
    });
    
    // Create and save document
    const doc = new Document({
      sections: [{
        properties: {
          page: { margin: { top: convertInchesToTwip(1), bottom: convertInchesToTwip(1), left: convertInchesToTwip(1), right: convertInchesToTwip(1) } }
        },
        children: docChildren
      }]
    });
    
    const outputPath = path.join(OUTPUT_DIR, `${categoryName}分类操作手册.docx`);
    const buffer = await Packer.toBuffer(doc);
    fs.writeFileSync(outputPath, buffer);
    console.log(`Generated: ${outputPath} (${(buffer.length / 1024).toFixed(1)} KB, ${docs.length} docs)`);
  }
  
  console.log('\nDone!');
}

generateCategoryDocs().catch(e => console.error('Error:', e));