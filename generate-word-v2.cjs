const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, ImageRun, HeadingLevel, AlignmentType, PageBreak, TableOfContents, TableOfContentsItem } = require('docx');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
const IMAGES_DIR = path.join(OUTPUT_DIR, 'images');
const DATA_FILE = path.join(OUTPUT_DIR, 'all-docs-final.json');
const OUTPUT_FILE = path.join(__dirname, '运营分类操作手册.docx');

// Read the merged data
const docs = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
const docIds = Object.keys(docs);
console.log(`Loaded ${docIds.length} documents`);

// Helper function to get image data as base64
function getImageData(imageUrl) {
  const filename = imageUrl.split('/').pop().split('?')[0];
  const filepath = path.join(IMAGES_DIR, filename);
  if (fs.existsSync(filepath)) {
    const ext = filename.split('.').pop().toLowerCase();
    const data = fs.readFileSync(filepath);
    const base64 = data.toString('base64');
    return { data: base64, ext: ext === 'jpg' ? 'jpg' : 'png' };
  }
  return null;
}

// Create document content
async function createDocument() {
  const children = [];
  
  // Add cover page
  children.push(new Paragraph({
    children: [new TextRun({
      text: '天虹会员系统',
      bold: true,
      size: 48,
      font: '微软雅黑'
    })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 400, after: 200 }
  }));
  
  children.push(new Paragraph({
    children: [new TextRun({
      text: '操作手册 - 运营篇',
      bold: true,
      size: 36,
      font: '微软雅黑'
    })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 400 }
  }));
  
  children.push(new Paragraph({
    children: [new TextRun({
      text: `共 ${docIds.length} 篇文档`,
      size: 24,
      font: '微软雅黑'
    })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 }
  }));
  
  children.push(new Paragraph({ children: [new PageBreak()] }));
  
  // Add table of contents
  children.push(new Paragraph({
    children: [new TextRun({
      text: '目录',
      bold: true,
      size: 36,
      font: '微软雅黑'
    })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 400 }
  }));
  
  // Add TOC items
  docIds.forEach((id, index) => {
    const doc = docs[id];
    children.push(new Paragraph({
      children: [new TextRun({
        text: `${index + 1}. ${doc.title}`,
        size: 24,
        font: '微软雅黑'
      })],
      spacing: { after: 200 }
    }));
  });
  
  children.push(new Paragraph({ children: [new PageBreak()] }));
  
  // Add each document
  docIds.forEach((id, index) => {
    const doc = docs[id];
    
    // Document title
    children.push(new Paragraph({
      children: [new TextRun({
        text: `${index + 1}. ${doc.title}`,
        bold: true,
        size: 32,
        font: '微软雅黑'
      })],
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 400, after: 200 }
    }));
    
    // Document text
    if (doc.text) {
      const paragraphs = doc.text.split('\n').filter(p => p.trim());
      paragraphs.forEach(para => {
        children.push(new Paragraph({
          children: [new TextRun({
            text: para,
            size: 24,
            font: '微软雅黑'
          })],
          spacing: { after: 100 }
        }));
      });
    }
    
    // Document images
    if (doc.images && doc.images.length > 0) {
      doc.images.forEach(imgUrl => {
        const imgData = getImageData(imgUrl);
        if (imgData) {
          children.push(new Paragraph({
            children: [new ImageRun({
              data: imgData.data,
              transformation: { width: 550, height: 400, keepAspectRatio: true, quality: 100 },
              type: imgData.ext
            })],
            alignment: AlignmentType.CENTER,
            spacing: { before: 200, after: 200 }
          }));
        }
      });
    }
    
    // Page break between documents
    if (index < docIds.length - 1) {
      children.push(new Paragraph({ children: [new PageBreak()] }));
    }
  });
  
  return new Document({
    sections: [{
      children: children
    }]
  });
}

// Generate document
async function main() {
  try {
    console.log('Creating Word document...');
    const doc = await createDocument();
    
    console.log('Packing document...');
    const buffer = await Packer.toBuffer(doc);
    
    fs.writeFileSync(OUTPUT_FILE, buffer);
    console.log(`Document created: ${OUTPUT_FILE}`);
    console.log(`Size: ${(buffer.length / 1024 / 1024).toFixed(2)} MB`);
  } catch (error) {
    console.error('Error creating document:', error);
  }
}

main();
