const fs = require('fs');
const path = require('path');
function walk(d, out){ const items = fs.readdirSync(d); items.forEach(it => { const p = path.join(d, it); const st = fs.statSync(p); if (st.isDirectory()) walk(p, out); else out.push(p.replace(/\\/g,'/') + ' (' + st.size + ')'); }); }
const out = [];
['src/views/mall','src/views/store','src/views/goods'].forEach(d => { const full = path.join('d:/天虹会员系统', d); if (fs.existsSync(full)) walk(full, out); });
out.forEach(f => console.log(f));
