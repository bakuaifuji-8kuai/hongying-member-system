const fs = require('fs-extra');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, ImageRun, AlignmentType, PageBreak } = require('docx');

const OUTPUT_DIR = path.join(__dirname, 'help-output');

// 文档列表
const docs = [
  { id: 'UGC202604241640012', title: '停车管理【停车设置】帮助文档', screenshot: '01_停车设置_完整.png' },
  { id: 'UGC202604171430053', title: '租借服务【租借单】帮助文档', screenshot: '02_租借单_完整.png' },
  { id: 'UGC202604171423031', title: '租借服务【物品管理】帮助文档', screenshot: '03_物品管理_完整.png' },
];

async function generateWord() {
  const allParagraphs = [];

  // 封面
  allParagraphs.push(new Paragraph({
    children: [new TextRun({ text: '泓盈智慧零售系统', bold: true, size: 48, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 }
  }));
  allParagraphs.push(new Paragraph({
    children: [new TextRun({ text: '操作手册 - 运营篇', bold: true, size: 36, font: '微软雅黑' })],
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
    children: [new TextRun({ text: '运营篇目录', bold: true, size: 32 })],
    spacing: { after: 300 }
  }));
  
  docs.forEach((doc, idx) => {
    allParagraphs.push(new Paragraph({
      children: [new TextRun({ text: `${idx + 1}. ${doc.title}`, size: 22 })],
      spacing: { after: 80 }
    }));
  });
  
  allParagraphs.push(new Paragraph({ children: [new PageBreak()] }));

  // 各章节
  allParagraphs.push(new Paragraph({
    children: [new TextRun({ text: '运营', bold: true, size: 36 })],
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 200, after: 200 }
  }));

  for (let i = 0; i < docs.length; i++) {
    const doc = docs[i];
    const imagePath = path.join(OUTPUT_DIR, doc.screenshot);
    
    // 文档标题
    allParagraphs.push(new Paragraph({
      children: [new TextRun({ text: `${i + 1}. ${doc.title}`, bold: true, size: 28 })],
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 300, after: 150 }
    }));

    // 添加截图
    if (fs.existsSync(imagePath)) {
      const imageBuffer = fs.readFileSync(imagePath);
      allParagraphs.push(new Paragraph({
        children: [new ImageRun({
          data: imageBuffer,
          transformation: { width: 500 }
        })],
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 }
      }));
    } else {
      allParagraphs.push(new Paragraph({
        children: [new TextRun({ text: `[截图文件不存在: ${doc.screenshot}]`, color: '888888', italics: true })],
        spacing: { after: 200 }
      }));
    }

    allParagraphs.push(new Paragraph({ children: [] }));
  }

  // 生成文档
  const outputFile = path.join(OUTPUT_DIR, '泓盈智慧零售系统_操作手册_运营篇_示例.docx');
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
}

generateWord().catch(console.error);
