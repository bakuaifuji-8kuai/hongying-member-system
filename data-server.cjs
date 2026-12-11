const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const OUTPUT_DIR = path.join(__dirname, 'help-output');
const DATA_FILE = path.join(OUTPUT_DIR, 'browser-all-extracted.json');

if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

let receivedData = {};

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/save') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        if (data.id) {
          receivedData[data.id] = data;
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, count: Object.keys(receivedData).length }));
        console.log(`Received doc, total: ${Object.keys(receivedData).length}`);
      } catch (e) {
        res.writeHead(400);
        res.end('Bad Request');
      }
    });
  } else if (req.method === 'POST' && req.url === '/save-batch') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        if (typeof data === 'object' && !data.id) {
          Object.assign(receivedData, data);
        } else {
          receivedData[data.id] = data;
        }
        const count = Object.keys(receivedData).length;
        fs.writeFileSync(DATA_FILE, JSON.stringify(receivedData, null, 2), 'utf-8');
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, count, savedTo: DATA_FILE }));
        console.log(`Batch saved: ${count} docs to ${DATA_FILE}`);
      } catch (e) {
        res.writeHead(400);
        res.end('Bad Request');
      }
    });
  } else if (req.method === 'GET' && req.url === '/count') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ count: Object.keys(receivedData).length }));
  } else if (req.method === 'GET' && req.url === '/export') {
    fs.writeFileSync(DATA_FILE, JSON.stringify(receivedData, null, 2), 'utf-8');
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, count: Object.keys(receivedData).length, file: DATA_FILE }));
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Data server running on http://localhost:${PORT}`);
  console.log(`POST /save - Save single doc`);
  console.log(`POST /save-batch - Save batch docs`);
  console.log(`GET /count - Get current count`);
  console.log(`GET /export - Export data to file`);
});
