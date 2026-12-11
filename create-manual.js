// 灵智帮助文档完整复刻方案
// 由于SPA限制，需要通过浏览器自动化完成

const fs = require('fs-extra');
const path = require('path');
const axios = require('axios');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, ImageRun, AlignmentType, PageBreak } = require('docx');

const BASE_URL = 'https://account.lzstack.com';
const OUTPUT_DIR = path.join(__dirname, 'help-output');

// 确保目录存在
fs.ensureDirSync(OUTPUT_DIR);

// 分类ID配置
const categories = [
  { name: '概况', id: 4, pages: 2 },
  { name: '功能更新', id: 76, pages: 9 },
  { name: '常见问题', id: 75, pages: 1 },
  { name: '操作指引', id: 116, pages: 2 },
  { name: '企微端功能', id: 73, pages: 1 },
  { name: '商城', id: 23, pages: 2 },
  { name: '客户', id: 25, pages: 4 },
  { name: '商品', id: 26, pages: 2 },
  { name: '营运', id: 118, pages: 1 },
  { name: '订单', id: 27, pages: 2 },
  { name: '运营', id: 56, pages: 11 },
  { name: '数据', id: 57, pages: 3 },
  { name: '门店', id: 24, pages: 2 },
  { name: '设置', id: 28, pages: 3 },
  { name: '钱包', id: 111, pages: 2 },
  { name: '资金', id: 115, pages: 2 },
  { name: '超市', id: 87, pages: 1 }
];

// 文档ID列表（示例，实际需要从浏览器获取）
const docList = [];

// 生成Word文档框架
async function generateWordFrame() {
  const allParagraphs = [];

  // 封面
  allParagraphs.push(new Paragraph({
    children: [new TextRun({ text: '泓盈智慧零售系统', bold: true, size: 48, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 }
  }));
  allParagraphs.push(new Paragraph({
    children: [new TextRun({ text: '操作手册', bold: true, size: 36, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 400 }
  }));
  allParagraphs.push(new Paragraph({
    children: [new TextRun({ text: `生成日期：${new Date().toLocaleDateString('zh-CN')}`, size: 24 })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 }
  }));
  allParagraphs.push(new Paragraph({ children: [new PageBreak()] }));

  // 目录页
  allParagraphs.push(new Paragraph({
    children: [new TextRun({ text: '目录', bold: true, size: 32 })],
    spacing: { after: 300 }
  }));

  categories.forEach((cat, idx) => {
    allParagraphs.push(new Paragraph({
      children: [new TextRun({ text: `${idx + 1}. ${cat.name}`, size: 24 })],
      spacing: { after: 100 }
    }));
  });

  allParagraphs.push(new Paragraph({ children: [new PageBreak()] }));

  // 各分类章节占位
  categories.forEach((cat, idx) => {
    allParagraphs.push(new Paragraph({
      children: [new TextRun({ text: cat.name, bold: true, size: 36 })],
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 400, after: 200 }
    }));
    allParagraphs.push(new Paragraph({
      children: [new TextRun({ text: `（待补充 ${cat.pages * 10} 篇文档内容）`, italics: true })],
      spacing: { after: 200 }
    }));
    allParagraphs.push(new Paragraph({ children: [new PageBreak()] }));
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

  const outputFile = path.join(OUTPUT_DIR, '泓盈智慧零售系统_操作手册.docx');
  const buffer = await Packer.toBuffer(doc);
  await fs.writeFile(outputFile, buffer);

  console.log(`文档框架已生成: ${outputFile}`);
  return outputFile;
}

// 统计总文档数
function countTotalDocs() {
  return categories.reduce((sum, cat) => sum + cat.pages * 10, 0);
}

// 主函数
async function main() {
  console.log('泓盈智慧零售系统操作手册复刻方案');
  console.log('='.repeat(50));
  console.log('');
  console.log(`分类数量: ${categories.length}`);
  console.log(`预估文档总数: ${countTotalDocs()} 篇`);
  console.log('');
  console.log('分类详情:');
  categories.forEach((cat, idx) => {
    const docs = cat.pages * 10;
    console.log(`  ${idx + 1}. ${cat.name} - 约 ${docs} 篇文档`);
  });
  console.log('');
  console.log('='.repeat(50));
  console.log('');
  
  // 生成文档框架
  await generateWordFrame();
  
  console.log('');
  console.log('说明：');
  console.log('1. 此脚本生成了Word文档框架');
  console.log('2. 实际文档内容需要通过浏览器自动化获取');
  console.log('3. 建议分批处理，每批处理1-2个分类');
  console.log('');
  console.log('下一步：');
  console.log('1. 启动浏览器自动化');
  console.log('2. 逐分类获取文档内容');
  console.log('3. 将获取的内容填入Word文档');
}

main().catch(console.error);
