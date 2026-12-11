const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, PageBreak } = require('docx');

const OUTPUT_DIR = path.join(__dirname, 'help-output');

// 分类配置
const categories = [
  { id: 23, name: '商城' },
  { id: 25, name: '客户' },
  { id: 26, name: '商品' },
  { id: 27, name: '订单' },
  { id: 28, name: '设置' },
  { id: 57, name: '数据' },
  { id: 24, name: '门店' },
  { id: 111, name: '钱包' },
  { id: 118, name: '营运' },
];

// 合并所有已有数据
function loadAllDocs() {
  const allDocs = {};
  
  // 读取所有可用的数据文件
  const files = [
    'batch-ops-extracted.json',
    'all-docs-final.json',
    'all-docs-combined.json',
    'all-docs-merged.json',
  ];
  
  for (const file of files) {
    const filePath = path.join(OUTPUT_DIR, file);
    if (fs.existsSync(filePath)) {
      try {
        const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        for (const [id, doc] of Object.entries(data)) {
          if (!allDocs[id]) {
            allDocs[id] = doc;
          }
        }
        console.log(`Loaded ${Object.keys(data).length} docs from ${file}`);
      } catch (e) {
        console.error(`Error loading ${file}:`, e.message);
      }
    }
  }
  
  return allDocs;
}

async function generateWordDoc() {
  const allDocs = loadAllDocs();
  console.log(`Total docs: ${Object.keys(allDocs).length}`);
  
  const children = [];
  
  // 封面
  children.push(new Paragraph({
    children: [new TextRun({ text: '灵智数字化方案', bold: true, size: 48, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 4000 }
  }));
  children.push(new Paragraph({
    children: [new TextRun({ text: '操作手册', bold: true, size: 36, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 2000 }
  }));
  children.push(new Paragraph({
    children: [new TextRun({ text: `生成时间：${new Date().toLocaleDateString('zh-CN')}`, size: 24, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 4000 }
  }));
  children.push(new Paragraph({ children: [new PageBreak()] }));
  
  // 目录页
  children.push(new Paragraph({
    children: [new TextRun({ text: '目录', bold: true, size: 36, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 2000 }
  }));
  
  // 已提取文档目录
  const docIds = Object.keys(allDocs);
  children.push(new Paragraph({
    children: [new TextRun({ text: `已提取文档（共 ${docIds.length} 篇）`, bold: true, size: 28, font: '微软雅黑' })],
    spacing: { before: 400 }
  }));
  
  for (const docId of docIds) {
    const doc = allDocs[docId];
    children.push(new Paragraph({
      children: [new TextRun({ text: doc.title || docId, size: 24, font: '微软雅黑' })],
      spacing: { before: 100 }
    }));
  }
  
  // 分类目录
  children.push(new Paragraph({
    children: [new TextRun({ text: '分类索引', bold: true, size: 28, font: '微软雅黑' })],
    spacing: { before: 400 }
  }));
  
  for (const cat of categories) {
    children.push(new Paragraph({
      children: [new TextRun({ text: `${cat.name}分类 (ID: ${cat.id})`, size: 24, font: '微软雅黑' })],
      spacing: { before: 100 }
    }));
  }
  
  children.push(new Paragraph({ children: [new PageBreak()] }));
  
  // 文档内容
  children.push(new Paragraph({
    children: [new TextRun({ text: '文档内容', heading: HeadingLevel.HEADING_1, bold: true, size: 36, font: '微软雅黑' })],
    spacing: { before: 2000, after: 1000 }
  }));
  
  for (const docId of docIds) {
    const doc = allDocs[docId];
    
    children.push(new Paragraph({
      children: [new TextRun({ text: doc.title || docId, heading: HeadingLevel.HEADING_2, bold: true, size: 32, font: '微软雅黑' })],
      spacing: { before: 1000, after: 500 }
    }));
    
    if (doc.url) {
      children.push(new Paragraph({
        children: [new TextRun({ text: `原文链接：${doc.url}`, size: 20, font: '微软雅黑', color: '888888' })],
        spacing: { before: 100 }
      }));
    }
    
    if (doc.text) {
      const paragraphs = doc.text.split('\n');
      for (const para of paragraphs) {
        if (para.trim()) {
          children.push(new Paragraph({
            children: [new TextRun({ text: para.trim(), size: 24, font: '微软雅黑' })],
            spacing: { before: 50 }
          }));
        }
      }
    }
    
    children.push(new Paragraph({ children: [new PageBreak()] }));
  }
  
  const doc = new Document({ sections: [{ children }] });
  const buffer = await Packer.toBuffer(doc);
  
  const outputFile = path.join(OUTPUT_DIR, '灵智数字化方案操作手册.docx');
  fs.writeFileSync(outputFile, buffer);
  console.log(`Word document generated: ${outputFile} (${(buffer.length / 1024 / 1024).toFixed(2)} MB)`);
}

generateWordDoc().catch(console.error);
