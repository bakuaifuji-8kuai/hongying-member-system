const fs = require('fs');
let errors = 0, ok = 0;
function edit(file, old, next) {
  let c = fs.readFileSync(file, 'utf8');
  const n = c.split(old).length - 1;
  if (n === 0) { console.error('NOT FOUND in ' + file + ': ' + old.substring(0,80).replace(/\n/g,'|')); errors++; return; }
  if (n > 1) { console.error('MULTIPLE('+n+') in ' + file + ': ' + old.substring(0,80).replace(/\n/g,'|')); errors++; return; }
  fs.writeFileSync(file, c.replace(old, next));
  console.log('OK: ' + file); ok++;
}
