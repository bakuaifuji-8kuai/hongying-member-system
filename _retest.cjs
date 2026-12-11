// 测试：用和 deploy 脚本完全一样的代码重新上传几个 assets
const path = require('path');
const fs = require('fs');
const https = require('https');
const crypto = require('crypto');
require('dotenv').config({ path: '.env.cos' });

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
      path: '/' + key,
      method: 'PUT',
      headers: {
        'Authorization': auth,
        'Host': HOST,
        'Content-Type': contentType,
        'Content-Length': body.length,
        'X-Content-Sha256': bodyHash,
        'X-Cos-Request-Date': hd,
      },
    }, (res) => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) resolve();
        else reject(new Error(`HTTP ${res.statusCode}: ${d.slice(0, 200)}`));
      });
    });
    req.on('error', reject);
    req.end(body);
  });
}

(async () => {
  const files = walk('dist', '').filter(f => f.key.startsWith('assets/')).slice(0, 5);
  console.log('重新上传 5 个 assets:');
  for (const f of files) {
    const body = fs.readFileSync(f.local);
    try {
      await putObject(f.key, body, 'application/octet-stream');
      // GET 验证
      const st = await new Promise(resolve => {
        https.get('https://' + HOST + '/' + f.key, res => {
          res.resume();
          res.on('close', () => resolve(res.statusCode));
        }).on('error', () => resolve(0));
      });
      console.log(' ✅', f.key.padEnd(45), 'GET', st);
    } catch (e) {
      console.log(' ❌', f.key.padEnd(45), e.message.slice(0, 80));
    }
  }
})();
