/**
 * COS 一键部署脚本（v2 — 用 fetch API 修复 https.request 循环上传丢失 bug）
 * 读取 .env.cos，把三端 dist 上传到腾讯云 COS 桶
 */
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
require('dotenv').config({ path: path.join(__dirname, '..', '.env.cos') });

const SECRET_ID = process.env.COS_SECRET_ID;
const SECRET_KEY = process.env.COS_SECRET_KEY;
const BUCKET = process.env.COS_BUCKET;
const REGION = process.env.COS_REGION;
const HOST = `${BUCKET}.cos.${REGION}.myqcloud.com`;

const UPLOADS = [
  { local: path.join(__dirname, '..', 'dist'),                        prefix: '',          label: 'Admin 后台' },
  { local: path.join(__dirname, '..', 'merchant-miniapp', 'dist'),   prefix: 'merchant/', label: '商户小程序端' },
  { local: path.join(__dirname, '..', 'member-miniapp', 'dist'),     prefix: 'member/',   label: '会员小程序端' },
];

const MIME = {
  '.html':'text/html; charset=utf-8',
  '.js':'application/javascript; charset=utf-8',
  '.mjs':'application/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8',
  '.json':'application/json; charset=utf-8',
  '.svg':'image/svg+xml',
  '.png':'image/png',
  '.jpg':'image/jpeg',
  '.jpeg':'image/jpeg',
  '.gif':'image/gif',
  '.webp':'image/webp',
  '.ico':'image/x-icon',
  '.woff':'font/woff',
  '.woff2':'font/woff2',
  '.ttf':'font/ttf',
};
function guessMime(f) { return MIME[path.extname(f).toLowerCase()] || 'application/octet-stream'; }

// TC3-HMAC-SHA256 辅助
const sign  = (k, m) => crypto.createHmac('sha256', k).update(m).digest();
const sha   = d      => crypto.createHash('sha256').update(d).digest('hex');

/**
 * 用 fetch API 上传到 COS（修复了 https.request 循环上传时 body 丢失的问题）
 * @param {string} key - COS 对象 key
 * @param {Buffer} body - 文件内容
 * @param {string} contentType - MIME 类型
 * @param {object} [extraHeaders] - 额外 COS 对象元数据 header（如 Cache-Control）
 */
async function cosPut(key, body, contentType, extraHeaders) {
  const now = new Date();
  const ts  = Math.floor(now.getTime() / 1000);
  const ds  = now.toISOString().slice(0, 10);
  const hd  = now.toISOString().replace(/\.\d{3}Z$/, 'Z');

  const bodyHash = sha(body);

  // 参与签名的 headers（extraHeaders 也必须加入签名）
  const hdrs = { 'content-type': contentType, 'host': HOST, 'x-content-sha256': bodyHash };
  if (extraHeaders) {
    for (const [k, v] of Object.entries(extraHeaders)) {
      hdrs[k.toLowerCase()] = v;
    }
  }
  const ck = Object.keys(hdrs).sort();
  const ch = ck.map(k => k + ':' + hdrs[k]).join('\n') + '\n';
  const sh = ck.join(';');

  const cr = ['PUT', '/' + key, '', ch, sh, bodyHash].join('\n');
  const cs = ds + '/' + REGION + '/cos/tc3_request';
  const sts = ['TC3-HMAC-SHA256', ts, cs, sha(cr)].join('\n');

  const skDate    = sign(Buffer.from('TC3' + SECRET_KEY), ds);
  const skRegion  = sign(skDate, REGION);
  const skService = sign(skRegion, 'cos');
  const skSigning = sign(skService, 'tc3_request');
  const signature = sign(skSigning, sts).toString('hex');

  const authorization =
    'TC3-HMAC-SHA256 Credential=' + SECRET_ID + '/' + cs +
    ', SignedHeaders=' + sh +
    ', Signature=' + signature;

  const fetchHeaders = {
    'Authorization':      authorization,
    'Host':               HOST,
    'Content-Type':       contentType,
    'Content-Length':     body.length,
    'X-Content-Sha256':   bodyHash,
    'X-Cos-Request-Date': hd,
  };
  if (extraHeaders) Object.assign(fetchHeaders, extraHeaders);

  const resp = await fetch('https://' + HOST + '/' + key, {
    method: 'PUT',
    headers: fetchHeaders,
    body: body,
  });

  if (!resp.ok) {
    const txt = await resp.text().catch(() => '');
    throw new Error('HTTP ' + resp.status + ': ' + txt.slice(0, 200));
  }
}

// 文件遍历 — 修复：path.relative 始终相对于顶层根目录，避免递归时丢目录前缀
function walk(rootDir, prefix) {
  const out = [];
  const bs_re = /\\/g;
  function _walk(dir) {
    for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, item.name);
      if (item.isDirectory()) _walk(full);
      else {
        const rel = path.relative(rootDir, full).replace(bs_re, '/');
        out.push({ local: full, key: (prefix + rel).replace(/^\/+/, '') });
      }
    }
  }
  _walk(rootDir);
  return out;
}

async function deploy() {
  console.log('🚀 COS 一键部署 (fetch 版)\n');
  console.log('  Bucket:', BUCKET, '| Region:', REGION);
  console.log('  Admin    → https://' + HOST + '/');
  console.log('  Merchant → https://' + HOST + '/merchant/');
  console.log('  Member   → https://' + HOST + '/member/\n');

  let ok = 0, fail = 0;

  for (const cfg of UPLOADS) {
    if (!fs.existsSync(cfg.local)) {
      console.warn('⚠️  ' + cfg.label + ' 目录不存在，跳过');
      continue;
    }
    const files = walk(cfg.local, cfg.prefix);
    console.log('📦 ' + cfg.label + ': ' + files.length + ' 个文件');

    for (const f of files) {
      const body = fs.readFileSync(f.local);
      const ct   = guessMime(f.local);
      // 只有 index.html 设置 no-cache（用户规则）
      const isIdx = f.key === 'index.html' || f.key.endsWith('/index.html');
      const extra = isIdx
        ? { 'Cache-Control': 'no-cache', 'Content-Disposition': 'inline' }
        : undefined;
      try {
        await cosPut(f.key, body, ct, extra);
        ok++;
        if (ok % 100 === 0) process.stdout.write('    ... ' + ok + '\r');
      } catch (e) {
        fail++;
        console.error('\n    ❌ ' + f.key + ': ' + e.message.slice(0, 150));
      }
    }
    console.log('    ✅ done (' + ok + ' ok, ' + fail + ' fail)\n');
  }

  console.log('🎉 完成！成功 ' + ok + '，失败 ' + fail);
  if (fail > 0) process.exit(1);
}

deploy().catch(e => { console.error('💥', e); process.exit(1); });
