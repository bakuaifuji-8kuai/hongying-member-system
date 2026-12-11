const fs = require('fs');

// 检查所有数据源
const files = ['all-docs-final.json', 'browser-extracted-v3.json', 'extracted-data-v2.json', 'extracted-from-browser.json', 'batch-ops-extracted.json'];

for (const file of files) {
  try {
    const data = JSON.parse(fs.readFileSync('help-output/' + file, 'utf-8'));
    console.log('\n=== ' + file + ' ===');
    console.log('文档数: ' + Object.keys(data).length);
    
    // 检查无效标题
    const invalid = [];
    const valid = [];
    for (const [id, doc] of Object.entries(data)) {
      const title = doc.title || '';
      if (!title || title.length < 5 || title.startsWith('以下帮助文档') || title.startsWith('一、') || title.startsWith('注意：')) {
        invalid.push({id, title: title.substring(0, 50)});
      } else {
        valid.push({id, title: title.substring(0, 50)});
      }
    }
    console.log('有效标题: ' + valid.length);
    console.log('无效标题: ' + invalid.length);
    if (invalid.length > 0) {
      console.log('无效标题示例:');
      invalid.slice(0, 5).forEach(d => console.log('  ' + d.id + ': ' + d.title));
    }
    console.log('有效标题示例:');
    valid.slice(0, 5).forEach(d => console.log('  ' + d.id + ': ' + d.title));
  } catch(e) {
    console.log('\n=== ' + file + ' === 错误: ' + e.message);
  }
}