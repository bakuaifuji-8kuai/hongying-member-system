// 快速复刻脚本 - 运营分类
// 直接生成Word文档，包含所有文档的截图占位

const fs = require('fs-extra');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, ImageRun, AlignmentType, PageBreak, Table, TableRow, TableCell, BorderStyle } = require('docx');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
fs.ensureDirSync(OUTPUT_DIR);

// 运营分类完整文档列表
const operationDocs = [
  // 第1页
  { id: 'UGC202604241640012', title: '停车管理【停车设置】帮助文档' },
  { id: 'UGC202604171430053', title: '租借服务【租借单】帮助文档' },
  { id: 'UGC202604171423031', title: '租借服务【物品管理】帮助文档' },
  { id: 'UGC202604171358235', title: '租借服务功能整体介绍（用前必读）' },
  { id: 'UGC202601211658122', title: '应用中心【扫码领券】帮助文档' },
  { id: '20251231', title: '应用中心【问卷调查】帮助文档' },
  { id: 'UGC202511211440412', title: '运营【全员分销】帮助文档' },
  { id: 'UGC202510221054552', title: '应用中心【邀请有礼】帮助文档' },
  { id: 'UGC202508011719186', title: '应用中心【团购接龙】帮助文档' },
  { id: 'UGC202505281740126', title: '逛逛功能整体介绍（用前必读）' },
  // 第2页
  { id: 'UGC202505281728432', title: '逛逛【逛逛内容装修】帮助文档' },
  { id: 'UGC202505281644509', title: '逛逛【逛逛内容管理】帮助文档' },
  { id: 'UGC202505281628427', title: '逛逛【发布逛逛】帮助文档' },
  { id: 'UGC202505281500550', title: '逛逛【逛逛账号】帮助文档' },
  { id: '2025G', title: '【AI小票干预】帮助文档' },
  { id: '2025X', title: '【AI小票规则】帮助文档' },
  { id: '2025P', title: '【AI小票范围】帮助文档' },
  { id: '20250320', title: '虚拟商品功能整体介绍' },
  { id: 'UGC202503041510453', title: '预警管理整体介绍（用前必读）' },
  { id: 'UGC202503041132389', title: '预警管理【不积分列表】帮助文档' },
  // 更多文档需要从浏览器获取...
];

// 生成Word文档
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
  
  operationDocs.forEach((doc, idx) => {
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

  operationDocs.forEach((doc, idx) => {
    // 文档标题
    allParagraphs.push(new Paragraph({
      children: [new TextRun({ text: `${idx + 1}. ${doc.title}`, bold: true, size: 28 })],
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 300, after: 150 }
    }));

    // 占位符
    allParagraphs.push(new Paragraph({
      children: [new TextRun({ 
        text: `[截图占位] 文档ID: ${doc.id}`, 
        italics: true,
        color: '888888'
      })],
      spacing: { after: 200 }
    }));

    allParagraphs.push(new Paragraph({ children: [] }));
  });

  // 生成文档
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

  const outputFile = path.join(OUTPUT_DIR, '泓盈智慧零售系统_操作手册_运营篇.docx');
  const buffer = await Packer.toBuffer(doc);
  await fs.writeFile(outputFile, buffer);

  console.log(`文档已生成: ${outputFile}`);
  console.log(`文档大小: ${(buffer.length / 1024).toFixed(2)} KB`);
  console.log(`包含文档: ${operationDocs.length} 篇`);
}

generateWord().catch(console.error);
