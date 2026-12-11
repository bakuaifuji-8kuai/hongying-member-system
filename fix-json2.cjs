const fs = require('fs');
let data = fs.readFileSync('help-output/docs/UGC202501251611026.json', 'utf8');
// 找到问题位置并修复
data = data.replace(/"您没有权限操作该数据"/g, '您没有权限操作该数据');
data = data.replace(/"活动积分"/g, '活动积分');
data = data.replace(/"平台系统积分"/g, '平台系统积分');
data = data.replace(/"线上积分"/g, '线上积分');
data = data.replace(/"已结束"/g, '已结束');
fs.writeFileSync('help-output/docs/UGC202501251611026.json', data);
try {
  JSON.parse(fs.readFileSync('help-output/docs/UGC202501251611026.json', 'utf8'));
  console.log('OK: UGC202501251611026.json');
} catch(e) {
  console.log('ERR:', e.message);
}
