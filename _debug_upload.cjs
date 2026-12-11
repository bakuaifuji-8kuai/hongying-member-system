const path = require('path');
const fs = require('fs');
const https = require('https');
const crypto = require('crypto');
require('dotenv').config({ path: path.join(__dirname, '.env.cos') });

const SECRET_ID = process.env.COS_SECRET_ID;
const SECRET_KEY = process.env.COS_SECRET_KEY;
const BUCKET = process.env.COS_BUCKET;
const REGION = process.env.COS_REGION;
const HOST = `${BUCKET}.cos.${REGION}.myqcloud.com`;

function hmac(k, m) { return crypto.createHmac('sha256', k).update(m).digest(); }
function sha256(m)   { return crypto.createHash('sha256').update(m).digest('hex'); }

function walk(dir, prefix) {
  const out = [];
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) out.push(...walk(full, prefix));
    else {
      const rel = path.relative(dir, full).replace(/\\/g, '/');
      out.push({ local: full, key: (prefix + rel).replace(/^\/+/, '') });
    }
  }
  return out;
}

function putObject(key, body, contentType) {
  return new Promise((resolve, reject) => {
    const now = new Date();
    const ts = Math.floor(now.getTime() / 1000);
    const ds = now.toISOString().slice(0, 10);
    const hd = now.toISOString().replace(/\.\d{3}Z$/, 'Z');
    const bodyHash = sha256(body);
    const headers = { 'content-type': contentType, 'host': HOST, 'x-content-sha256': bodyHash };
    const ck = Object.keys(headers).sort();
    const ch = ck.map(k => k + ':' + headers[k]).join('\n') + '\n';
    const sh = ck.join(';');
    const cr = ['PUT', '/' + key, '', ch, sh, bodyHash].join('\n');
    const cs = ds + '/' + REGION + '/cos/tc3_request';
    const sts = ['TC3-HMAC-SHA256', ts, cs, sha256(cr)].join('\n');
    const sk = hmac(hmac(hmac(hmac(Buffer.from('TC3' + SECRET_KEY), ds), REGION), 'cos'), 'tc3_request');
    const sig = hmac(sk, sts).toString('hex');
    const auth = 'TC3-HMAC-SHA256 Credential=' + SECRET_ID + '/' + cs + ', SignedHeaders=' + sh + ', Signature=' + sig;

    const req = https.request({
      hostname: HOST,
      path: '/' + key,   // 注意：不用 encodeURI！
      method: 'PUT',
      headers: {
        'Authorization': auth,
        'Host': HOST,
        'Content-Type': contentType,
        'Content-Length': Buffer.isBuffer(body) ? body.length : Buffer.byteLength(body),
        'X-Content-Sha256': bodyHash,
        'X-Cos-Request-Date': hd,
      },
    }, (res) => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) resolve();
        else reject(new Error(`HTTP ${res.statusCode}: ${d.slice(0, 200)} for key=${key}`));
      });
    });
    req.on('error', reject);
    req.end(Buffer.isBuffer(body) ? body : Buffer.from(body));
  });
}

async function main() {
  // 只测试 Admin 的前 10 个文件
  const files = walk(path.join(__dirname, 'dist'), '').slice(0, 10);
  console.log('测试前 10 个文件:');
  for (const f of files) {
    const body = fs.readFileSync(f.local);
    try {
      await putObject(f.key, body, 'application/octet-stream');
      // 立即验证
      const r = await new Promise(res => {
        https.get('https://' + HOST + '/' + f.key, res => res.resume() && res.on('close', () => res.statusCode && res.statusCode)).on('error', () => 0).end && null;
        const req = https.get('https://' + HOST + '/' + f.key, res => { res.on('data', () => {}); res.on('end', () => res.statusCode); });
        req.on('close', () => res.statusCode);
      });
      console.log('  ✅', f.key, '→ PUT 200, GET', r);
    } catch (e) {
      console.log('  ❌', f.key, '→', e.message.slice(0, 80));
    }
  }
}
main();
