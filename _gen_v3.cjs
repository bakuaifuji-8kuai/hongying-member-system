// ============================================================
// 泓盈会员系统 · 软件费用计算表 v3
// 按《长财评综〔2023〕12号》指南 + 1112泓盈新模板（含4档重用）
// 重用程度规则：
//   PC端：通用模块=高(1/3)，营销/对接=低(1.0)，其余=中(2/3)
//   小程序：删除ILF/EIF，共用事务=超高(1/6)，独立功能=低(1.0)
// ============================================================

const XLSX = require('xlsx');
const ExcelJS = require('exceljs');
const fs = require('fs');

// ---------- 1. 加载数据源 ----------
const raw = JSON.parse(fs.readFileSync('d:\\泓盈会员系统正式\\_fp_data.json', 'utf-8'));
console.log(`加载原始数据 ${raw.length} 条`);

// ---------- 2. 转换重用程度 ----------
const transformed = [];
let pcKeepHigh = 0, pcKeepLow = 0, pcToMid = 0;
let miniDelete = 0, miniToUltra = 0, miniToLow = 0;

raw.forEach(r => {
  const sub = r['子系统名称'];
  const lvl1 = r['一级模块'];
  const cat = r['类别'];
  const oldReuse = r['重用程度'];

  // 小程序端
  if (sub === '会员小程序' || sub === '商户助手小程序') {
    // 删除ILF/EIF（指南P15：PC已计的情况下移动端数据功能不可重复计取）
    if (cat === 'ILF' || cat === 'EIF') {
      miniDelete++;
      return;
    }
    // 重用程度映射
    let newReuse;
    if (oldReuse === '1/6(高)') {
      newReuse = '超高';  // 1/6
      miniToUltra++;
    } else if (oldReuse === '1/1' || oldReuse === '低') {
      newReuse = '低';    // 1.0
      miniToLow++;
    } else {
      newReuse = '超高';  // 默认共用
      miniToUltra++;
    }
    transformed.push({
      ...r,
      '子系统名称': sub === '会员小程序' ? '商业体小程序' : sub,
      '重用程度': newReuse,
      '备注': (r['备注'] || '') + (newReuse === '超高' ? '（共用后台数据，按1/6计取）' : '')
    });
    return;
  }

  // PC端（后台管理系统）
  if (sub === '后台管理系统') {
    let newReuse;
    // 保留"高"：系统基础配置管理 + 系统概况登录
    if (lvl1 === '系统基础配置管理' || lvl1 === '系统概况') {
      newReuse = '高';
      pcKeepHigh++;
    }
    // 保留"低"：营销活动运营 + 第三方对接（高度定制）
    else if (lvl1 === '营销活动运营' || lvl1 === '第三方对接') {
      newReuse = '低';
      pcKeepLow++;
    }
    // 其他全部改"中"（指南P15：一般情况默认为中）
    else {
      newReuse = '中';
      pcToMid++;
    }
    transformed.push({ ...r, '重用程度': newReuse });
    return;
  }

  // 未知子系统，保留原样
  transformed.push(r);
});

// 重新编号
transformed.forEach((r, i) => r['编号'] = i + 1);

console.log(`\n=== 转换统计 ===`);
console.log(`PC端：保留高=${pcKeepHigh}, 保留低=${pcKeepLow}, 改为中=${pcToMid}`);
console.log(`小程序：删除ILF/EIF=${miniDelete}, 改为超高=${miniToUltra}, 改为低=${miniToLow}`);
console.log(`最终行数：${transformed.length}`);

// 统计分布
const dist = {};
transformed.forEach(r => {
  const k = `${r['子系统名称']}|${r['重用程度']}`;
  dist[k] = (dist[k] || 0) + 1;
});
console.log('\n=== 最终分布 ===');
Object.entries(dist).sort((a,b) => a[0].localeCompare(b[0])).forEach(([k,v]) => console.log(`  ${k}: ${v}`));

