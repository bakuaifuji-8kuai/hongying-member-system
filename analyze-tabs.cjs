// 生成所有运营文档标签页的viewId列表（从之前browser_tabs结果整理）
// category=56 且 guide?id= 且 非登录页、非列表页
const fs = require('fs');
const path = require('path');

// 从browser_tabs结果中提取的运营文档详情页viewId列表（去重后，按文档ID）
const allTabs = [
  // id: UGC202604241640012 (已提取)
  // { viewId: '506fe7d6-4b94-4232-95b1-32ece11ffede', isList: true }, // 列表页
  { viewId: 'ce31d0f7-63a4-4be2-afc2-98f65ccfa4cc', id: 'UGC202407121139026', title: '抖音小程序x抖音团购开通配置指引' },
  { viewId: 'aef8cee3-1561-4d28-b3df-1cc877921ee9', id: '072301', title: '应用中心【商品提货券】帮助文档' },
  { viewId: '45951071-fa91-49a3-b567-00567c24952a', id: '20251231', title: '应用中心【问卷调查】帮助文档' },
  { viewId: '75d776c9-f86e-409a-94fb-fa8186a3566e', id: 'UGC202311151718317', title: '短信中心【客户短信】帮助文档' },
  { viewId: '2b3cd452-119e-4005-827e-fd640aef9579', id: 'UGC202412051533319', title: '虚拟商品【虚拟商品订单】帮助文档' },
  { viewId: '128febee-d897-48b9-a9d5-652f24736720', id: '20241205', title: '虚拟商品【虚拟供应商】帮助文档' },
  { viewId: 'd9517f23-e922-4b57-86fb-4ef5422c22f6', id: '20240821', title: '停车管理【停车订单】帮助文档' },
  { viewId: 'f0240839-dd5b-42dd-9059-a0d250eaf017', id: '20240819', title: '停车功能整体介绍（用前必读）' },
  { viewId: '53e8879f-d30b-412e-9b53-32960e14773b', id: '20240820', title: '停车管理【停车场管理】帮助文档' },
  { viewId: '486ad941-2e1e-4f0a-a2e7-046c17ccf027', id: '1003', title: '应用中心【组合促销】帮助文档' },
  { viewId: 'ab1cafb1-6775-498e-8188-981ac58eb485', id: 'UGC202311141122281', title: '短信中心【短信发送记录】帮助文档' },
  { viewId: '1fc8f02d-240f-4933-87d3-f0549f4ce478', id: '2025P', title: '【AI小票范围】帮助文档' },
  { viewId: 'c87e6f12-ace3-4e13-85c3-9732173a1308', id: 'UGC202311141058385', title: '短信中心【短信管理】帮助文档' },
  { viewId: 'a67847bf-b078-4d8e-818e-6f70f2fc692d', id: '2025G', title: '【AI小票干预】帮助文档' },
  { viewId: 'ece6a21f-8b7f-42e9-8b01-dc2aefa586a5', id: '2025X', title: '【AI小票规则】帮助文档' },
  // { viewId: 'd6dc437a-3989-4fa1-b0bf-6067ab37636e', id: '2025P', dup },
  { viewId: 'dcd2aa8f-ecf8-486b-bd80-e105f2faf653', id: '20250320', title: '虚拟商品功能整体介绍' },
  { viewId: '4530a5e6-655a-43ff-a352-da158306c1a7', id: 'UGC202503041510453', title: '预警管理整体介绍（用前必读）' },
  { viewId: '7cf006b7-6d1f-460a-bb46-129d5bf5d706', id: 'UGC202407121136181', title: '抖音小程序x抖音团购整体介绍' },
  { viewId: '2bd8f29a-65c3-4b76-8d5d-3a23a347b895', id: 'UGC202505281728432', title: '逛逛【逛逛内容装修】帮助文档' },
  // 列表页跳过
  // { viewId: '8f98bff5-6c27-451d-9d98-e1ebe3ad8dfd', id: '20240819', dup },
  // { viewId: '45d1e2f4-d849-45e5-8c9e-eefc93c451fa', id: '20240820', dup },
  // { viewId: '578b6289-64e8-43ca-bb65-39b77772fc5c', id: '20251231', dup },
  // 列表页跳过
  // { viewId: '902abe1d-5045-466f-8ad8-2f3eeef08756', id: '20240820', dup },
  // { viewId: '61c51ee8-57ce-4865-bbdd-a9e9239d1617', id: '20240819', dup },
  // { viewId: '55013b21-750b-468b-93d2-85095313ebae', id: '20241205', dup },
  // { viewId: '4d3148b1-a5bd-4e6b-9677-a44157f3c548', id: '20240821', dup },
  // { viewId: '941dd1ab-846e-496b-ae8b-398e75972fa5', id: '20251231', dup },
  { viewId: 'ce239ed4-d0d3-424a-843f-1b4ab3d33ead', id: 'UGC202510221054552', title: '应用中心【邀请有礼】帮助文档' },
  // idle skip
  { viewId: 'fe35eae9-7d85-4500-bd67-b4c1c665a371', id: 'UGC202508011719186', title: '应用中心【团购接龙】帮助文档' },
  { viewId: '97dffac8-fbd9-4eb0-b904-78d372169eac', id: 'UGC202505281740126', title: '逛逛功能整体介绍（用前必读）' },
  { viewId: 'd615bea1-5bea-4dfe-88db-8015c4397f05', id: 'UGC202505281728432', title: '逛逛【逛逛内容装修】帮助文档' }, // dup但保留
  { viewId: 'd69ab61e-bc3c-4eb3-9f57-1729928d113d', id: 'UGC202412051620123', title: '虚拟商品【虚拟商品】帮助文档' },
  { viewId: 'a5c6a9ac-a18f-4dc6-92b3-1dbcfa9aafb9', id: 'UGC202503041132389', title: '预警管理【不积分列表】帮助文档' },
  { viewId: '90427343-c892-470f-982a-4dbc5066f56f', id: 'UGC202412051533319', title: '虚拟商品【虚拟商品订单】帮助文档' }, // dup
  { viewId: '5d8aed98-aaa3-43db-8a4b-ceaf80ff739b', id: 'UGC202412051530036', title: '虚拟商品【虚拟商品库存】帮助文档' },
  { viewId: 'dbab8bc7-7fc8-4fa7-92e7-e7e5ac42f837', id: '20241205', title: '虚拟商品【虚拟供应商】帮助文档' }, // dup
  { viewId: '01622e91-6233-477c-a0e3-c54161c3c1e2', id: '20240819', title: '停车功能整体介绍（用前必读）' }, // dup
  { viewId: '64cd9caf-fc2b-4462-8f26-9b134e432625', id: '20240821', title: '停车管理【停车订单】帮助文档' }, // dup
  { viewId: '1dac4362-f726-4d8b-b626-9d486a50d5b1', id: '20240820', title: '停车管理【停车场管理】帮助文档' }, // dup
  { viewId: '6e5d6914-2fda-4a99-9b45-bfb72bae6e8b', id: 'UGC202408081102580', title: '停车管理【停车优惠】帮助文档' },
  { viewId: '851e1c35-68cb-48f3-b648-72c8f6eb5f5a', id: 'UGC202408071108599', title: '停车管理【车牌绑定记录】帮助文档' },
  { viewId: 'cd812107-0d93-4e75-a18b-cfa27e7b7a26', id: 'UGC202407301850176', title: '拍小票积分【小票审核设置】帮助文档' },
  { viewId: '143fc489-8be6-43ea-abbd-be8a07fbcae3', id: 'UGC202408011025185', title: '拍小票积分【拍小票积分】列表帮助文档' },
  { viewId: '290af6c2-da0a-4906-ba8b-5925f2dc2d96', id: 'UGC202407301808041', title: '拍小票积分功能开通配置说明' },
  { viewId: 'd3cd86a8-9c07-4abd-91d3-ff58d4d05402', id: '072303', title: '应用中心【销售单管理】帮助文档' },
  { viewId: '8f16d570-744d-49e6-b941-06edaa001182', id: '072301', title: '应用中心【商品提货券】帮助文档' }, // dup
  { viewId: 'd522951c-7047-4d5b-bbf6-b9fb8c82804a', id: '072302', title: '应用中心【订单交易配置】帮助文档' },
  { viewId: 'ab6f707e-0233-422d-8e73-8a4505ceadbb', id: 'UGC202311161041108', title: '短信中心【短信群发】帮助文档' },
  { viewId: '3cfdca2c-4eb0-4c97-b35a-ed7d6bb90fec', id: 'UGC202311161354108', title: '短信中心【计费统计】帮助文档' },
  { viewId: '5fd6392c-b9c2-4f07-a971-1c4b8df29392', id: '9731', title: '分销中心【分销员管理】帮助文档' },
  { viewId: 'a00716d6-d1dc-4adb-971e-3a41a999331e', id: 'UGC202407121139026', title: '抖音小程序x抖音团购开通配置指引' }, // dup
  { viewId: '2039e11c-0530-4835-ab26-fc66a62e2498', id: 'UGC202407121136181', title: '抖音小程序x抖音团购整体介绍' }, // dup
  { viewId: '86be4bc1-17e4-45a9-b2fa-2db3b54e7256', id: '1006', title: '应用中心【限时折扣】帮助文档' },
  { viewId: '4687eeb1-f51d-4bb0-b529-df0400fc1d45', id: 'UGC202407121140197', title: '渠道玩法【抖音团购】帮助文档' },
  { viewId: '54d0bc68-810e-4452-b63e-3e5581712ce9', id: 'UGC202402011104410', title: '【商品拼团】顾客端功能介绍' },
  { viewId: 'ef82c2d0-f0c6-42de-bffb-361ebc1cfad8', id: '0833', title: '素材中心【素材创建】帮助文档' },
  { viewId: 'ec0a92b5-780d-4733-a83f-3a8bcf860c68', id: '1001', title: '应用中心【兑换券】帮助文档' },
  { viewId: '6f8ea46b-8042-4157-9b07-42a567da9908', id: '125685', title: '应用中心【口令券】帮助文档' },
  { viewId: 'c3e5b124-886a-4698-a45c-6d51d41a90e5', id: '123464', title: '应用中心【批量发券】帮助文档' },
  { viewId: '269997d6-dba6-42f1-aaeb-814b62d54d23', id: '112546', title: '应用中心【支付有礼】帮助文档' },
  { viewId: 'ccba6fc3-2790-464e-9638-da007c287aa3', id: '1009', title: '应用中心【运费券】帮助文档' },
  { viewId: 'a353ccef-701c-4078-a1ec-e5ac7bdf1081', id: '9731', title: '分销中心【分销员管理】帮助文档' }, // dup
  { viewId: '67059e3a-1a8c-4ce8-9886-9e102ba51c0c', id: '20251231', title: '应用中心【问卷调查】帮助文档' },
  { viewId: 'e108e851-a3f0-47f5-a4c3-414e1f621df1', id: '2025G', title: '【AI小票干预】帮助文档' }, // dup
  // tab 70 is login, skip
  { viewId: 'cc386a61-ec37-4182-bb77-efcc2196031a', id: '20250320', title: '虚拟商品功能整体介绍' }, // dup
  // idle
  { viewId: 'e8f95b21-11fe-43ee-b957-a7ffdd8651ec', id: '20240819', title: '停车功能整体介绍（用前必读）' }, // dup
  { viewId: 'dad7c481-88d5-4a7c-b9b1-b9c3ad7cccc6', id: '2025P', title: '【AI小票范围】帮助文档' }, // dup
  { viewId: 'b01e87c6-26ba-4b44-a31e-6479be0e8a19', id: 'UGC202412051530036', title: '虚拟商品【虚拟商品库存】帮助文档' }, // dup
  { viewId: '827ddaf6-1244-4361-972a-9d5acbefa468', id: 'UGC202503041510453', title: '预警管理整体介绍（用前必读）' }, // dup
  { viewId: '5988168b-c3ad-41f6-bdaa-75eed3a98d78', id: 'UGC202412051533319', title: '虚拟商品【虚拟商品订单】帮助文档' }, // dup
  { viewId: '06414523-7509-4be0-ba22-5dbdaedf2fd3', id: 'UGC202503041132389', title: '预警管理【不积分列表】帮助文档' }, // dup
  { viewId: '73e584f2-4d83-4070-83ce-7a560807359c', id: '20240821', title: '停车管理【停车订单】帮助文档' }, // dup
  { viewId: '5fd0e706-1a4e-4f00-8980-30519c3d0eea', id: 'UGC202408081102580', title: '停车管理【停车优惠】帮助文档' }, // dup
  { viewId: 'a5638126-aa4b-4a13-8d79-324ad85ab15d', id: '20240820', title: '停车管理【停车场管理】帮助文档' }, // dup
  { viewId: 'fa1f563e-e3b1-48f3-bc0c-8aca8a395563', id: 'UGC202407301808041', title: '拍小票积分功能开通配置说明' }, // dup
  { viewId: 'd48ff928-8515-4362-9337-480cd7ecaae3', id: 'UGC202408011025185', title: '拍小票积分【拍小票积分】列表帮助文档' }, // dup
  { viewId: 'bb5ace2b-c264-4fae-b1d9-ecf337bc4822', id: 'UGC202408071108599', title: '停车管理【车牌绑定记录】帮助文档' }, // dup
  { viewId: 'e9b5f571-2c78-4751-b77f-58801d303c0e', id: '072303', title: '应用中心【销售单管理】帮助文档' }, // dup
  { viewId: '6cd0bc01-0079-4794-af2f-598b4a258c9d', id: 'UGC202407301850176', title: '拍小票积分【小票审核设置】帮助文档' }, // dup
  { viewId: 'b105990e-97c7-42c7-b49c-f308d4557fb4', id: 'UGC202412051620123', title: '虚拟商品【虚拟商品】帮助文档' }, // dup
  { viewId: 'cdf72c5d-df04-4528-b0a7-6a8461090991', id: '1005', title: '应用中心【限时秒杀】帮助文档' },
  { viewId: '7840fb64-eaac-4cb3-a71c-d82cec2bbf32', id: 'UGC202505281644509', title: '逛逛【逛逛内容管理】帮助文档' }, // dup
  { viewId: '754e6119-5de4-4968-b153-65d07e9df60f', id: 'UGC202505281644509', title: '逛逛【逛逛内容管理】帮助文档' }, // dup
  { viewId: '049eb74f-587a-4ddc-af3a-a7ec8f55686c', id: 'UGC202503041510453', title: '预警管理整体介绍（用前必读）' }, // dup
  { viewId: '1d777760-7a6d-4fee-b0c5-8bf8d8ebeb7c', id: 'UGC202505281628427', title: '逛逛【发布逛逛】帮助文档' },
  { viewId: '8ff08ed9-705d-48ef-842a-3d5f69163b70', id: '2025P', title: '【AI小票范围】帮助文档' }, // dup
  { viewId: 'dd6658cb-cfa5-45bb-bd97-94790a99feb7', id: '2025X', title: '【AI小票规则】帮助文档' }, // dup
  { viewId: '4e8f3857-c7fe-4b57-ae8c-065534a65353', id: '20250320', title: '虚拟商品功能整体介绍' }, // dup
  { viewId: 'c8bf1f2f-80a8-451d-bb8d-9a6c9620a0c7', id: '20250320', title: '虚拟商品功能整体介绍' }, // dup
  { viewId: 'fa05a19e-7776-478f-9f08-f55090154938', id: '072301', title: '应用中心【商品提货券】帮助文档' }, // dup
  { viewId: '66f21c07-f58d-4ee8-8fe7-96c57e4becf5', id: '2025X', title: '【AI小票规则】帮助文档' }, // dup
  { viewId: '2020f86f-dc02-472d-8a37-9bf1c9c36933', id: 'UGC202402011104410', title: '【商品拼团】顾客端功能介绍' }, // dup
  { viewId: '8d72824a-cd04-4374-b245-11029ef116b0', id: 'UGC202412051533319', title: '虚拟商品【虚拟商品订单】帮助文档' }, // dup
  { viewId: '42fb0bcd-7f5e-4ee5-8618-34000fb9307c', id: '20241205', title: '虚拟商品【虚拟供应商】帮助文档' }, // dup
  { viewId: '492d068b-7abb-45bb-90c8-c22febc8b5dd', id: '20240819', title: '停车功能整体介绍（用前必读）' }, // dup
  // tab 103 is customer-welcome non-help
  { viewId: '9ed30f03-05dc-46e1-8d25-0326e58875ec', id: 'UGC202412051530036', title: '虚拟商品【虚拟商品库存】帮助文档' }, // dup
  // tabs 105-106 are list category=23
];

console.log('原始标签页记录数:', allTabs.length);

// 按文档ID去重，保留第一个viewId
const seenIds = new Set();
const uniqueTabs = [];
for (const tab of allTabs) {
  if (!seenIds.has(tab.id)) {
    seenIds.add(tab.id);
    uniqueTabs.push(tab);
  }
}

console.log('去重后运营文档数:', uniqueTabs.length);
console.log('\n去重后的文档列表:');
uniqueTabs.forEach((t, i) => {
  console.log(`${i+1}. [${t.id}] ${t.title} -> viewId=${t.viewId}`);
});

// 保存去重后的列表
const outputDir = path.join(__dirname, 'help-output');
fs.writeFileSync(
  path.join(outputDir, 'unique-ops-tabs.json'),
  JSON.stringify(uniqueTabs, null, 2),
  'utf-8'
);
console.log('\n已保存到 unique-ops-tabs.json');
