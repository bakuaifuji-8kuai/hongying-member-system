// 客户分类文档数据 - 从浏览器提取的完整文本和图片URL
// 合并到 browser-extracted-v3.json 中

const fs = require('fs');
const path = require('path');

const existingFile = path.join(__dirname, 'help-output', 'browser-extracted-v3.json');
let allData = {};
if (fs.existsSync(existingFile)) {
  allData = JSON.parse(fs.readFileSync(existingFile, 'utf-8'));
}

// 新增的客户文档数据
const newDocs = {
  "20220713001": {
    "id": "20220713001",
    "category": "25",
    "title": "客户-会员管理【黑名单】帮助文档",
    "text": "客户 / 会员管理【黑名单】帮助文档\n会员管理【黑名单】帮助文档\n\n一、功能说明\n可以通过黑名单限制会员不能登录小程序、使用积分、使用优惠券、购买商品，支持单个添加/文件导入/移出黑名单。\n权限说明：有该权限的自营员工均可以查看所有门店的黑名单会员。\n特别提醒：黑名单的会员不参与生命周期活动，仅可以操作注销，不允许其他操作，如修改资料、调整积分、调整等级。\n\n二、功能介绍\n1、黑名单权限管控\n使用黑名单前，需要先设置黑名单会员的限制权限。\n点击【黑名单权限管控】——点击下方的【编辑】，才能编辑权限。\n可设置的权限限制有：\n（1）不能登录小程序\n（2）不能在小程序使用积分\n（3）不能在小程序使用优惠券\n（4）不能在小程序购买商品\n另外，点击【编辑文字框】可以修改提示顾客的文案内容，至多20个字。\n如顾客被加入黑名单，则操作以上限制的权限时，商城小程序会弹窗提示顾客，弹窗的内容为【提示文案】+【客服二维码】。【客服二维码】未设置则不展示，如设置多个则随机显示。\n\n2、添加黑名单\n设置好黑名单会员的限制权限后，才可以进行设置黑名单成员。\n点击【黑名单列表】，进入设置页面。可以点击【添加黑名单】单个添加，或者是【导入黑名单】进行批量导入。\n（1）单个添加：点击【添加黑名单】，需要输入对应会员的信息：手机号/会员卡号、拉黑原因，如选择【其他】，则必须输入备注信息，至多50个字。输入完成后，点击【确定】则完成添加。异常手机号的会员也支持拉入黑名单，目前异常手机号指的是为99开头的手机号。\n（2）批量导入：点击【导入黑名单】，可以选择使用会员卡或手机号导入，点击【下载模板】可以下载对应的文件。填写完成模板文件后，点击【上传文件】——点击【一键导入】，则导入成功。导入之后，可以查看导入历史，如过导入失败，可以下载【失败文件】，查看具体的失败原因，修改后，重新导入即可。\n\n3、移出黑名单\n如需要把会员移出黑名单，可以在后台设置。点击【黑名单列表】——找到需要移出的会员信息——点击【移出黑名单】——输入登录密码进行二次确认移出黑名单——点击【确定】移出成功。\n\n三、操作说明\n针对待生效、进行中的活动，可点击推广链接获取活动级或门店级链接或海报进行推广。",
    "images": [],
    "url": "https://account.lzstack.com/help/mall/guide?id=20220713001&category=25"
  }
};

// 合并数据
for (const [id, doc] of Object.entries(newDocs)) {
  if (!allData[id] || !allData[id].text || allData[id].text.length < 50) {
    allData[id] = doc;
    console.log(`Added: ${id} - ${doc.title}`);
  } else {
    console.log(`Skipped (exists): ${id}`);
  }
}

fs.writeFileSync(existingFile, JSON.stringify(allData, null, 2));
console.log(`\nTotal docs: ${Object.keys(allData).length}`);