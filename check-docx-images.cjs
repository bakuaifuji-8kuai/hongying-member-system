const fs = require('fs');
const path = require('path');

// 检查生成的Word文档大小
const outputDir = path.join(__dirname, 'help-output');
const docxFiles = fs.readdirSync(outputDir).filter(f => f.endsWith('.docx'));

console.log('=== 生成的Word文档 ===\n');
for (const file of docxFiles.sort()) {
  const filepath = path.join(outputDir, file);
  const stats = fs.statSync(filepath);
  const sizeMB = (stats.size / 1024 / 1024).toFixed(2);
  
  // 检查文件是否包含嵌入的图片（通过检查ZIP结构）
  let hasImages = false;
  let imageCount = 0;
  
  try {
    // docx是ZIP格式，检查是否包含媒体文件
    const buffer = fs.readFileSync(filepath);
    const zipContent = buffer.toString('binary');
    
    // 查找媒体文件条目
    const mediaMatches = zipContent.match(/\/word\/media\/[^,]+\.(png|jpg|jpeg|gif)/g);
    if (mediaMatches) {
      imageCount = mediaMatches.length;
      hasImages = imageCount > 0;
    }
  } catch(e) {
    // 忽略错误
  }
  
  console.log(file + ':');
  console.log('  大小: ' + sizeMB + ' MB');
  console.log('  嵌入图片: ' + (hasImages ? imageCount + ' 张' : '无'));
  console.log('');
}