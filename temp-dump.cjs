const fs = require('fs');
const f = process.argv[2];
const c = fs.readFileSync(f, 'utf8');
process.stdout.write(c);
