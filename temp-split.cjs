const fs = require('fs');
const c = fs.readFileSync('./temp-all-docs.txt', 'utf8');
const part = process.argv[2] || '1';
const size = 8000;
const start = (Number(part)-1) * size;
console.log(c.substring(start, start + size));
