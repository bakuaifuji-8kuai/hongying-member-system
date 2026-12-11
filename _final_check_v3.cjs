const XLSX = require('xlsx');
const wb = XLSX.readFile('d:\\泓盈会员系统正式\\泓盈会员系统——软件费用计算表v3.xlsx');

console.log('========================================');
console.log('  泓盈会员系统 v3 计算表 · 最终自检报告');
console.log('========================================\n');

const main = wb.Sheets['附件2_定制软件规模估算'];
const feat = wb.Sheets['项目特征'];
const param = wb.Sheets['模板基础参数'];

// 1. 参数Sheet检查
console.log('【1】模板基础参数Sheet');
const pRows = XLSX.utils.sheet_to_json(param, { header: 1 });
const checks = [
  { addr:'E5', expect:0.1667, label:'超高=1/6' },
  { addr:'E6', expect:0.3333, label:'高=1/3' },
  { addr:'E7', expect:0.6667, label:'中=2/3' },
  { addr:'E8', expect:1, label:'低=1.0' },
  { addr:'E11', expect:1, label:'新增=1.0' },
  { addr:'E12', expect:0.8, label:'修改=0.8' },
  { addr:'E13', expect:0.2, label:'删除=0.2' },
];
checks.forEach(c => {
  const cell = param[c.addr];
  const val = cell ? (cell.v || 0) : 0;
  const ok = Math.abs(val - c.expect) < 0.01;
  console.log(`  ${ok ? '✅' : '❌'} ${c.addr} ${c.label}: actual=${val}`);
});

// 2. 项目特征Sheet检查
console.log('\n【2】项目特征Sheet');
const featChecks = [
  { addr:'D1', expect:1.21, label:'规模因子=1.21' },
  { addr:'D2', expect:1, label:'软件类别=1.0' },
  { addr:'D3', expect:1, label:'性能效率=1' },
  { addr:'D4', expect:1, label:'兼容性=1' },
  { addr:'D5', expect:1, label:'可靠性=1' },
  { addr:'D6', expect:1, label:'安全性=1' },
  { addr:'D7', expect:1.05, label:'信创=1.05' },
];
featChecks.forEach(c => {
  const cell = feat[c.addr];
  const val = cell ? cell.v : 0;
  const ok = Math.abs(val - c.expect) < 0.01;
  console.log(`  ${ok ? '✅' : '❌'} ${c.addr} ${c.label}: actual=${val}`);
});

// 3. 数据行检查
console.log('\n【3】数据行检查');
const rows = XLSX.utils.sheet_to_json(main, { header: 1, defval: '' });
const WEIGHT = { ILF: 10, EIF: 7, EI: 4, EO: 5, EQ: 4 };
const REUSE_RATE = { '超高': 1/6, '高': 1/3, '中': 2/3, '低': 1.0 };
const MOD_RATE = { '新增': 1.0, '修改': 0.8, '删除': 0.2 };

const dist = {};
const catDist = {};
let miniILF = 0, miniEIF = 0;
let ufpSum = 0, usSum = 0;
let formulaOk = 0, formulaBad = 0;
let sampleChecks = [];

// 先用B列合并值填充（模拟Excel显示）
let curSub = '';
const effectiveRows = [];

for (let i = 5; i < rows.length; i++) {
  const r = rows[i];
  if (!r[0]) continue; // 跳过表头空行
  if (r[0] === '合计') break;
  
  if (r[1]) curSub = r[1];
  
  const cat = r[6];
  const ufp = typeof r[7] === 'number' ? r[7] : parseFloat(r[7]) || 0;
  const reuse = r[8];
  const mtype = r[9];
  const usActual = typeof r[10] === 'number' ? r[10] : parseFloat(r[10]) || 0;
  
  // 理论US
  const expectedUFP = WEIGHT[cat] || 0;
  const expectedUS = Math.round(expectedUFP * (REUSE_RATE[reuse] || 1) * (MOD_RATE[mtype] || 1) * 10000) / 10000;
  
  effectiveRows.push({ curSub, cat, ufp, reuse, mtype, usActual, expectedUS, rowNum: i+1 });
  
  dist[reuse] = (dist[reuse] || 0) + 1;
  catDist[cat] = (catDist[cat] || 0) + 1;
  ufpSum += ufp;
  usSum += usActual;
  
  // 检查公式计算值
  if (Math.abs(usActual - expectedUS) < 0.01) formulaOk++;
  else { formulaBad++; if (sampleChecks.length < 5) sampleChecks.push({ row: i+1, curSub, cat, ufp, reuse, actual: usActual, expected: expectedUS }); }
  
  // 小程序ILF/EIF
  if (curSub.includes('小程序') && (cat === 'ILF')) miniILF++;
  if (curSub.includes('小程序') && (cat === 'EIF')) miniEIF++;
}

console.log(`  ✅ 数据行数: ${effectiveRows.length}`);
console.log(`  ✅ 公式正确: ${formulaOk} 行`);
if (formulaBad > 0) {
  console.log(`  ❌ 公式不符: ${formulaBad} 行`);
  sampleChecks.forEach(s => console.log(`     R${s.row}: ${s.curSub} ${s.cat} UFP=${s.ufp} 重用=${s.reuse} actual=${s.actual} expected=${s.expected}`));
}

// 4. 重用分布
console.log('\n【4】重用程度分布');
Object.keys(dist).sort((a,b) => {
  const order = { '超高': 0, '高': 1, '中': 2, '低': 3 };
  return order[a] - order[b];
}).forEach(k => {
  console.log(`  ${k}(×${(REUSE_RATE[k]*100).toFixed(0)}%) × ${dist[k]} 条 = ${(dist[k]/effectiveRows.length*100).toFixed(1)}%`);
});

// 5. 小程序端检查
console.log('\n【5】小程序端合规检查');
console.log(`  ${miniILF === 0 ? '✅' : '❌'} ILF残留: ${miniILF} 条（应为0）`);
console.log(`  ${miniEIF === 0 ? '✅' : '❌'} EIF残留: ${miniEIF} 条（应为0）`);

// 6. 汇总
console.log('\n【6】汇总统计');
console.log(`  UFP合计: ${ufpSum}`);
console.log(`  US合计: ${Math.round(usSum*10000)/10000}`);

// 费用计算
const scale = 1.21, catF = 1.0, qualF = 1.10, secureF = 1.05;
const prod = 7.01, hpm = 174, price = 1.8;
const adjFP = usSum * scale;
const fee = adjFP * catF * qualF * secureF * prod / hpm * price;
console.log(`  规模因子: ${scale} (预算阶段)`);
console.log(`  软件类别: ${catF} (业务处理)`);
console.log(`  质量特性: ${qualF} (性能+兼容+可靠+安全全满足)`);
console.log(`  信创系数: ${secureF}`);
console.log(`  基准生产率: ${prod} 人时/FP`);
console.log(`  人月折算: ${hpm} 人时/月`);
console.log(`  长沙开发单价: ${price} 万元/人月`);
console.log(`  调整后FP: ${Math.round(adjFP*100)/100}`);
console.log(`  软件开发费: ${Math.round(fee)} 万元`);

console.log('\n========================================');
console.log('  自检完成 ✅');
console.log('========================================');
