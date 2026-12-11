const http = require('http');
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'help-output', 'browser-extracted-v3.json');
const PORT = 9876;

// 加载已有数据
let allData = {};
if (fs.existsSync(DATA_FILE)) {
  try { allData = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8')); } catch(e) {}
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === 'POST' && req.url === '/save') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const doc = JSON.parse(body);
        if (doc.id && doc.text && doc.text.length > 50) {
          allData[doc.id] = doc;
          fs.writeFileSync(DATA_FILE, JSON.stringify(allData, null, 2));
          console.log(`[保存] ${doc.title || doc.id} (${doc.text.length}字符, ${(doc.images||[]).length}图) 总计:${Object.keys(allData).length}篇`);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: true, total: Object.keys(allData).length }));
        } else {
          res.writeHead(400);
          res.end(JSON.stringify({ error: '内容太短' }));
        }
      } catch(e) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: e.message }));
      }
    });
    return;
  }

  if (req.method === 'GET' && req.url === '/count') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ count: Object.keys(allData).length }));
    return;
  }

  // Serve paste page
  if (req.method === 'GET' && (req.url === '/' || req.url === '/paste' || req.url.startsWith('/?') || req.url.startsWith('/paste?'))) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Paste</title></head>
<body>
<h2>Paste Content</h2>
<p>ID: <input id="did" size="40" placeholder="doc id"> Cat: <input id="cat" size="5" placeholder="category"></p>
<textarea id="ta" style="width:100%;height:400px" placeholder="CTRL+V here"></textarea><br>
<button onclick="doSave()">Save</button> <span id="st"></span>
<div id="dbg" style="color:gray;font-size:12px"></div>
<script>
var ta=document.getElementById('ta'), did=document.getElementById('did'), cat=document.getElementById('cat'), st=document.getElementById('st'), dbg=document.getElementById('dbg');
ta.addEventListener('input', function(){ dbg.textContent='Text length: '+ta.value.length+', ID: '+did.value; });
did.addEventListener('input', function(){ dbg.textContent='Text length: '+ta.value.length+', ID: '+did.value; });
function doSave(){
  var text=ta.value.trim();
  dbg.textContent='Saving... text length: '+text.length;
  if(!text||text.length<50){ st.textContent='ERR: text too short ('+text.length+')'; return; }
  if(!did.value){ st.textContent='ERR: need ID'; return; }
  fetch('/save',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:did.value.trim(),category:cat.value.trim()||'25',title:'',text:text,images:[],url:''})})
  .then(function(r){ return r.json(); })
  .then(function(j){ st.textContent='OK total:'+j.total; ta.value=''; did.value=''; dbg.textContent='Saved!'; })
  .catch(function(e){ st.textContent='ERR:'+e.message; dbg.textContent='Fetch error'; });
}
// Auto-fill ID from URL
var m=location.search.match(/[?&]id=([^&]+)/);
if(m){ did.value=m[1]; dbg.textContent='Auto-filled ID: '+m[1]; }
m=location.search.match(/[?&]cat=([^&]+)/);
if(m){ cat.value=m[1]; }
</script></body></html>`);
    return;
  }

  res.writeHead(404);
  res.end('Not found');
});

server.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
  console.log(`已有 ${Object.keys(allData).length} 篇文档`);
  console.log('等待浏览器发送数据...');
});