const fs = require('fs');
const data = require('./help-output/browser-extracted-v3.json');
const keys = Object.keys(data);
// Mapping of doc keys to filenames
const map = {
  'UGC202109131436228': 'mall-01-MallInfo',
  'UGC202109131420401': 'mall-03-SearchRule',
  'UGC202109261152315': 'mall-04-EnterRule',
  'UGC202109261440196': 'mall-05-AddressKeyword',
  'UGC202109261530400': 'mall-06-ShareLogic',
  'UGC202109261818346': 'mall-07-CategoryManage',
  '123232': 'mall-08-CouponSort',
  '342': 'mall-09-PopupAd',
  '122': 'store-01-AreaManage',
  '123': 'store-03-LegalManage',
  '973': 'store-04a-FreightTemplate-¹º°Ù',
  'UGC202603051648563': 'store-04b-FreightTemplate-³¬ÊÐ',
  'UGC202603031724111': 'store-05-MarketStore',
  'UGC202603051654558': 'store-06-DeliveryAddress',
  '117': 'goods-09-MallCategory',
  '6942': 'goods-01-GoodsLibrary',
  '20250205': 'goods-05-BusinessCategory',
  '20250206': 'goods-06-ShareSettings',
  '20260201': 'goods-08-GoodsMaster',
  '20260202': 'goods-10-StoreGoods',
  '20260203': 'goods-03-StockManage',
  '202260204': 'goods-02-PriceManage',
  'UGC202301121235044': 'goods-04-DetailTemplate',
  'UGC202203291548184': 'goods-07-AreaCode'
};
const dir = './temp-docs-extracted';
if (!fs.existsSync(dir)) fs.mkdirSync(dir);
Object.keys(map).forEach(k => {
  if (data[k]) {
    const fn = dir + '/' + map[k] + '.txt';
    fs.writeFileSync(fn, 'TITLE: ' + data[k].title + '\nURL: ' + (data[k].url||'') + '\n\nTEXT:\n' + data[k].text);
    console.log('Wrote ' + fn);
  } else {
    console.log('MISSING key ' + k);
  }
});
