const fs = require('fs-extra');
const path = require('path');
const https = require('https');
const http = require('http');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, ImageRun, AlignmentType, PageBreak, ListItem } = require('docx');

const OUTPUT_DIR = path.join(__dirname, 'help-output', '运营');
const IMG_DIR = path.join(OUTPUT_DIR, 'images');

// 文档列表（运营分类）
const docs = [
  { id: 'UGC202604241640012', title: '停车管理【停车设置】帮助文档' },
  { id: 'UGC202604171430053', title: '租借服务【租借单】帮助文档' },
  { id: 'UGC202604171423031', title: '租借服务【物品管理】帮助文档' },
];

// 下载图片
function downloadImage(url, destPath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    protocol.get(url, (response) => {
      const file = fs.createWriteStream(destPath);
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve(destPath);
      });
    }).on('error', reject);
  });
}

// 生成Word文档
async function generateWord(docContents) {
  await fs.ensureDir(OUTPUT_DIR);
  await fs.ensureDir(IMG_DIR);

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
  
  docContents.forEach((doc, idx) => {
    allParagraphs.push(new Paragraph({
      children: [new TextRun({ text: `${idx + 1}. ${doc.title}`, size: 22 })],
      spacing: { after: 80 }
    }));
  });
  
  allParagraphs.push(new Paragraph({ children: [new PageBreak()] }));

  // 各章节内容
  allParagraphs.push(new Paragraph({
    children: [new TextRun({ text: '运营', bold: true, size: 36 })],
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 200, after: 200 }
  }));

  for (let i = 0; i < docContents.length; i++) {
    const doc = docContents[i];
    
    // 文档标题
    allParagraphs.push(new Paragraph({
      children: [new TextRun({ text: `${i + 1}. ${doc.title}`, bold: true, size: 28 })],
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 300, after: 150 }
    }));

    // 添加文本内容
    for (const para of doc.paragraphs) {
      allParagraphs.push(new Paragraph({
        children: [new TextRun({ text: para, size: 22 })],
        spacing: { after: 100 }
      }));
    }

    // 下载并添加图片
    for (let j = 0; j < doc.images.length; j++) {
      const imgUrl = doc.images[j];
      const imgFileName = `${doc.id}_img_${j}.png`;
      const imgPath = path.join(IMG_DIR, imgFileName);
      
      try {
        if (!fs.existsSync(imgPath)) {
          await downloadImage(imgUrl, imgPath);
        }
        const imageBuffer = fs.readFileSync(imgPath);
        allParagraphs.push(new Paragraph({
          children: [new ImageRun({
            data: imageBuffer,
            transformation: { width: 450 }
          })],
          alignment: AlignmentType.CENTER,
          spacing: { before: 200, after: 200 }
        }));
      } catch (err) {
        console.log(`下载图片失败: ${imgUrl}`, err.message);
        allParagraphs.push(new Paragraph({
          children: [new TextRun({ text: `[图片加载失败]`, color: '888888', italics: true })],
          spacing: { after: 200 }
        }));
      }
    }

    allParagraphs.push(new Paragraph({ children: [] }));
  }

  // 生成文档
  const outputFile = path.join(OUTPUT_DIR, '泓盈智慧零售系统_操作手册_运营篇.docx');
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
}

// 主函数 - 接收从浏览器提取的内容
async function main() {
  // 这里会被实际的文档内容替换
  const sampleContent = [
    {
      id: 'UGC202604241640012',
      title: '停车管理【停车设置】帮助文档',
      paragraphs: [
        '以下帮助文档适用于小程序2.19.18以上版本（为避免影响正常使用，请及时更新版本号）',
        '一、功能说明',
        '用于进行停车设置，可支持对会员绑定车牌数、会员添加/修改车牌次数、未绑定车牌使用停车优惠信息进行设置，设置后若进行了修改，不影响已产生的数据。',
        '二、功能路径',
        '路径：灵智后台 →运营→停车管理→停车设置',
        '三、操作方法',
        '1）会员绑定车牌数：必填，默认值为3，支持输入1-3的整数；',
        '2）会员添加/修改车牌次数：必填，默认值为20，支持输入2-20的整数；',
        '3）未绑定车牌使用停车优惠：非必填，可对未绑定车牌如何使用停车优惠进行设置；',
        '4）可对已保存的设置进行编辑操作，需注意修改后不影响已产生的数据。',
        '四、顾客端小程序',
        '1）如后台设置未绑定车牌使用停车优惠时，未勾选支持使用会员等级优惠抵扣停车费/支持使用积分抵扣/支持使用停车券抵扣停车费，则未绑定车牌号的顾客点击进入停车缴费页面时，会显示"未绑定车牌缴费无法享受部分会员停车优惠权益"；',
        '2）顾客可在"我的车辆"页面查看到当前最多可添加的车牌数量及本年度还可添加/修改车牌的次数；',
        '3）如顾客未绑定车牌，则在"停车缴费"页面会看到无法享受会员权益、优惠券、积分抵扣的功能；'
      ],
      images: [] // 将从浏览器获取后填入
    }
  ];

  await generateWord(sampleContent);
}

main().catch(console.error);
