const XLSX = require('xlsx');
const wb = XLSX.readFile('d:\\泓盈会员系统正式\\1112泓盈商管商业管理平台项目——软件费用计算表.xlsx');

console.log('=== 新模板 Sheet列表 ===');
wb.SheetNames.forEach((n, i) => console.log(`  ${i+1}. ${n}`));

wb.SheetNames.forEach(name => {
  console.log(`\n========== Sheet: ${name} ==========`);
  const sheet = wb.Sheets[name];
  const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });
  console.log(`总行数: ${rows.length}`);
  
  // 打印所有行
  rows.forEach((r, i) => {
    const trimmed = r.map(c => (typeof c === 'string' ? c.trim() : c === '' ? null : c));
    console.log(`  [R${String(i+1).padStart(3)}]`, JSON.stringify(trimmed));
  });
  
  // 合并单元格
  const merges = sheet['!merges'];
  if (merges) {
    console.log(`\n  合并单元格数量: ${merges.length}`);
    merges.forEach((m, i) => {
      console.log(`    M${i+1}: A${m.s.r+1}:${XLSX.utils.encode_col(m.s.c)}${m.e.r+1}:${XLSX.utils.encode_col(m.e.c)}${m.e.r+1}`);
    });
  }
  
  // 列宽
  const cols = sheet['!cols'];
  if (cols) {
    console.log(`  列宽: ${cols.length}列`);
  }
});
