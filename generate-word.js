// 灵智帮助文档批量获取脚本
// 用于获取运营分类的所有文档内容并生成Word

const fs = require('fs-extra');
const path = require('path');
const axios = require('axios');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, ImageRun, AlignmentType } = require('docx');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
const SCREENSHOT_DIR = path.join(OUTPUT_DIR, 'screenshots');

// 确保目录存在
fs.ensureDirSync(OUTPUT_DIR);
fs.ensureDirSync(SCREENSHOT_DIR);

// 运营分类的文档ID列表（从浏览器提取）
const docIds = [
  'UGC202604241640012', // 停车管理【停车设置】帮助文档
  'UGC202604171430053', // 租借服务【租借单】帮助文档
  'UGC202604171423031', // 租借服务【物品管理】帮助文档
  'UGC202604171358235', // 租借服务功能整体介绍（用前必读）
  'UGC202601211658122', // 应用中心【扫码领券】帮助文档
  '20251231',          // 应用中心【问卷调查】帮助文档
  'UGC202511211440412', // 运营【全员分销】帮助文档
  'UGC202510221054552', // 应用中心【邀请有礼】帮助文档
  'UGC202508011719186', // 应用中心【团购接龙】帮助文档
  'UGC202505281740126', // 逛逛功能整体介绍（用前必读）
  // 以下需要从分页中获取
];

// 文档标题映射
const docTitles = {
  'UGC202604241640012': '停车管理【停车设置】帮助文档',
  'UGC202604171430053': '租借服务【租借单】帮助文档',
  'UGC202604171423031': '租借服务【物品管理】帮助文档',
  'UGC202604171358235': '租借服务功能整体介绍（用前必读）',
  'UGC202601211658122': '应用中心【扫码领券】帮助文档',
  '20251231': '应用中心【问卷调查】帮助文档',
  'UGC202511211440412': '运营【全员分销】帮助文档',
  'UGC202510221054552': '应用中心【邀请有礼】帮助文档',
  'UGC202508011719186': '应用中心【团购接龙】帮助文档',
  'UGC202505281740126': '逛逛功能整体介绍（用前必读）'
};

// 请求配置
const axiosConfig = {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'zh-CN,zh;q=0.9'
  },
  timeout: 30000
};

// 延时函数
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// 下载图片
async function downloadImage(url, filename) {
  try {
    const response = await axios.get(url, {
      ...axiosConfig,
      responseType: 'arraybuffer'
    });
    const filepath = path.join(SCREENSHOT_DIR, filename);
    await fs.writeFile(filepath, Buffer.from(response.data));
    return filepath;
  } catch (error) {
    console.error(`  下载图片失败: ${url}`, error.message);
    return null;
  }
}

// 主函数
async function main() {
  console.log('开始生成运营分类操作手册...');
  console.log('='.repeat(50));

  const allParagraphs = [];

  // 添加封面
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

  // 添加分类标题
  allParagraphs.push(new Paragraph({
    children: [new TextRun({ text: '运营', bold: true, size: 36, font: '微软雅黑' })],
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 400, after: 200 }
  }));

  // 遍历文档
  for (let i = 0; i < docIds.length; i++) {
    const docId = docIds[i];
    const title = docTitles[docId] || docId;
    
    console.log(`处理文档 [${i+1}/${docIds.length}]: ${title}`);

    // 添加文档标题
    allParagraphs.push(new Paragraph({
      children: [new TextRun({ text: title, bold: true, size: 28 })],
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 300, after: 150 }
    }));

    // 由于SPA限制，直接添加占位符，提示需要从浏览器获取
    allParagraphs.push(new Paragraph({
      children: [new TextRun({ text: `（文档ID: ${docId}，需从浏览器获取内容）`, italics: true })],
      spacing: { after: 100 }
    }));

    allParagraphs.push(new Paragraph({ children: [] })); // 空行分隔
    
    await sleep(100);
  }

  console.log('\n生成Word文档...');

  // 创建文档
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

  // 保存文档
  const outputFile = path.join(OUTPUT_DIR, '泓盈智慧零售系统_操作手册_运营篇.docx');
  const buffer = await Packer.toBuffer(doc);
  await fs.writeFile(outputFile, buffer);

  console.log(`\n完成！文档已保存至: ${outputFile}`);
  console.log(`文件大小: ${(buffer.length / 1024 / 1024).toFixed(2)} MB`);
}

// 运行主函数
main().catch(console.error);
