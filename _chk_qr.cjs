const fs = require('fs');
const s = fs.readFileSync('mock-server/server.js', 'utf8');
['/v1/qrcode/activities', '/v1/qrcode/coupons', '/v1/qrcode/stats', '/v1/qrcode/generate', '/v1/qrcode/refresh', '/v1/qrcode/invalidate'].forEach(p => {
  console.log((s.includes(p) ? '✅ 有 ' : '❌ 缺 ') + p);
});
console.log('\n--- 数据源定义片段 ---');
// 找 /v1/qrcode/activities 接口定义
const ia = s.indexOf('/v1/qrcode/activities');
if (ia >= 0) console.log('activities定义:\n' + s.slice(ia - 40, ia + 400));
else console.log('activities 接口不存在');
console.log('\n--- coupons ---');
const ic = s.indexOf('/v1/qrcode/coupons');
if (ic >= 0) console.log('coupons定义:\n' + s.slice(ic - 40, ic + 400));
else console.log('coupons 接口不存在');