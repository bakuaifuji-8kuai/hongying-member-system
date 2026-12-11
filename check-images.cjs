const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, 'help-output', 'images-final');

if (!fs.existsSync(imagesDir)) {
  console.log('图片目录不存在');
  process.exit(0);
}

const files = fs.readdirSync(imagesDir);
console.log('图片文件总数: ' + files.length);

// 检查图片大小
const smallFiles = [];
const validFiles = [];

for (const file of files) {
  const filePath = path.join(imagesDir, file);
  const stats = fs.statSync(filePath);
  const size = stats.size;
  
  if (size < 500) {
    smallFiles.push({file, size});
  } else {
    validFiles.push({file, size});
  }
}

console.log('有效图片（>500字节）: ' + validFiles.length);
console.log('无效/占位图（<500字节）: ' + smallFiles.length);

if (smallFiles.length > 0) {
  console.log('\n无效图片示例:');
  smallFiles.slice(0, 10).forEach(f => {
    console.log('  ' + f.file + ': ' + f.size + ' 字节');
  });
}

// 计算总大小
const totalSize = validFiles.reduce((sum, f) => sum + f.size, 0);
console.log('\n有效图片总大小: ' + (totalSize / 1024 / 1024).toFixed(2) + ' MB');

// 检查图片类型
const extensions = {};
for (const file of files) {
  const ext = path.extname(file).toLowerCase();
  extensions[ext] = (extensions[ext] || 0) + 1;
}
console.log('\n图片类型分布:');
for (const [ext, count] of Object.entries(extensions).sort((a,b) => b[1] - a[1])) {
  console.log('  ' + ext + ': ' + count);
}