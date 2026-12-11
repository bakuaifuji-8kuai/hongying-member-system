const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const { Document, Packer, Paragraph, TextRun, ImageRun, HeadingLevel, AlignmentType } = require('docx');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
const ALL_DOCS_FILE = path.join(OUTPUT_DIR, 'all-docs-final.json');
const BATCH_FILE = path.join(OUTPUT_DIR, 'batch-ops-extracted.json');
const CORRECT_FILE = path.join(OUTPUT_DIR, 'correct-docs.json');

// Load all available data sources
let allDocs = {};

// Source 1: all-docs-final.json (26 docs)
if (fs.existsSync(ALL_DOCS_FILE)) {
  const docs1 = JSON.parse(fs.readFileSync(ALL_DOCS_FILE, 'utf-8'));
  Object.assign(allDocs, docs1);
  console.log(`Loaded ${Object.keys(docs1).length} docs from all-docs-final.json`);
}

// Source 2: batch-ops-extracted.json (运营分类)
if (fs.existsSync(BATCH_FILE)) {
  const docs2 = JSON.parse(fs.readFileSync(BATCH_FILE, 'utf-8'));
  Object.assign(allDocs, docs2);
  console.log(`Loaded ${Object.keys(docs2).length} docs from batch-ops-extracted.json`);
}

// Source 3: correct-docs.json (from browser extraction)
if (fs.existsSync(CORRECT_FILE)) {
  const docs3 = JSON.parse(fs.readFileSync(CORRECT_FILE, 'utf-8'));
  Object.assign(allDocs, docs3);
  console.log(`Loaded ${Object.keys(docs3).length} docs from correct-docs.json`);
}

console.log(`Total unique docs: ${Object.keys(allDocs).length}`);

// Category mapping based on URL
function getCategory(url) {
  if (!url) return null;
  const catMatch = url.match(/category=(\d+)/);
  if (!catMatch) return null;
  
  const catId = catMatch[1];
  const categoryMap = {
    '23': '商城',
    '25': '客户',
    '26': '商品',
    '27': '订单',
    '28': '设置',
    '57': '数据',
    '24': '门店',
    '111': '钱包',
    '118': '营运',
    '56': '运营'
  };
  
  return categoryMap[catId] || null;
}

// Categorize docs
const docsByCategory = {};
Object.keys(allDocs).forEach(docId => {
  const doc = allDocs[docId];
  const category = getCategory(doc.url) || '其他';
  
  if (!docsByCategory[category]) {
    docsByCategory[category] = {};
  }
  docsByCategory[category][docId] = doc;
});

// Print summary
console.log('\nDocuments by category:');
Object.keys(docsByCategory).forEach(cat => {
  console.log(`  ${cat}: ${Object.keys(docsByCategory[cat]).length} docs`);
});

// Function to download image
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

// Function to get image base64
function getImageBase64(filepath) {
  if (!fs.existsSync(filepath)) return null;
  const data = fs.readFileSync(filepath);
  const ext = path.extname(filepath).toLowerCase().replace('.', '');
  const type = ext === 'jpg' || ext === 'jpeg' ? 'jpg' : ext === 'png' ? 'png' : 'jpg';
  return { data, type };
}

// Function to generate Word document for a category
async function generateCategoryDoc(catName, docs) {
  const docIds = Object.keys(docs);
  
  if (docIds.length === 0) {
    console.log(`Skipping ${catName}: no documents found`);
    return;
  }
  
  console.log(`\nProcessing ${catName} (${docIds.length} docs)...`);
  
  const IMAGES_DIR = path.join(OUTPUT_DIR, `images-${catName}`);
  if (!fs.existsSync(IMAGES_DIR)) {
    fs.mkdirSync(IMAGES_DIR, { recursive: true });
  }
  
  // Download images
  console.log('Downloading images...');
  let imgIndex = 0;
  const imageMap = {};
  let failedCount = 0;
  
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
          if (imgIndex % 50 === 0) console.log(`  Progress: ${imgIndex} images downloaded...`);
        } catch (e) {
          console.error(`  Failed: ${url} - ${e.message}`);
          failedCount++;
          continue;
        }
      }
      localPaths.push(filepath);
    }
    imageMap[docId] = localPaths;
  }
  
  if (failedCount > 0) {
    console.log(`  ${failedCount} images failed to download`);
  }
  
  console.log('Generating Word document...');
  
  const children = [];
  
  // Cover page
  children.push(new Paragraph({
    children: [new TextRun({ text: `${catName}分类操作手册`, bold: true, size: 48, font: '微软雅黑' })],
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
  
  const outputFile = path.join(OUTPUT_DIR, `${catName}分类操作手册.docx`);
  fs.writeFileSync(outputFile, buffer);
  console.log(`Word document generated: ${outputFile} (${(buffer.length / 1024 / 1024).toFixed(2)} MB)`);
  
  return outputFile;
}

// Main function
async function main() {
  console.log('Starting document generation...');
  
  // Generate Word documents for each category that has data
  const categoriesWithData = Object.keys(docsByCategory).filter(cat => Object.keys(docsByCategory[cat]).length > 0);
  
  for (const catName of categoriesWithData) {
    try {
      await generateCategoryDoc(catName, docsByCategory[catName]);
    } catch (e) {
      console.error(`Error generating ${catName} doc: ${e.message}`);
    }
  }
  
  console.log('\nDone!');
}

main().catch(console.error);
