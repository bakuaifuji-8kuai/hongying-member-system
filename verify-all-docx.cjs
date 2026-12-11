const fs = require('fs');
const path = require('path');

const outputDir = path.join(__dirname, 'help-output');
const docxFiles = fs.readdirSync(outputDir).filter(f => f.endsWith('.docx'));

console.log('=== 所有分类文档图片验证 ===\n');

for (const file of docxFiles.sort()) {
  const filepath = path.join(outputDir, file);
  const stats = fs.statSync(filepath);
  const sizeMB = (stats.size / 1024 / 1024).toFixed(2);
  
  try {
    const buffer = fs.readFileSync(filepath);
    const bufferStr = buffer.toString('latin1');
    const mediaFiles = bufferStr.match(/word\/media\/[^\x00-\x1F"']+\.(png|jpg|jpeg|gif|emf|wmf)/g);
    const imageCount = mediaFiles ? mediaFiles.length : 0;
    
    console.log(file);
    console.log('  大小: ' + sizeMB + ' MB | 嵌入图片: ' + imageCount + ' 张');
    console.log('');
  } catch(e) {
    console.log(file + ': 检查失败');
  }
}