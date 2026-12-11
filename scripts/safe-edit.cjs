#!/usr/bin/env node
/**
 * safe-edit.cjs —— 文件修改前自动备份
 * 
 * 用法：
 *   node scripts/safe-edit.cjs src/config/menu.ts     # 备份单个文件
 *   node scripts/safe-edit.cjs src/config/             # 备份整个目录
 * 
 * 恢复：
 *   1. 看备份列表：node scripts/safe-edit.cjs --list src/config/menu.ts
 *   2. 恢复指定版本：node scripts/safe-edit.cjs --restore src/config/menu.ts 2026-09-01_14-30-00
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const BACKUP_DIR = path.join(ROOT, '.backup');

function timestamp() {
  const d = new Date();
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}_${pad(d.getHours())}-${pad(d.getMinutes())}-${pad(d.getSeconds())}`;
}

function backupFile(filePath) {
  const abs = path.isAbsolute(filePath) ? filePath : path.join(ROOT, filePath);
  if (!fs.existsSync(abs)) {
    console.log(`⚠️  文件不存在，跳过备份: ${filePath}`);
    return null;
  }
  
  // 保持目录结构
  const rel = path.relative(ROOT, abs);
  const destDir = path.join(BACKUP_DIR, path.dirname(rel));
  fs.mkdirSync(destDir, { recursive: true });
  
  const baseName = path.basename(abs);
  const dest = path.join(destDir, `${baseName}.${timestamp()}.bak`);
  fs.copyFileSync(abs, dest);
  
  console.log(`✅ 已备份: ${rel} → ${path.relative(ROOT, dest)}`);
  return dest;
}

function backupDir(dirPath) {
  const abs = path.isAbsolute(dirPath) ? dirPath : path.join(ROOT, dirPath);
  if (!fs.existsSync(abs)) {
    console.log(`⚠️  目录不存在: ${dirPath}`);
    return;
  }
  
  const entries = fs.readdirSync(abs, { withFileTypes: true });
  let count = 0;
  for (const e of entries) {
    const full = path.join(abs, e.name);
    if (e.isDirectory()) {
      count += backupDir(full);
    } else if (e.isFile()) {
      backupFile(full);
      count++;
    }
  }
  return count;
}

function listBackups(filePath) {
  const abs = path.isAbsolute(filePath) ? filePath : path.join(ROOT, filePath);
  const rel = path.relative(ROOT, abs);
  const dir = path.join(BACKUP_DIR, path.dirname(rel));
  const base = path.basename(rel);
  
  if (!fs.existsSync(dir)) {
    console.log(`没有找到 ${rel} 的备份`);
    return;
  }
  
  const backups = fs.readdirSync(dir)
    .filter(f => f.startsWith(base) && f.endsWith('.bak'))
    .sort()
    .reverse();
  
  if (backups.length === 0) {
    console.log(`没有找到 ${rel} 的备份`);
    return;
  }
  
  console.log(`📦 ${rel} 的备份（共 ${backups.length} 份）:`);
  backups.forEach((b, i) => {
    const stat = fs.statSync(path.join(dir, b));
    console.log(`  ${i+1}. ${b}  (${(stat.size/1024).toFixed(1)}KB)`);
  });
}

function restore(filePath, bakTimestamp) {
  const abs = path.isAbsolute(filePath) ? filePath : path.join(ROOT, filePath);
  const rel = path.relative(ROOT, abs);
  const dir = path.join(BACKUP_DIR, path.dirname(rel));
  const base = path.basename(rel);
  const bakFile = path.join(dir, `${base}.${bakTimestamp}.bak`);
  
  if (!fs.existsSync(bakFile)) {
    console.log(`❌ 备份文件不存在: ${bakFile}`);
    process.exit(1);
  }
  
  fs.copyFileSync(bakFile, abs);
  console.log(`✅ 已恢复: ${rel} ← ${bakTimestamp}.bak`);
}

// main
const args = process.argv.slice(2);
if (args.length === 0) {
  console.log(`
safe-edit.cjs —— 修改前自动备份工具

用法:
  node scripts/safe-edit.cjs <文件或目录>        修改前自动备份
  node scripts/safe-edit.cjs --list <文件>       查看该文件的所有备份
  node scripts/safe-edit.cjs --restore <文件> <时间戳>   恢复到指定版本

时间戳格式: YYYY-MM-DD_HH-MM-SS (备份文件名中的中间部分)

示例:
  node scripts/safe-edit.cjs src/config/menu.ts
  node scripts/safe-edit.cjs --list src/config/menu.ts
  node scripts/safe-edit.cjs --restore src/config/menu.ts 2026-09-01_14-30-00
`);
  process.exit(0);
}

if (args[0] === '--list') {
  listBackups(args[1]);
} else if (args[0] === '--restore') {
  restore(args[1], args[2]);
} else {
  const target = path.resolve(ROOT, args[0]);
  if (fs.statSync(target).isDirectory()) {
    console.log(`📁 备份目录: ${args[0]}`);
    backupDir(target);
  } else {
    backupFile(args[0]);
  }
}
