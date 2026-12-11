const data = require('./help-output/browser-extracted-v3.json');
const keys = Object.keys(data);
// Search for missing docs
console.log('=== Search 搜索热词 ===');
keys.forEach(k => { if (data[k].title && data[k].title.includes('搜索热词')) console.log('  [' + k + '] cat=' + data[k].category + ' ' + data[k].title); });
console.log('=== Search 门店管理 ===');
keys.forEach(k => { if (data[k].title && data[k].title.includes('门店管理')) console.log('  [' + k + '] cat=' + data[k].category + ' ' + data[k].title); });
console.log('=== Search 门店 (all) ===');
keys.forEach(k => { if (data[k].title && data[k].title.includes('门店')) console.log('  [' + k + '] cat=' + data[k].category + ' ' + data[k].title); });
// Show text field length for cat 23
console.log('=== Text lengths cat 23 ===');
keys.filter(k => String(data[k].category) === '23').forEach(k => { console.log('  [' + k + '] len=' + (data[k].text||'').length + ' ' + data[k].title); });
