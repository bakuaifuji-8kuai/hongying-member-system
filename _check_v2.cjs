// 读取v2计算表和数据源
const XLSX = require('xlsx');
const fs = require('fs');

// v2计算表
const wb = XLSX.readFile('d:\\泓盈会员系统正式\\泓盈会员系统——软件费用计算表v2.xlsx');
console.log('=== v2 Sheet列表 ===');
wb.SheetNames.forEach(n => console.log(' -', n));

const main = wb.Sheets['附件2_定制软件规模估算'];
const rows = XLSX.utils.sheet_to_json(main, { header: 1 });

console.log(`\n=== v2 总行数: ${rows.length} ===`);
console.log('\n--- 前10行 ---');
rows.slice(0, 10).forEach((r, i) => console.log(`Row ${i+1}:`, JSON.stringify(r)));

console.log('\n--- 最后10行 ---');
rows.slice(-10).forEach((r, i) => console.log(`Row ${rows.length-10+i+1}:`, JSON.stringify(r)));

// 统计重用程度分布
const reuseCount = {};
const categoryCount = {};
let ufpSum = 0, usSum = 0;
let mobileReuseHigh = 0; // 小程序用高重用的
let pcReuseHigh = 0; // PC端用高重用的
let subSystems = new Set();

// 从Row6开始（数据行）
for (let i = 5; i < rows.length; i++) {
  const r = rows[i];
  if (!r || r.length === 0) continue;
  const ufp = r[7]; // H列
  const reuse = r[8]; // I列 重用程度
  const us = r[10]; // K列
  const cat = r[6]; // G列 类别
  const sub = r[1]; // B列 子系统

  if (reuse) reuseCount[reuse] = (reuseCount[reuse] || 0) + 1;
  if (cat) categoryCount[cat] = (categoryCount[cat] || 0) + 1;
  if (typeof ufp === 'number') ufpSum += ufp;
  if (typeof us === 'number') usSum += us;
  if (sub) subSystems.add(sub);

  // 检查重用程度=高的分布
  if (reuse === '高' && ufp) {
    if (sub && (sub.includes('小程序') || sub.includes('移动'))) {
      mobileReuseHigh++;
    } else {
      pcReuseHigh++;
    }
  }
}

console.log('\n=== 子系统 ===');
console.log([...subSystems]);

console.log('\n=== 重用程度分布 ===');
console.log(reuseCount);

console.log('\n=== 功能点类别分布 ===');
console.log(categoryCount);

console.log(`\n=== UFP合计: ${ufpSum}, US合计: ${usSum} ===`);
console.log(`PC端重用=高的数量: ${pcReuseHigh}, 小程序重用=高的数量: ${mobileReuseHigh}`);

// 检查模板基础参数的重用系数
console.log('\n=== 模板基础参数Sheet检查 ===');
const param = wb.Sheets['模板基础参数'];
if (param) {
  const pRows = XLSX.utils.sheet_to_json(param, { header: 1 });
  pRows.forEach((r, i) => console.log(`  Param Row ${i+1}:`, JSON.stringify(r)));
}

// 检查项目特征Sheet
console.log('\n=== 项目特征Sheet检查 ===');
const feat = wb.Sheets['项目特征'];
if (feat) {
  const fRows = XLSX.utils.sheet_to_json(feat, { header: 1 });
  fRows.forEach((r, i) => console.log(`  Feat Row ${i+1}:`, JSON.stringify(r)));
}
