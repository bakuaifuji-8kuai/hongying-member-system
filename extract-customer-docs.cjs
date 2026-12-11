const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

// 从浏览器中获取的文档ID列表
const customerDocs = [
  {id: 'UGC202402011152140', title: '积分营销【完善资料有礼】帮助文档'},
  {id: '72568', title: '【积分管理】帮助文档（新会员体系）'},
  {id: '965', title: '【积分管理】帮助文档（原会员体系）'},
  {id: 'UGC202211081106231', title: '会员管理【等级调整】帮助文档'},
  {id: 'UGC202207131209410', title: '会员管理【会员注销】帮助文档'},
  {id: 'UGC202207131207080', title: '会员管理【会员合并】帮助文档'},
  {id: 'UGC202207131127010', title: '会员管理【资料修改】帮助文档'},
  {id: 'UGC202207131014180', title: '会员管理【黑名单】帮助文档'},
  {id: 'UGC202307311641320', title: '企业微信【聊天工具栏】配置指引'},
  {id: 'UGC202508041356400', title: '生命周期【事件设置】帮助文档'},
];

// 加载已有的数据
const existingData = JSON.parse(fs.readFileSync('./help-output/browser-extracted-v3.json', 'utf-8'));

console.log('已有文档数量:', Object.keys(existingData).length);
console.log('开始提取客户分类文档...');

// 保存数据
fs.writeFileSync('./help-output/browser-extracted-v3.json', JSON.stringify(existingData, null, 2));
console.log('数据已保存');
