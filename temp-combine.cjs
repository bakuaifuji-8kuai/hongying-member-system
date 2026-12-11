const fs = require('fs');
const dir = './temp-docs-extracted';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.txt'));
let out = '';
files.sort().forEach(f => {
  out += '\n\n========== FILE: ' + f + ' ==========\n';
  out += fs.readFileSync(dir + '/' + f, 'utf8');
});
fs.writeFileSync('./temp-all-docs.txt', out);
console.log('Combined ' + files.length + ' docs into temp-all-docs.txt, total length: ' + out.length);
