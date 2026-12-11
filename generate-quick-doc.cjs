const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, PageBreak, ImageRun } = require('docx');

const OUTPUT_DIR = path.join(__dirname, 'help-output');

// 分类配置 - 包括所有非超市分类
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

// 读取运营分类已提取的数据
let opsDocs = {};
const opsFile = path.join(OUTPUT_DIR, 'batch-ops-extracted.json');
if (fs.existsSync(opsFile)) {
  opsDocs = JSON.parse(fs.readFileSync(opsFile, 'utf-8'));
  console.log(`Loaded ${Object.keys(opsDocs).length} ops docs`);
}

// 提取所有文档的ID和标题
async function generateWordDoc() {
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
  
  // 运营分类目录（已有完整数据）
  children.push(new Paragraph({
    children: [new TextRun({ text: '运营分类', bold: true, size: 28, font: '微软雅黑' })],
    spacing: { before: 400 }
  }));
  
  const opsDocIds = Object.keys(opsDocs);
  for (const docId of opsDocIds) {
    const doc = opsDocs[docId];
    children.push(new Paragraph({
      children: [new TextRun({ text: doc.title || docId, size: 24, font: '微软雅黑' })],
      spacing: { before: 100 }
    }));
  }
  
  // 其他分类目录（只有ID，没有内容）
  for (const cat of categories) {
    children.push(new Paragraph({
      children: [new TextRun({ text: cat.name + '分类', bold: true, size: 28, font: '微软雅黑' })],
      spacing: { before: 400 }
    }));
    children.push(new Paragraph({
      children: [new TextRun({ text: `详见浏览器访问 https://account.lzstack.com/help/mall/guide-list?category=${cat.id}&guide=2`, size: 24, font: '微软雅黑', color: '888888' })],
      spacing: { before: 100 }
    }));
  }
  
  children.push(new Paragraph({ children: [new PageBreak()] }));
  
  // 运营分类内容（已有完整数据）
  children.push(new Paragraph({
    children: [new TextRun({ text: '运营分类', heading: HeadingLevel.HEADING_1, bold: true, size: 36, font: '微软雅黑' })],
    spacing: { before: 2000, after: 1000 }
  }));
  
  for (const docId of opsDocIds) {
    const doc = opsDocs[docId];
    children.push(new Paragraph({
      children: [new TextRun({ text: doc.title || docId, heading: HeadingLevel.HEADING_2, bold: true, size: 32, font: '微软雅黑' })],
      spacing: { before: 1000, after: 500 }
    }));
    
    // 添加文档内容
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
  
  // 其他分类占位
  for (const cat of categories) {
    children.push(new Paragraph({
      children: [new TextRun({ text: cat.name + '分类', heading: HeadingLevel.HEADING_1, bold: true, size: 36, font: '微软雅黑' })],
      spacing: { before: 2000, after: 1000 }
    }));
    children.push(new Paragraph({
      children: [new TextRun({ text: `请访问以下链接查看完整文档：`, size: 24, font: '微软雅黑' })],
      spacing: { before: 500 }
    }));
    children.push(new Paragraph({
      children: [new TextRun({ text: `https://account.lzstack.com/help/mall/guide-list?category=${cat.id}&guide=2`, size: 24, font: '微软雅黑', color: '0000FF' })],
      spacing: { before: 200 }
    }));
    children.push(new Paragraph({ children: [new PageBreak()] }));
  }
  
  const doc = new Document({ sections: [{ children }] });
  const buffer = await Packer.toBuffer(doc);
  
  const outputFile = path.join(OUTPUT_DIR, '灵智数字化方案操作手册.docx');
  fs.writeFileSync(outputFile, buffer);
  console.log(`Word document generated: ${outputFile} (${(buffer.length / 1024 / 1024).toFixed(2)} MB)`);
}

generateWordDoc().catch(console.error);
