const fs = require('fs');
const data = JSON.parse(fs.readFileSync('help-output/browser-extracted-v3.json', 'utf-8'));
console.log('=== 文档标题示例 ===');
for (const [id, doc] of Object.entries(data).slice(0, 10)) {
  console.log(id + ': ' + (doc.title || '无标题').substring(0, 80));
}
console.log('\n=== 检查标题前缀 ===');
const prefixes = {};
for (const [id, doc] of Object.entries(data)) {
  const title = doc.title || '';
  const firstChars = title.substring(0, 10);
  if (!prefixes[firstChars]) prefixes[firstChars] = [];
  prefixes[firstChars].push(id);
}
for (const [prefix, ids] of Object.entries(prefixes).sort((a,b) => b[1].length - a[1].length).slice(0, 10)) {
  console.log('"' + prefix + '...": ' + ids.length + ' 篇');
}