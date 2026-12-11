const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const { Document, Packer, Paragraph, TextRun, ImageRun, HeadingLevel, AlignmentType } = require('docx');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
const IMAGES_DIR = path.join(OUTPUT_DIR, 'images-ops');
const DATA_FILE = path.join(OUTPUT_DIR, 'batch-ops-extracted.json');
const OUTPUT_FILE = path.join(OUTPUT_DIR, '运营分类操作手册.docx');

if (!fs.existsSync(IMAGES_DIR)) {
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
}

const docs = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
const docIds = Object.keys(docs);

async function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    protocol.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        downloadImage(response.headers.location, filepath).then(resolve).catch(reject);
        return;
      }
      if (response.statusCode !== 200) {
        reject(new Error(`HTTP ${response.statusCode} for ${url}`));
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

async function downloadAllImages() {
  let imgIndex = 0;
  const imageMap = {};
  
  for (const docId of docIds) {
    const doc = docs[docId];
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
          console.log(`Downloaded ${imgIndex}/${docIds.length}: ${filename}`);
        } catch (e) {
          console.error(`Failed: ${url} - ${e.message}`);
          continue;
        }
      }
      localPaths.push(filepath);
    }
    imageMap[docId] = localPaths;
  }
  
  return imageMap;
}

function getImageBase64(filepath) {
  if (!fs.existsSync(filepath)) return null;
  const data = fs.readFileSync(filepath);
  const ext = path.extname(filepath).toLowerCase().replace('.', '');
  const type = ext === 'jpg' || ext === 'jpeg' ? 'jpg' : ext === 'png' ? 'png' : 'jpg';
  return { data, type };
}

async function generateWordDoc(imageMap) {
  const children = [];
  
  // Cover page
  children.push(new Paragraph({
    children: [new TextRun({ text: '运营分类操作手册', bold: true, size: 48, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 4000 }
  }));
  children.push(new Paragraph({
    children: [new TextRun({ text: '购百数字化解决方案', size: 32, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 400 }
  }));
  children.push(new Paragraph({
    children: [new TextRun({ text: `共 ${docIds.length} 篇文档`, size: 24, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 200 }
  }));
  children.push(new Paragraph({ children: [], pageBreakBefore: true }));
  
  // Table of contents
  children.push(new Paragraph({
    children: [new TextRun({ text: '目  录', bold: true, size: 36, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 400 }
  }));
  
  docIds.forEach((id, index) => {
    const title = docs[id].title || id;
    children.push(new Paragraph({
      children: [new TextRun({ text: `${index + 1}. ${title}`, size: 24, font: '微软雅黑' })],
      spacing: { before: 100, after: 100 }
    }));
  });
  
  children.push(new Paragraph({ children: [], pageBreakBefore: true }));
  
  // Document content
  docIds.forEach((id, index) => {
    const doc = docs[id];
    const title = doc.title || id;
    const text = doc.text || '';
    const images = imageMap[id] || [];
    
    // Title
    children.push(new Paragraph({
      children: [new TextRun({ text: `${index + 1}、${title}`, bold: true, size: 32, font: '微软雅黑' })],
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 400, after: 200 }
    }));
    
    // Text content
    const paragraphs = text.split('\n').filter(p => p.trim().length > 0);
    for (const para of paragraphs) {
      children.push(new Paragraph({
        children: [new TextRun({ text: para.trim(), size: 24, font: '微软雅黑' })],
        spacing: { before: 60, after: 60 }
      }));
    }
    
    // Images
    for (const imgPath of images) {
      const imgData = getImageBase64(imgPath);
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
    
    // Page break between documents
    if (index < docIds.length - 1) {
      children.push(new Paragraph({ children: [], pageBreakBefore: true }));
    }
  });
  
  const doc = new Document({ sections: [{ children }] });
  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(OUTPUT_FILE, buffer);
  console.log(`Word document generated: ${OUTPUT_FILE} (${(buffer.length / 1024 / 1024).toFixed(2)} MB)`);
}

async function main() {
  console.log(`Processing ${docIds.length} documents...`);
  console.log(`Total images: ${docIds.reduce((sum, id) => sum + (docs[id].images?.length || 0), 0)}`);
  
  console.log('\nStep 1: Downloading images...');
  const imageMap = await downloadAllImages();
  
  console.log('\nStep 2: Generating Word document...');
  await generateWordDoc(imageMap);
  
  console.log('\nDone!');
}

main().catch(console.error);
