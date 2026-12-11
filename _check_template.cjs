// 读取模板的基础参数Sheet和项目特征Sheet
const XLSX = require('xlsx');
const wb = XLSX.readFile('d:\\泓盈会员系统正式\\趣长沙收银系统对接项目——软件费用计算表.xlsx');

console.log('=== Sheet列表 ===');
wb.SheetNames.forEach(n => console.log(' -', n));

// 基础参数Sheet
console.log('\n=== 模板基础参数 ===');
const param = wb.Sheets['模板基础参数'];
console.log(XLSX.utils.sheet_to_json(param, { header: 1 }));

// 项目特征Sheet
console.log('\n=== 项目特征 ===');
const feat = wb.Sheets['项目特征'];
console.log(XLSX.utils.sheet_to_json(feat, { header: 1 }));

// 附件2前几行结构
console.log('\n=== 附件2_定制软件规模估算 表头 ===');
const main = wb.Sheets['附件2_定制软件规模估算'];
const rows = XLSX.utils.sheet_to_json(main, { header: 1 });
rows.slice(0, 8).forEach((r, i) => console.log(`Row ${i+1}:`, JSON.stringify(r)));
console.log('...');
rows.slice(-5).forEach((r, i) => console.log(`Row ${rows.length-5+i+1}:`, JSON.stringify(r)));