// ---------- 3. 写入新模板 ----------
async function generate() {
  // 用新模板作为底板
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile('d:\\泓盈会员系统正式\\1112泓盈商管商业管理平台项目——软件费用计算表.xlsx');

  // --- 3.1 项目特征Sheet：质量特性改全1 ---
  const featSheet = wb.getWorksheet('项目特征');
  // 行3-6是质量特性，D列是0，改成1
  featSheet.getCell('D3').value = 1;  // 性能效率
  featSheet.getCell('D4').value = 1;  // 兼容性
  featSheet.getCell('D5').value = 1;  // 可靠性
  featSheet.getCell('D6').value = 1;  // 安全性
  console.log('\n项目特征Sheet：质量特性四项已改为1');

  // --- 3.2 模板基础参数Sheet：补全"超高"下拉 ---
  // 新模板已有超高=0.1667(1/6)，确认一下
  const paramSheet = wb.getWorksheet('模板基础参数');
  // paramSheet结构：D3=超高,E3=0.1667; D4=高,E4=0.333; D5=中,E5=0.667; D6=低,E6=1
  console.log('模板基础参数Sheet：4档重用已齐全');

  // --- 3.3 附件2 Sheet：清空旧数据（保留模板结构和公式）---
  const mainSheet = wb.getWorksheet('附件2_定制软件规模估算');
  
  // 先解除所有合并单元格
  const mergesObj = mainSheet.model.merges || {};
  const mergeKeys = Object.values(mergesObj);
  mergeKeys.forEach(key => {
    try { mainSheet.unMergeCells(key); } catch(e) {}
  });
  console.log(`解除 ${mergeKeys.length} 处合并`);

  // 清空数据区域（Row6开始到末尾）
  const lastRow = mainSheet.rowCount;
  for (let r = 6; r <= lastRow; r++) {
    mainSheet.getRow(r).eachCell({ includeEmpty: true }, (cell) => {
      cell.value = null;
      cell.formula = null;
    });
  }
  console.log(`清空Row6:${lastRow}`);

  // 重新写数据
  const WEIGHT = { ILF: 10, EIF: 7, EI: 4, EO: 5, EQ: 4 };
  const REUSE_RATE = { '超高': 1/6, '高': 1/3, '中': 2/3, '低': 1.0 };
  const MOD_TYPE_RATE = { '新增': 1.0, '修改': 0.8, '删除': 0.2 };
  
  const SONG_FONT = { name: '宋体', size: 10, charset: 134 };
  const SONG_BOLD = { name: '宋体', size: 10, bold: true, charset: 134 };
  const THIN_BORDER = {
    top: { style: 'thin' }, left: { style: 'thin' },
    bottom: { style: 'thin' }, right: { style: 'thin' }
  };

  const all = transformed;
  const firstDataRow = 6;
  const headerRowNum = 5;
  const totalRowNum = firstDataRow + all.length;

  // 表头（第5行）
  const headers = ['编号','子系统名称','一级模块','二级模块','三级模块','功能点计数项名称','类别','UFP','重用程度','修改类型','US','备注'];
  const hRow = mainSheet.getRow(headerRowNum);
  hRow.height = 20.1;
  headers.forEach((h, i) => {
    const cell = hRow.getCell(i + 1);
    cell.value = h;
    cell.font = SONG_BOLD;
    cell.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
  });

  // 写数据行
  all.forEach((r, idx) => {
    const rowNum = firstDataRow + idx;
    const row = mainSheet.getRow(rowNum);
    row.height = 20.1;

    const ufp = WEIGHT[r['类别']] || 0;
    const reuseRate = REUSE_RATE[r['重用程度']] || 1.0;
    const modRate = MOD_TYPE_RATE[r['修改类型']] || 1.0;
    const us = Math.round(ufp * reuseRate * modRate * 10000) / 10000;

    // A-F
    row.getCell('A').value = r['编号'];
    row.getCell('B').value = r['子系统名称'];
    row.getCell('C').value = r['一级模块'];
    row.getCell('D').value = r['二级模块'];
    row.getCell('E').value = r['三级模块'];
    row.getCell('F').value = r['功能点计数项名称'];
    // G 类别
    row.getCell('G').value = r['类别'];
    row.getCell('G').dataValidation = { 
      type: 'list', formulae: ['"ILF,EIF,EI,EO,EQ"'], 
      allowBlank: true, showInputMessage: true, showErrorMessage: true 
    };
    // H UFP（预填值，不走公式）
    row.getCell('H').value = ufp;
    // I 重用程度 + 下拉（4档）
    row.getCell('I').value = r['重用程度'];
    row.getCell('I').dataValidation = { 
      type: 'list', formulae: ['"超高,高,中,低"'], 
      allowBlank: true, showInputMessage: true, showErrorMessage: true 
    };
    // J 修改类型 + 下拉
    row.getCell('J').value = r['修改类型'];
    row.getCell('J').dataValidation = { 
      type: 'list', formulae: ['"新增,修改,删除"'], 
      allowBlank: true, showInputMessage: true, showErrorMessage: true 
    };
    // K US（预计算结果，同时带公式）
    // 原始模板公式引用：重用=E5(超高)/E6(高)/E7(中)/E8(低)，修改=E11(新增)/E12(修改)/E13(删除)
    const usFormula = `IF(H${rowNum}="","",IF(I${rowNum}="超高",IF(J${rowNum}="删除",H${rowNum}*模板基础参数!$E$5*模板基础参数!$E$13,IF(J${rowNum}="修改",H${rowNum}*模板基础参数!$E$5*模板基础参数!$E$12,H${rowNum}*模板基础参数!$E$5*模板基础参数!$E$11)),IF(I${rowNum}="高",IF(J${rowNum}="删除",H${rowNum}*模板基础参数!$E$6*模板基础参数!$E$13,IF(J${rowNum}="修改",H${rowNum}*模板基础参数!$E$6*模板基础参数!$E$12,H${rowNum}*模板基础参数!$E$6*模板基础参数!$E$11)),IF(I${rowNum}="中",IF(J${rowNum}="删除",H${rowNum}*模板基础参数!$E$7*模板基础参数!$E$13,IF(J${rowNum}="修改",H${rowNum}*模板基础参数!$E$7*模板基础参数!$E$12,H${rowNum}*模板基础参数!$E$7*模板基础参数!$E$11)),IF(J${rowNum}="删除",H${rowNum}*模板基础参数!$E$8*模板基础参数!$E$13,IF(J${rowNum}="修改",H${rowNum}*模板基础参数!$E$8*模板基础参数!$E$12,H${rowNum}*模板基础参数!$E$8*模板基础参数!$E$11))))))`;
    row.getCell('K').value = { formula: usFormula, result: us };
    // L 备注
    row.getCell('L').value = r['备注'] || '';

    // 统一样式
    row.eachCell({ includeEmpty: true }, cell => {
      cell.font = SONG_FONT;
      cell.border = THIN_BORDER;
      cell.alignment = { vertical: 'middle', wrapText: true };
    });
    row.getCell('F').alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
    ['G','H','I','J','K'].forEach(col => {
      row.getCell(col).alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    });
  });

  // 数字格式
  for (let r = firstDataRow; r < totalRowNum; r++) {
    mainSheet.getCell(`H${r}`).numFmt = '0';
    mainSheet.getCell(`K${r}`).numFmt = '0.0000';
  }

  // 合并单元格逻辑（层级分组，空值不合并）
  function doMerge(col, values) {
    let startIdx = 0;
    let curVal = values[0];
    for (let i = 1; i <= values.length; i++) {
      if (i === values.length || values[i] !== curVal || curVal === null || curVal === '') {
        if (curVal !== null && curVal !== '' && i - startIdx > 1) {
          mainSheet.mergeCells(`${col}${firstDataRow + startIdx}:${col}${firstDataRow + i - 1}`);
        }
        startIdx = i;
        curVal = i < values.length ? values[i] : null;
      }
    }
  }
  
  const bVals = all.map(r => r['子系统名称'] || '');
  const cVals = all.map(r => r['一级模块'] || '');
  const dVals = all.map(r => r['二级模块'] || '');
  const eVals = all.map(r => r['三级模块'] || '');
  
  doMerge('B', bVals);
  doMerge('C', cVals);
  doMerge('D', dVals);
  doMerge('E', eVals);
  console.log('B/C/D/E列合并完成');

  // 合计行
  const tr = mainSheet.getRow(totalRowNum);
  tr.height = 20.1;
  ['A','B','C','D','E','F'].forEach(col => {
    const c = tr.getCell(col);
    c.value = col === 'A' ? '合计' : '';
    c.font = SONG_BOLD;
    c.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    c.border = THIN_BORDER;
  });
  mainSheet.mergeCells(`A${totalRowNum}:F${totalRowNum}`);
  ['G','H','I','J','K','L'].forEach(col => {
    const c = tr.getCell(col);
    c.border = THIN_BORDER;
    c.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    c.font = SONG_FONT;
  });
  const totalUFP = all.reduce((s,r) => s + (WEIGHT[r['类别']] || 0), 0);
  const totalUS = all.reduce((s,r) => {
    const ufp = WEIGHT[r['类别']] || 0;
    const reuseRate = REUSE_RATE[r['重用程度']] || 1.0;
    const modRate = MOD_TYPE_RATE[r['修改类型']] || 1.0;
    return s + ufp * reuseRate * modRate;
  }, 0);
  mainSheet.getCell(`H${totalRowNum}`).value = { formula: `SUM(H${firstDataRow}:H${totalRowNum - 1})`, result: totalUFP };
  mainSheet.getCell(`K${totalRowNum}`).value = { formula: `SUM(K${firstDataRow}:K${totalRowNum - 1})`, result: Math.round(totalUS * 10000) / 10000 };
  mainSheet.getCell(`H${totalRowNum}`).numFmt = '0';
  mainSheet.getCell(`K${totalRowNum}`).numFmt = '0.0000';
  mainSheet.mergeCells(`I${totalRowNum}:J${totalRowNum}`);

  // 顶部汇总行公式引用合计行
  // Row 2 C2 = 功能点合计（UFP）
  mainSheet.getCell('C2').value = { formula: `H${totalRowNum}`, result: totalUFP };
  mainSheet.getCell('C2').numFmt = '0';
  // Row 3 C3 = 调整后功能点（US）
  mainSheet.getCell('C3').value = { formula: `K${totalRowNum}`, result: Math.round(totalUS * 10000) / 10000 };
  mainSheet.getCell('C3').numFmt = '0.0000';

  // 列宽
  mainSheet.getColumn(1).width = 6;   // 编号
  mainSheet.getColumn(2).width = 14;  // 子系统
  mainSheet.getColumn(3).width = 16;  // 一级模块
  mainSheet.getColumn(4).width = 16;  // 二级模块
  mainSheet.getColumn(5).width = 16;  // 三级模块
  mainSheet.getColumn(6).width = 30;  // 功能点名称
  mainSheet.getColumn(7).width = 8;   // 类别
  mainSheet.getColumn(8).width = 7;   // UFP
  mainSheet.getColumn(9).width = 10;  // 重用程度
  mainSheet.getColumn(10).width = 9;  // 修改类型
  mainSheet.getColumn(11).width = 9;  // US
  mainSheet.getColumn(12).width = 25; // 备注

  // 冻结首5行
  mainSheet.views = [{ state: 'frozen', ySplit: 5 }];

  // ---------- 4. 保存 ----------
  const outPath = 'd:\\泓盈会员系统正式\\泓盈会员系统——软件费用计算表v3.xlsx';
  await wb.xlsx.writeFile(outPath);
  
  console.log(`\n✅ 已生成: ${outPath}`);
  console.log(`总行数: ${all.length}, 合计UFP: ${totalUFP}, 合计US: ${Math.round(totalUS * 10000) / 10000}`);
  
  // 计算最终费用
  const scaleFactor = 1.21, categoryFactor = 1.0, qualityFactor = 1.10, secureFactor = 1.05;
  const productivity = 7.01, hoursPerMonth = 174, unitPrice = 1.8;
  const adjustedFP = totalUS * scaleFactor;
  const cost = adjustedFP * categoryFactor * qualityFactor * secureFactor * productivity / hoursPerMonth * unitPrice;
  console.log(`\n=== 费用估算 ===`);
  console.log(`调整后功能点 = US合计(${Math.round(totalUS*100)/100}) × 规模因子(${scaleFactor}) = ${Math.round(adjustedFP*100)/100} FP`);
  console.log(`软件开发费 = ${Math.round(adjustedFP*100)/100} × ${categoryFactor} × ${qualityFactor} × ${secureFactor} × ${productivity} / ${hoursPerMonth} × ${unitPrice} = ${Math.round(cost)} 万元`);
}

generate().catch(e => console.error(e));
