// 对比 all-docs-final.json 和 unique-ops-tabs.json，找出还未提取的文档
const fs = require('fs');
const path = require('path');

const extracted = JSON.parse(fs.readFileSync(path.join(__dirname, 'help-output', 'all-docs-final.json'), 'utf-8'));
const tabs = JSON.parse(fs.readFileSync(path.join(__dirname, 'help-output', 'unique-ops-tabs.json'), 'utf-8'));

const extractedIds = new Set(Object.keys(extracted));

const newTabs = tabs.filter(t => !extractedIds.has(t.id));
const alreadyTabs = tabs.filter(t => extractedIds.has(t.id));

console.log('浏览器中打开的47篇文档中：');
console.log('  - 已提取的：', alreadyTabs.length, '篇');
console.log('  - 未提取的：', newTabs.length, '篇');
console.log('\n未提取文档列表（按顺序）：');
newTabs.forEach((t, i) => {
  console.log(`${i+1}. [${t.id}] ${t.title}  (viewId=${t.viewId})`);
});

// 保存新的待提取列表
fs.writeFileSync(
  path.join(__dirname, 'help-output', 'new-tabs-to-extract.json'),
  JSON.stringify(newTabs, null, 2),
  'utf-8'
);
console.log('\n已保存到 new-tabs-to-extract.json，共 ' + newTabs.length + ' 篇');
