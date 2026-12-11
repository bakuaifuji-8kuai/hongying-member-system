const fs = require('fs');
const path = require('path');
const base = './src';
function walk(d, depth){ if(!fs.existsSync(d)) { console.log('MISSING: ' + d); return; } const items = fs.readdirSync(d); items.forEach(it => { const p = path.join(d, it); const st = fs.statSync(p); if (st.isDirectory()) { console.log('  '.repeat(depth) + '[D] ' + it); if(depth<3) walk(p, depth+1); } else { console.log('  '.repeat(depth) + it + ' (' + st.size + ')'); } }); }
walk(base, 0);
