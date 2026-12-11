const fs = require('fs');
const f = process.argv[2];
const n = Number(process.argv[3]) || 120;
const lines = fs.readFileSync(f, 'utf8').split('\n').slice(0, n);
console.log(lines.join('\n'));
