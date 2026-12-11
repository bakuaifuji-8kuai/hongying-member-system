const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const outputDir = 'd:\\天虹会员系统\\help-output';
const imageDir = path.join(outputDir, 'images');

// 确保目录存在
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });
if (!fs.existsSync(imageDir)) fs.mkdirSync(imageDir, { recursive: true });

// 文档列表 - 运营分类 (从浏览器提取的已知文档)
const operationDocs = [
  { id: 'UGC202604241640012', title: '停车管理【停车设置】帮助文档', url: 'https://account.lzstack.com/help/mall/guide?id=UGC202604241640012&category=56' },
  { id: 'UGC202604221711080101', title: '租借服务【租借单】帮助文档', url: 'https://account.lzstack.com/help/mall/guide?id=UGC202604221711080101&category=56' },
  { id: 'UGC202604221711400102', title: '租借服务【物品管理】帮助文档', url: 'https://account.lzstack.com/help/mall/guide?id=UGC202604221711400102&category=56' },
  { id: 'UGC202604221718150103', title: '租借服务功能整体介绍（用前必读）', url: 'https://account.lzstack.com/help/mall/guide?id=UGC202604221718150103&category=56' },
  { id: 'UGC202601231432550104', title: '应用中心【扫码领券】帮助文档', url: 'https://account.lzstack.com/help/mall/guide?id=UGC202601231432550104&category=56' },
  { id: 'UGC202512311555280105', title: '应用中心【问卷调查】帮助文档', url: 'https://account.lzstack.com/help/mall/guide?id=UGC202512311555280105&category=56' },
  { id: 'UGC202511211645250106', title: '运营【全员分销】帮助文档', url: 'https://account.lzstack.com/help/mall/guide?id=UGC202511211645250106&category=56' },
  { id: 'UGC202510271007220107', title: '应用中心【邀请有礼】帮助文档', url: 'https://account.lzstack.com/help/mall/guide?id=UGC202510271007220107&category=56' },
  { id: 'UGC202601081428400108', title: '应用中心【团购接龙】帮助文档', url: 'https://account.lzstack.com/help/mall/guide?id=UGC202601081428400108&category=56' },
  { id: 'UGC202505291334460109', title: '逛逛功能整体介绍（用前必读）', url: 'https://account.lzstack.com/help/mall/guide?id=UGC202505291334460109&category=56' }
];

console.log(`共 ${operationDocs.length} 篇文档待提取`);

// 图片下载函数
function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    protocol.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        downloadImage(response.headers.location, filepath).then(resolve).catch(reject);
        return;
      }
      const file = fs.createWriteStream(filepath);
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve(filepath);
      });
    }).on('error', reject);
  });
}

// 保存文档列表
fs.writeFileSync(
  path.join(outputDir, 'operation-docs.json'),
  JSON.stringify(operationDocs, null, 2),
  'utf8'
);

console.log('文档列表已保存到 operation-docs.json');

// 下载已知的图片URL（从第一篇文档获取的）
const knownImages = [
  'https://image.lzstack.com/common/2026/04/24/187d912ad136466ab5e82b55f9a4dd91.png',
  'https://image.lzstack.com/common/2026/04/24/fdf8d5a46894449ea433a8ae47c5e5c1.png',
  'https://image.lzstack.com/common/2026/04/24/4c84ddeea6d446c29fdbd0f4952c0c84.png',
  'https://image.lzstack.com/common/2026/04/24/ee3df085cc4244f58010f143f4637290.png',
  'https://image.lzstack.com/common/2026/04/24/74c6be5099dd4095bb492136237ac8c7.png'
];

// 下载示例图片
async function downloadSampleImages() {
  console.log('\n开始下载图片...');
  for (let i = 0; i < knownImages.length; i++) {
    const url = knownImages[i];
    const imgName = url.split('/').pop();
    const imgPath = path.join(imageDir, imgName);
    try {
      await downloadImage(url, imgPath);
      console.log(`  [${i + 1}/${knownImages.length}] 下载成功: ${imgName}`);
    } catch (err) {
      console.log(`  [${i + 1}/${knownImages.length}] 下载失败: ${imgName} - ${err.message}`);
    }
  }
  console.log('图片下载完成');
}

downloadSampleImages().then(() => {
  console.log('\n初始数据准备完成');
  console.log('请使用浏览器自动化工具提取更多文档详情');
});
