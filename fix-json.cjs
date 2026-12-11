const fs = require('fs');
const files = ['UGC202411011743151.json', 'UGC202501251611026.json'];

files.forEach(f => {
  const path = 'help-output/docs/' + f;
  let data = fs.readFileSync(path, 'utf8');
  // 替换未转义的双引号
  data = data.replace(/"活动数据"/g, '活动数据');
  data = data.replace(/"活动积分"/g, '活动积分');
  data = data.replace(/"平台系统积分"/g, '平台系统积分');
  data = data.replace(/"线上积分"/g, '线上积分');
  data = data.replace(/"已结束"/g, '已结束');
  fs.writeFileSync(path, data);
  console.log('Fixed:', f);
});

// 验证
files.forEach(f => {
  try {
    JSON.parse(fs.readFileSync('help-output/docs/' + f, 'utf8'));
    console.log('OK:', f);
  } catch(e) {
    console.log('ERR:', f, e.message);
  }
});
