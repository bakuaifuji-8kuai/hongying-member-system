const XLSX = require('xlsx');
const wb = XLSX.readFile('d:\\泓盈会员系统正式\\1112泓盈商管商业管理平台项目——软件费用计算表.xlsx');

// 1. 看模板基础参数
console.log('===== 模板基础参数 =====');
const param = wb.Sheets['模板基础参数'];
XLSX.utils.sheet_to_json(param, { header: 1, defval: '' }).forEach((r, i) => 
  console.log(`  P${i+1}:`, JSON.stringify(r))
);

// 2. 看项目特征
console.log('\n===== 项目特征 =====');
const feat = wb.Sheets['项目特征'];
XLSX.utils.sheet_to_json(feat, { header: 1, defval: '' }).forEach((r, i) => 
  console.log(`  F${i+1}:`, JSON.stringify(r))
);

// 3. 看附件2的合并单元格（结构）
console.log('\n===== 附件2合并单元格 =====');
const main = wb.Sheets['附件2_定制软件规模估算'];
const merges = main['!merges'] || [];
console.log(`共 ${merges.length} 处合并`);
merges.slice(0, 30).forEach((m, i) => {
  const cells = [];
  for (let r = m.s.r; r <= m.e.r; r++) {
    for (let c = m.s.c; c <= m.e.c; c++) {
      cells.push(`${XLSX.utils.encode_col(c)}${r+1}`);
    }
  }
  console.log(`  M${i+1}: ${cells[0]}:${cells[cells.length-1]}`);
});
console.log('  ...');

// 4. 统计重用程度分布 + 功能点类别分布 + UFP/US合计
const rows = XLSX.utils.sheet_to_json(main, { header: 1, defval: '' });
const reuseCount = {}, catCount = {}, typeCount = {}, subCount = {};
let ufpSum = 0, usSum = 0;
let sub = '', lvl1 = '', lvl2 = '';

for (let i = 5; i < rows.length; i++) {
  const r = rows[i];
  if (!r[0] && r[0] !== 0) continue; // 跳过空行
  const id = r[0];
  if (id === '合计') continue;
  
  // B列 子系统：如果有值就更新
  if (r[1]) sub = r[1];
  // C列 一级模块
  if (r[2]) lvl1 = r[2];
  // D列 二级模块
  if (r[3]) lvl2 = r[3];
  
  const cat = r[6]; // G列 类别
  const ufp = typeof r[7] === 'number' ? r[7] : parseFloat(r[7]) || 0;
  const reuse = r[8]; // I列
  const mtype = r[9]; // J列
  const us = typeof r[10] === 'number' ? r[10] : parseFloat(r[10]) || 0;
  
  if (reuse) reuseCount[reuse] = (reuseCount[reuse] || 0) + 1;
  if (cat) catCount[cat] = (catCount[cat] || 0) + 1;
  if (mtype) typeCount[mtype] = (typeCount[mtype] || 0) + 1;
  if (sub) subCount[sub] = (subCount[sub] || 0) + 1;
  ufpSum += ufp;
  usSum += us;
}

console.log('\n===== 统计 =====');
console.log('子系统分布:', subCount);
console.log('重用程度:', reuseCount);
console.log('功能点类别:', catCount);
console.log('修改类型:', typeCount);
console.log(`UFP合计: ${ufpSum}, US合计: ${usSum}`);

// 5. 找移动终端/小程序相关行，看重用程度怎么设的
console.log('\n===== 移动终端/小程序相关 =====');
const rows2 = XLSX.utils.sheet_to_json(main, { header: 1, defval: '' });
let curSub = '';
for (let i = 5; i < rows2.length; i++) {
  const r = rows2[i];
  if (r[1]) curSub = r[1];
  if (curSub && (curSub.includes('小程序') || curSub.includes('移动') || curSub.includes('商户助手') || curSub.includes('C端') || curSub.includes('会员端') || curSub.includes('移动端'))) {
    const id = r[0];
    if (id === '合计') continue;
    console.log(`  R${i+1}: id=${r[0]}, sub=${curSub}, 名称=${r[5]}, 类别=${r[6]}, UFP=${r[7]}, 重用=${r[8]}, US=${r[10]}`);
  }
}

// 6. 看合计行和顶部汇总公式
console.log('\n===== 公式检查 =====');
console.log('A2:', main['A2'] ? main['A2'].f || main['A2'].v : 'empty');
console.log('C2:', main['C2'] ? main['C2'].f || main['C2'].v : 'empty');
console.log('A3:', main['A3'] ? main['A3'].f || main['A3'].v : 'empty');
console.log('C3:', main['C3'] ? main['C3'].f || main['C3'].v : 'empty');
// 数据行公式
const dataSample = ['H6', 'I6', 'J6', 'K6'];
dataSample.forEach(addr => {
  const cell = main[addr];
  if (cell) console.log(`${addr}: f=${cell.f || '无'}, v=${cell.v}`);
});
// 合计行
const lastRow = rows.length;
console.log(`\n最后一行(合计)位置: R${lastRow}`);
['A'+lastRow, 'H'+lastRow, 'K'+lastRow].forEach(addr => {
  const cell = main[addr];
  if (cell) console.log(`${addr}: f=${cell.f || '无'}, v=${cell.v}`);
});
