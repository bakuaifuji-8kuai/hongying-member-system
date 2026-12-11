const fs = require('fs');
const file = process.argv[2];
const oldFile = process.argv[3];
const newFile = process.argv[4];
let oldStr = fs.readFileSync(oldFile, 'utf8').replace(/\r\n/g, '\n').replace(/\n+$/, '');
let newStr = fs.readFileSync(newFile, 'utf8').replace(/\r\n/g, '\n').replace(/\n+$/, '');
let content = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const count = content.split(oldStr).length - 1;
if (count === 0) { console.error('ERROR: old string not found in ' + file); process.exit(1); }
if (count > 1) { console.error('ERROR: old string found ' + count + ' times in ' + file); process.exit(1); }
content = content.replace(oldStr, newStr);
fs.writeFileSync(file, content);
console.log('OK: replaced 1 occurrence in ' + file);
