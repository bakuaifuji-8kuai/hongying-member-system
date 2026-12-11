const fs = require('fs');
const path = require('path');
const https = require('https');
const { Document, Packer, Paragraph, TextRun, ImageRun, HeadingLevel, AlignmentType } = require('docx');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
const IMAGES_DIR = path.join(OUTPUT_DIR, 'images-others');

const CATEGORIES = [
  { name: '商城', ids: JSON.parse(fs.readFileSync(path.join(OUTPUT_DIR, 'cat_23_ids.json'), 'utf-8')).ids || [] },
  { name: '客户', ids: JSON.parse(fs.readFileSync(path.join(OUTPUT_DIR, 'cat_25_ids.json'), 'utf-8')).ids || [] },
  { name: '商品', ids: JSON.parse(fs.readFileSync(path.join(OUTPUT_DIR, 'cat_26_ids.json'), 'utf-8')).ids || [] },
  { name: '订单', ids: JSON.parse(fs.readFileSync(path.join(OUTPUT_DIR, 'cat_27_ids.json'), 'utf-8')).ids || [] },
  { name: '设置', ids: JSON.parse(fs.readFileSync(path.join(OUTPUT_DIR, 'cat_28_ids.json'), 'utf-8')).ids || [] },
  { name: '数据', ids: JSON.parse(fs.readFileSync(path.join(OUTPUT_DIR, 'cat_57_ids.json'), 'utf-8')).ids || [] },
  { name: '门店', ids: JSON.parse(fs.readFileSync(path.join(OUTPUT_DIR, 'cat_24_ids.json'), 'utf-8')).ids || [] },
  { name: '钱包', ids: JSON.parse(fs.readFileSync(path.join(OUTPUT_DIR, 'cat_111_ids.json'), 'utf-8')).ids || [] },
  { name: '营运', ids: JSON.parse(fs.readFileSync(path.join(OUTPUT_DIR, 'cat_118_ids.json'), 'utf-8')).ids || [] },
];

if (!fs.existsSync(IMAGES_DIR)) {
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
}

async function fetchHTML(url) {
  return new Promise((resolve, reject) => {
    https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'text/html'
      }
    }, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        fetchHTML(response.headers.location).then(resolve).catch(reject);
        return;
      }
      if (response.statusCode !== 200) {
        reject(new Error(`HTTP ${response.statusCode}`));
        return;
      }
      let data = '';
      response.on('data', chunk => data += chunk);
      response.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function extractFromHTML(html, docId, category) {
  const titleMatch = html.match(/<title>(.*?)<\/title>/);
  const descMatch = html.match(/<meta\s+name="description"\s+content="(.*?)"/);
  const title = titleMatch ? titleMatch[1].replace('-灵智数字化方案', '') : '';
  const description = descMatch ? descMatch[1] : '';
  
  return {
    id: docId,
    title: title,
    description: description,
    category: category,
    url: `https://account.lzstack.com/help/mall/guide?id=${docId}`,
    text: description,
    images: []
  };
}

async function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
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

async function main() {
  console.log('开始提取所有分类文档...\n');
  
  const allDocs = {};
  let imgIndex = 0;
  
  for (const cat of CATEGORIES) {
    console.log(`\n处理分类: ${cat.name} (${cat.ids.length}篇文档)`);
    
    for (let i = 0; i < cat.ids.length; i++) {
      const docId = cat.ids[i];
      try {
        const url = `https://account.lzstack.com/help/mall/guide?id=${docId}`;
        console.log(`  [${i+1}/${cat.ids.length}] 获取: ${docId}`);
        const html = await fetchHTML(url);
        const doc = extractFromHTML(html, docId, cat.name);
        allDocs[docId] = doc;
      } catch (e) {
        console.error(`  [${i+1}/${cat.ids.length}] 失败: ${docId} - ${e.message}`);
        allDocs[docId] = {
          id: docId,
          title: `文档${docId}`,
          category: cat.name,
          url: `https://account.lzstack.com/help/mall/guide?id=${docId}`,
          text: '',
          images: []
        };
      }
    }
  }
  
  const dataFile = path.join(OUTPUT_DIR, 'all-other-docs-extracted.json');
  fs.writeFileSync(dataFile, JSON.stringify(allDocs, null, 2));
  console.log(`\n数据已保存: ${dataFile}`);
  
  console.log('\n生成Word文档...');
  
  const children = [];
  
  children.push(new Paragraph({
    children: [new TextRun({ text: '其他分类操作手册', bold: true, size: 48, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 4000 }
  }));
  
  const totalDocs = Object.keys(allDocs).length;
  children.push(new Paragraph({
    children: [new TextRun({ text: `共 ${totalDocs} 篇文档`, size: 32, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 400 }
  }));
  children.push(new Paragraph({ children: [], pageBreakBefore: true }));
  
  children.push(new Paragraph({
    children: [new TextRun({ text: '目  录', bold: true, size: 36, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 400 }
  }));
  
  let docIndex = 0;
  for (const cat of CATEGORIES) {
    const catDocs = Object.values(allDocs).filter(d => d.category === cat.name);
    if (catDocs.length === 0) continue;
    
    children.push(new Paragraph({
      children: [new TextRun({ text: cat.name, bold: true, size: 28, font: '微软雅黑' })],
      spacing: { before: 200, after: 100 }
    }));
    
    catDocs.forEach(doc => {
      docIndex++;
      children.push(new Paragraph({
        children: [new TextRun({ text: `${docIndex}. ${doc.title}`, size: 24, font: '微软雅黑' })],
        spacing: { before: 60, after: 60 }
      }));
    });
  }
  
  children.push(new Paragraph({ children: [], pageBreakBefore: true }));
  
  docIndex = 0;
  for (const cat of CATEGORIES) {
    const catDocs = Object.values(allDocs).filter(d => d.category === cat.name);
    if (catDocs.length === 0) continue;
    
    children.push(new Paragraph({
      children: [new TextRun({ text: `${cat.name}`, bold: true, size: 36, font: '微软雅黑' })],
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 400, after: 200 }
    }));
    
    catDocs.forEach(doc => {
      docIndex++;
      children.push(new Paragraph({
        children: [new TextRun({ text: `${docIndex}、${doc.title}`, bold: true, size: 28, font: '微软雅黑' })],
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 300, after: 150 }
      }));
      
      if (doc.description) {
        const paragraphs = doc.description.split('\n').filter(p => p.trim().length > 0);
        for (const para of paragraphs) {
          children.push(new Paragraph({
            children: [new TextRun({ text: para.trim(), size: 24, font: '微软雅黑' })],
            spacing: { before: 60, after: 60 }
          }));
        }
      }
      
      children.push(new Paragraph({
        children: [new TextRun({ text: `原文链接: ${doc.url}`, size: 20, font: '微软雅黑', color: '888888' })],
        spacing: { before: 100 }
      }));
      
      children.push(new Paragraph({ children: [], pageBreakBefore: true }));
    });
  }
  
  const doc = new Document({ sections: [{ children }] });
  const buffer = await Packer.toBuffer(doc);
  const outputFile = path.join(OUTPUT_DIR, '其他分类操作手册.docx');
  fs.writeFileSync(outputFile, buffer);
  console.log(`Word文档已生成: ${outputFile} (${(buffer.length / 1024 / 1024).toFixed(2)} MB)`);
  
  console.log('\n完成！');
}

main().catch(console.error);
