// 批量提取订单和客户分类文档的脚本
const https = require('https');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, 'help-output');

// 订单分类文档ID列表
const orderDocIds = [
  'UGC202602281329543', // 【超市订单设置】帮助文档
  'UGC202602281042200', // 订单【拣货订单】帮助文档
  'UGC202602271542484', // 订单【超市售后订单】帮助文档
  'UGC202602271521133', // 订单【超市销售订单】帮助文档
  'UGC202401231628348', // 订单【发票管理】帮助文档
  'UGC202211161118206', // 订单【电子小票设置】帮助文档
  'UGC202209191955391', // 订单【外部售后订单】帮助文档
  'UGC202209191951282', // 订单【外部销售订单】帮助文档
  'UGC202208191622175', // 【优惠券包售后订单】帮助文档
  'UGC202208191607204', // 【优惠券包销售订单】帮助文档
  'UGC202111221519054', // 第2页
  'UGC202111221514216', // 第2页
  'UGC202111221505224'  // 第2页
];

// 客户分类文档ID列表
const customerDocIds = [
  // 需要从网页获取
];

// 分类映射
const CATEGORY_MAP = {
  '23': '商城',
  '24': '门店',
  '25': '客户',
  '26': '商品',
  '27': '订单',
  '28': '设置',
  '56': '运营',
  '57': '数据',
  '111': '钱包',
  '118': '营运'
};

console.log('=== 准备提取订单和客户分类文档 ===\n');
console.log('订单分类文档IDs:');
orderDocIds.forEach((id, i) => console.log(`  ${i+1}. ${id}`));
console.log(`\n订单分类文档总数: ${orderDocIds.length}`);

// 保存ID列表供浏览器脚本使用
const idsData = {
  order: orderDocIds,
  customer: customerDocIds,
  categories: CATEGORY_MAP
};

fs.writeFileSync(
  path.join(OUTPUT_DIR, 'doc-ids-to-extract.json'),
  JSON.stringify(idsData, null, 2)
);

console.log('\nID列表已保存到: doc-ids-to-extract.json');
console.log('请使用浏览器逐个访问这些ID并提取内容。');