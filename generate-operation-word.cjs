/**
 * 运营分类帮助文档 - Word生成器
 * 将提取的文档数据生成Word文档
 */

const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, ImageRun, Table, TableRow, TableCell, WidthType, BorderStyle } = require('docx');
const https = require('https');
const http = require('http');

const outputDir = 'd:\\天虹会员系统\\help-output';
const docsDir = path.join(outputDir, 'docs');
const imageDir = path.join(outputDir, 'images');

// 确保目录存在
if (!fs.existsSync(docsDir)) fs.mkdirSync(docsDir, { recursive: true });
if (!fs.existsSync(imageDir)) fs.mkdirSync(imageDir, { recursive: true });

// 图片下载函数
function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(filepath)) {
      resolve(filepath);
      return;
    }
    const protocol = url.startsWith('https') ? https : http;
    protocol.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        downloadImage(response.headers.location, filepath).then(resolve).catch(reject);
        return;
      }
      const file = fs.createWriteStream(filepath);
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve(filepath);
      });
    }).on('error', reject);
  });
}

// 获取图片并转换为base64
async function getImageBase64(url) {
  const imgName = url.split('/').pop().split('?')[0];
  const imgPath = path.join(imageDir, imgName);
  
  await downloadImage(url, imgPath);
  
  try {
    const buffer = fs.readFileSync(imgPath);
    return buffer.toString('base64');
  } catch (err) {
    console.log(`  读取图片失败: ${imgName}`);
    return null;
  }
}

// 将文本转换为段落数组
function textToParagraphs(text) {
  const lines = text.split('\n').filter(line => line.trim());
  return lines.map(line => {
    // 检测是否是标题（以"一、"、"二、"等开头）
    const headingMatch = line.match(/^([一二三四五六七八九十]+)、(.+)/);
    if (headingMatch) {
      return new Paragraph({
        children: [new TextRun({ text: line, bold: true, size: 32 })],
        heading: HeadingLevel.HEADING_2
      });
    }
    return new Paragraph({
      children: [new TextRun({ text: line, size: 24 })]
    });
  });
}

// 从JSON文件读取文档数据
function loadDocData() {
  const docFiles = fs.readdirSync(docsDir).filter(f => f.endsWith('.json'));
  const docs = [];
  
  for (const file of docFiles) {
    try {
      const data = JSON.parse(fs.readFileSync(path.join(docsDir, file), 'utf8'));
      docs.push(data);
    } catch (err) {
      console.log(`读取文件失败: ${file}`);
    }
  }
  
  return docs.sort((a, b) => a.title.localeCompare(b.title, 'zh'));
}

