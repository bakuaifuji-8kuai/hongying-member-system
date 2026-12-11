const fs = require('fs-extra');
const path = require('path');
const https = require('https');
const http = require('http');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, ImageRun, AlignmentType, PageBreak } = require('docx');

const BASE_DIR = path.join(__dirname, 'help-output', '运营');
const IMG_DIR = path.join(BASE_DIR, 'images');
const JSON_FILE = path.join(BASE_DIR, 'docs-content.json');

// 下载图片
function downloadImage(url, destPath) {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(destPath)) {
      resolve(destPath);
      return;
    }
    const protocol = url.startsWith('https') ? https : http;
    protocol.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        downloadImage(response.headers.location, destPath).then(resolve).catch(reject);
        return;
      }
      const file = fs.createWriteStream(destPath);
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve(destPath);
      });
      file.on('error', reject);
    }).on('error', reject);
  });
}

// 生成Word文档
async function generateWord() {
  await fs.ensureDir(BASE_DIR);
  await fs.ensureDir(IMG_DIR);

  // 读取JSON数据
  const data = await fs.readJson(JSON_FILE);
  const docs = data.docs;

  const allParagraphs = [];

  // 封面
  allParagraphs.push(new Paragraph({
    children: [new TextRun({ text: '泓盈智慧零售系统', bold: true, size: 48, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 }
  }));
  allParagraphs.push(new Paragraph({
    children: [new TextRun({ text: `操作手册 - ${data.category}篇`, bold: true, size: 36, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 400 }
  }));
  allParagraphs.push(new Paragraph({
    children: [new TextRun({ text: `生成日期：${new Date().toLocaleDateString('zh-CN')}`, size: 24 })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 }
  }));
  allParagraphs.push(new Paragraph({ children: [new PageBreak()] }));

  // 目录
  allParagraphs.push(new Paragraph({
    children: [new TextRun({ text: `${data.category}篇目录`, bold: true, size: 32 })],
    spacing: { after: 300 }
  }));
  
  docs.forEach((doc, idx) => {
    allParagraphs.push(new Paragraph({
      children: [new TextRun({ text: `${idx + 1}. ${doc.title}`, size: 22 })],
      spacing: { after: 80 }
    }));
  });
  
  allParagraphs.push(new Paragraph({ children: [new PageBreak()] }));

  // 各章节内容
  allParagraphs.push(new Paragraph({
    children: [new TextRun({ text: data.category, bold: true, size: 36 })],
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 200, after: 200 }
  }));

  for (let i = 0; i < docs.length; i++) {
    const doc = docs[i];
    
    // 文档标题
    allParagraphs.push(new Paragraph({
      children: [new TextRun({ text: `${i + 1}. ${doc.title}`, bold: true, size: 28 })],
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 300, after: 150 }
    }));

    // 添加页面截图（如果存在）
    const screenshotFiles = doc.screenshots || [];
    for (const ssFile of screenshotFiles) {
      const ssPath = path.join(BASE_DIR, ssFile);
      if (fs.existsSync(ssPath)) {
        const imageBuffer = fs.readFileSync(ssPath);
        allParagraphs.push(new Paragraph({
          children: [new ImageRun({
            data: imageBuffer,
            transformation: { width: 500, height: 452 }
          })],
          alignment: AlignmentType.CENTER,
          spacing: { before: 100, after: 100 }
        }));
      }
    }

    // 添加文本内容
    for (const para of doc.paragraphs) {
      const isHeading = para.startsWith('【标题】');
      const cleanText = isHeading ? para.replace('【标题】', '') : para;
      
      if (isHeading) {
        allParagraphs.push(new Paragraph({
          children: [new TextRun({ text: cleanText, bold: true, size: 24 })],
          spacing: { before: 150, after: 80 }
        }));
      } else {
        allParagraphs.push(new Paragraph({
          children: [new TextRun({ text: cleanText, size: 22 })],
          spacing: { after: 100 }
        }));
      }
    }

    // 下载并添加内容图片
    for (let j = 0; j < doc.images.length; j++) {
      const imgUrl = doc.images[j];
      const imgFileName = `${doc.id}_img_${j}.png`;
      const imgPath = path.join(IMG_DIR, imgFileName);
      
      try {
        await downloadImage(imgUrl, imgPath);
        const imageBuffer = fs.readFileSync(imgPath);
        allParagraphs.push(new Paragraph({
          children: [new ImageRun({
            data: imageBuffer,
            transformation: { width: 400, height: 300 }
          })],
          alignment: AlignmentType.CENTER,
          spacing: { before: 200, after: 200 }
        }));
      } catch (err) {
        console.log(`下载图片失败: ${imgUrl}`, err.message);
      }
    }

    allParagraphs.push(new Paragraph({ children: [] }));
  }

  // 生成文档
  const outputFile = path.join(BASE_DIR, `泓盈智慧零售系统_操作手册_${data.category}篇.docx`);
  const doc = new Document({
    sections: [{
      properties: {
        page: {
          margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 }
        }
      },
      children: allParagraphs
    }]
  });

  const buffer = await Packer.toBuffer(doc);
  await fs.writeFile(outputFile, buffer);

  console.log(`文档已生成: ${outputFile}`);
  console.log(`文档大小: ${(buffer.length / 1024).toFixed(2)} KB`);
  console.log(`包含文档: ${docs.length} 篇`);
  console.log(`包含截图: ${docs.reduce((sum, d) => sum + (d.screenshots?.length || 0), 0)} 张`);
  console.log(`包含图片: ${docs.reduce((sum, d) => sum + d.images.length, 0)} 张`);
}

generateWord().catch(console.error);
