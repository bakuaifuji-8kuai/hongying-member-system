const fs = require('fs');
const f = process.argv[2];
const start = Number(process.argv[3]) || 0;
const end = Number(process.argv[4]) || 100;
const lines = fs.readFileSync(f, 'utf8').split('\n').slice(start, end);
console.log(lines.join('\n'));