// 生成Word文档
async function generateWordDoc() {
  console.log('=== 运营分类帮助文档生成器 ===\n');
  
  // 加载文档数据
  const docs = loadDocData();
  console.log(`已加载 ${docs.length} 篇文档`);
  
  if (docs.length === 0) {
    console.log('没有文档数据，请先提取文档内容！');
    return;
  }
  
  // 收集所有图片URL
  const allImageUrls = new Set();
  docs.forEach(doc => {
    if (doc.images) {
      doc.images.forEach(url => allImageUrls.add(url));
    }
  });
  
  console.log(`需要下载 ${allImageUrls.size} 张图片\n`);
  
  // 下载所有图片
  const downloadedImages = {};
  let imgIndex = 0;
  for (const url of allImageUrls) {
    imgIndex++;
    const imgName = url.split('/').pop().split('?')[0];
    const imgPath = path.join(imageDir, imgName);
    
    try {
      await downloadImage(url, imgPath);
      downloadedImages[url] = imgPath;
      if (imgIndex % 5 === 0) {
        console.log(`  进度: ${imgIndex}/${allImageUrls.size}`);
      }
    } catch (err) {
      console.log(`  下载失败: ${imgName}`);
    }
  }
  
  console.log(`\n图片下载完成，共 ${Object.keys(downloadedImages).length} 张\n`);
  
  // 构建Word文档内容
  console.log('构建Word文档...');
  
  const children = [];
  
  // 添加封面
  children.push(new Paragraph({ children: [] }));
  children.push(new Paragraph({
    children: [new TextRun({ text: '运营操作手册', bold: true, size: 72 })],
    alignment: 'center',
    spacing: { after: 400 }
  }));
  children.push(new Paragraph({
    children: [new TextRun({ text: '灵智数字化方案', size: 36 })],
    alignment: 'center',
    spacing: { after: 200 }
  }));
  children.push(new Paragraph({
    children: [new TextRun({ text: `共 ${docs.length} 篇文档`, size: 28 })],
    alignment: 'center',
    spacing: { after: 400 }
  }));
  children.push(new Paragraph({ children: [] }));
  
  // 添加目录
  children.push(new Paragraph({
    children: [new TextRun({ text: '目  录', bold: true, size: 36 })],
    heading: HeadingLevel.HEADING_1
  }));
  
  docs.forEach((doc, index) => {
    children.push(new Paragraph({
      children: [new TextRun({ text: `${index + 1}. ${doc.title}`, size: 24 })],
      spacing: { after: 100 }
    }));
  });
  
  children.push(new Paragraph({ children: [] }));
  
  // 添加每篇文档的详细内容
  for (let i = 0; i < docs.length; i++) {
    const doc = docs[i];
    console.log(`  处理文档 ${i + 1}/${docs.length}: ${doc.title}`);
    
    // 文档标题
    children.push(new Paragraph({
      children: [new TextRun({ text: doc.title, bold: true, size: 44 })],
      heading: HeadingLevel.HEADING_1,
      pageBreak: i > 0
    }));
    
    // 文档日期
    if (doc.date) {
      children.push(new Paragraph({
        children: [new TextRun({ text: `更新日期：${doc.date}`, size: 20, color: '666666' })],
        spacing: { after: 200 }
      }));
    }
    
    // 文档内容
    if (doc.text) {
      const paragraphs = textToParagraphs(doc.text);
      children.push(...paragraphs);
    }
    
    // 文档图片
    if (doc.images && doc.images.length > 0) {
      children.push(new Paragraph({ children: [] }));
      children.push(new Paragraph({
        children: [new TextRun({ text: '相关截图', bold: true, size: 28 })],
        heading: HeadingLevel.HEADING_2
      }));
      
      for (const imgUrl of doc.images) {
        const imgPath = downloadedImages[imgUrl];
        if (imgPath && fs.existsSync(imgPath)) {
          try {
            const imgBuffer = fs.readFileSync(imgPath);
            const imgBase64 = imgBuffer.toString('base64');
            const ext = path.extname(imgPath).substring(1);
            
            children.push(new Paragraph({
              children: [new ImageRun({
                data: imgBase64,
                transformation: { width: 600, height: 420, keepAspectRatio: true, quality: 100 },
                type: ext === 'jpg' ? 'jpg' : 'png'
              })],
              alignment: 'center',
              spacing: { before: 200, after: 200 }
            }));
          } catch (err) {
            console.log(`    图片插入失败: ${path.basename(imgPath)}`);
          }
        }
      }
    }
    
    children.push(new Paragraph({ children: [] }));
    children.push(new Paragraph({
      border: { bottom: { style: BorderStyle.SINGLE } },
      children: []
    }));
    children.push(new Paragraph({ children: [] }));
  }
  
  // 生成文档
  console.log('\n生成Word文档...');
  const doc = new Document({
    sections: [{
      properties: {
        page: {
          margin: { top: 720, bottom: 720, left: 720, right: 720 }
        }
      },
      children
    }]
  });
  
  const outputPath = path.join(outputDir, '运营分类操作手册.docx');
  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(outputPath, buffer);
  
  console.log(`\n✓ Word文档已生成: ${outputPath}`);
  console.log(`  共 ${docs.length} 篇文档`);
  console.log(`  共 ${allImageUrls.size} 张图片`);
}

// 运行生成器
generateWordDoc().catch(err => {
  console.error('生成失败:', err);
  process.exit(1);
});
