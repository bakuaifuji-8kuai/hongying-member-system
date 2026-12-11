const XLSX = require('xlsx');
const wb = XLSX.readFile('d:\\泓盈会员系统正式\\泓盈会员系统——软件费用计算表v3.xlsx');

console.log('=== Sheet列表 ===');
wb.SheetNames.forEach(n => console.log(' -', n));

// 检查项目特征Sheet
console.log('\n=== 项目特征Sheet ===');
const feat = wb.Sheets['项目特征'];
const fRows = XLSX.utils.sheet_to_json(feat, { header: 1, defval: '' });
fRows.forEach((r, i) => console.log(`  F${i+1}:`, JSON.stringify(r)));

// 模板基础参数Sheet
console.log('\n=== 模板基础参数Sheet ===');
const param = wb.Sheets['模板基础参数'];
const pRows = XLSX.utils.sheet_to_json(param, { header: 1, defval: '' });
pRows.forEach((r, i) => console.log(`  P${i+1}:`, JSON.stringify(r)));

// 附件2统计
console.log('\n=== 附件2统计 ===');
const main = wb.Sheets['附件2_定制软件规模估算'];
const rows = XLSX.utils.sheet_to_json(main, { header: 1, defval: '' });

// 顶部汇总
console.log(`C2(功能点合计): ${main['C2'] ? (main['C2'].f || main['C2'].v) : 'empty'}`);
console.log(`C3(调整后功能点): ${main['C3'] ? (main['C3'].f || main['C3'].v) : 'empty'}`);

// 数据行统计
const dist = {};
const catDist = {};
let hasMiniILF = false, hasMiniEIF = false;
let ufpSum = 0, usSum = 0;
let lastRow = rows.length;

for (let i = 5; i < rows.length; i++) {
  const r = rows[i];
  if (!r[0] || r[0] === '合计') continue;
  const sub = r[1];
  const cat = r[6];
  const ufp = typeof r[7] === 'number' ? r[7] : parseFloat(r[7]) || 0;
  const reuse = r[8];
  const us = typeof r[10] === 'number' ? r[10] : parseFloat(r[10]) || 0;

  // 统计
  const key = `${sub}|${reuse}`;
  dist[key] = (dist[key] || 0) + 1;
  catDist[cat] = (catDist[cat] || 0) + 1;
  ufpSum += ufp;
  usSum += us;

  // 检查小程序端ILF/EIF
  if (sub && (sub.includes('小程序'))) {
    if (cat === 'ILF') { console.log(`  ❌ 小程序端发现ILF: R${i+1} ${r[5]}`); hasMiniILF = true; }
    if (cat === 'EIF') { console.log(`  ❌ 小程序端发现EIF: R${i+1} ${r[5]}`); hasMiniEIF = true; }
  }
}

console.log(`\n子系统|重用程度分布:`);
Object.keys(dist).sort().forEach(k => console.log(`  ${k}: ${dist[k]}`));
console.log(`\n功能点类别分布:`, catDist);
console.log(`\nUFP合计: ${ufpSum}, US合计: ${usSum}`);
console.log(`\n小程序端ILF残留: ${hasMiniILF ? '❌ 有!' : '✅ 无'}`);
console.log(`小程序端EIF残留: ${hasMiniEIF ? '❌ 有!' : '✅ 无'}`);

// 检查合并单元格
const merges = main['!merges'] || [];
console.log(`\n合并单元格数量: ${merges.length}`);
merges.forEach((m, i) => {
  const a1 = XLSX.utils.encode_col(m.s.c) + (m.s.r + 1);
  const a2 = XLSX.utils.encode_col(m.e.c) + (m.e.r + 1);
  if (m.s.c !== m.e.c || m.s.r !== m.e.r) {
    console.log(`  M${i+1}: ${a1}:${a2}`);
  }
});

// 公式检查
console.log('\n=== 公式抽样 ===');
['H6', 'I6', 'J6', 'K6', `H${rows.length}`, `K${rows.length}`].forEach(addr => {
  const c = main[addr];
  if (c) console.log(`  ${addr}: f=${c.f ? c.f.substring(0, 50)+'...' : '无'}, v=${c.v}`);
});

// 新模板公式里E4=超高,E5=高,E6=中,E7=低; E9=新增,E10=修改,E11=删除
console.log('\n=== 模板参数核对 ===');
const pSheet = wb.Sheets['模板基础参数'];
console.log('  E4(超高):', pSheet['E4']?.v, '(应为0.1667)');
console.log('  E5(高):', pSheet['E5']?.v, '(应为0.3333)');
console.log('  E6(中):', pSheet['E6']?.v, '(应为0.6667)');
console.log('  E7(低):', pSheet['E7']?.v, '(应为1)');
console.log('  E9(新增):', pSheet['E9']?.v, '(应为1)');
console.log('  E10(修改):', pSheet['E10']?.v, '(应为0.8)');
console.log('  E11(删除):', pSheet['E11']?.v, '(应为0.2)');

// 项目特征核对
console.log('\n=== 项目特征核对 ===');
console.log('  D1(规模):', feat['D1']?.v, '(应为1.21)');
console.log('  D2(类别):', feat['D2']?.v, '(应为1)');
console.log('  D3(性能):', feat['D3']?.v, '(应为1)');
console.log('  D4(兼容):', feat['D4']?.v, '(应为1)');
console.log('  D5(可靠):', feat['D5']?.v, '(应为1)');
console.log('  D6(安全):', feat['D6']?.v, '(应为1)');
console.log('  D7(信创):', feat['D7']?.v, '(应为1.05)');
