const fs = require('fs');
const path = require('path');
const { Document } = require('docx');

// 检查生成的Word文档
const outputDir = path.join(__dirname, 'help-output');

// 检查门店分类文档
const testFile = path.join(outputDir, '门店分类操作手册.docx');
console.log('=== 检查门店分类操作手册.docx ===\n');

try {
  const buffer = fs.readFileSync(testFile);
  console.log('文件大小: ' + (buffer.length / 1024 / 1024).toFixed(2) + ' MB');
  
  // 尝试解析文档
  Document.fromBuffer(buffer).then(doc => {
    console.log('文档解析成功');
    console.log('文档段落数: ' + doc.sections[0].children.length);
    
    // 检查是否有图片元素
    let imageCount = 0;
    let textCount = 0;
    for (const child of doc.sections[0].children) {
      if (child.children) {
        for (const subchild of child.children) {
          if (subchild.type === 'image') {
            imageCount++;
          } else {
            textCount++;
          }
        }
      }
    }
    console.log('图片元素数: ' + imageCount);
    console.log('文本元素数: ' + textCount);
    
  }).catch(err => {
    console.error('解析失败: ' + err.message);
  });
} catch(e) {
  console.error('读取文件失败: ' + e.message);
}

// 同时检查原始ZIP结构
console.log('\n=== ZIP结构检查 ===');
const zlib = require('zlib');

try {
  const buffer = fs.readFileSync(testFile);
  
  // 查找PK头（ZIP文件头）
  const pkPositions = [];
  for (let i = 0; i < buffer.length - 4; i++) {
    if (buffer[i] === 0x50 && buffer[i+1] === 0x4B && buffer[i+2] === 0x03 && buffer[i+3] === 0x04) {
      pkPositions.push(i);
    }
  }
  console.log('ZIP条目数: ' + pkPositions.length);
  
  // 搜索媒体文件
  const bufferStr = buffer.toString('latin1');
  const mediaFiles = bufferStr.match(/word\/media\/[^\x00-\x1F"']+\.(png|jpg|jpeg|gif|emf|wmf)/g);
  if (mediaFiles) {
    console.log('媒体文件数: ' + mediaFiles.length);
    console.log('媒体文件示例:');
    mediaFiles.slice(0, 5).forEach(f => console.log('  ' + f));
  } else {
    console.log('未找到媒体文件');
  }
  
  // 搜索关系文件
  const relFiles = bufferStr.match(/word\/_rels\/[^\x00-\x1F"']+\.rels/g);
  if (relFiles) {
    console.log('关系文件数: ' + relFiles.length);
  }
} catch(e) {
  console.error('ZIP检查失败: ' + e.message);
}