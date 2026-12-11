const fs = require('fs-extra');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, ImageRun } = require('docx');

const BASE_DIR = path.join(__dirname, 'help-output', '运营');

async function test() {
  const screenshots = [
    '01_停车设置_部分1.png',
    '01_停车设置_部分2.png'
  ];

  const paragraphs = [];
  
  paragraphs.push(new Paragraph({
    children: [new TextRun({ text: '截图测试文档', bold: true, size: 36 })]
  }));

  for (const ss of screenshots) {
    const ssPath = path.join(BASE_DIR, ss);
    console.log(`检查文件: ${ssPath}`);
    console.log(`文件存在: ${fs.existsSync(ssPath)}`);
    
    if (fs.existsSync(ssPath)) {
      const stats = fs.statSync(ssPath);
      console.log(`文件大小: ${stats.size} bytes`);
      
      try {
        const buffer = fs.readFileSync(ssPath);
        console.log(`读取成功: ${buffer.length} bytes`);
        
        paragraphs.push(new Paragraph({
          children: [new TextRun({ text: `图片: ${ss}`, size: 24 })]
        }));
        
        paragraphs.push(new Paragraph({
          children: [new ImageRun({
            data: buffer,
            transformation: { width: 400 }
          })]
        }));
      } catch (err) {
        console.log(`错误: ${err.message}`);
      }
    }
  }

  const doc = new Document({
    sections: [{ children: paragraphs }]
  });

  const buffer = await Packer.toBuffer(doc);
  const outputFile = path.join(BASE_DIR, 'test-screenshots.docx');
  await fs.writeFile(outputFile, buffer);
  
  console.log(`\n测试文档已生成: ${outputFile}`);
  console.log(`文档大小: ${(buffer.length / 1024).toFixed(2)} KB`);
}

test().catch(console.error);
