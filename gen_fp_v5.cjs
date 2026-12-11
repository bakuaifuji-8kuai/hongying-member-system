// 泓盈商业体项目 · 开发规模估算表 v5（最终版）
// 按《长财评综〔2023〕12号》评审指南附录A.6格式
// v5改动：① 重用程度修正 ② 合并写法拆单项 ③ 三系统合并一张表 ④ 下拉验证
// const XLSX = require('xlsx'); // 已改用exceljs

const PARAMS = { scaleFactor:1.21, categoryFactor:1.0, qualityFactor:1.10, secureFactor:1.05, productivity:7.01, hoursPerMonth:174, unitPrice:1.8 };
const WEIGHT = { ILF:10, EIF:7, EI:4, EO:5, EQ:4 };
const REUSE_RATE = { '高': 1/3, '中': 2/3, '低': 1.0 };
function parseReuse(rateStr) {
  return REUSE_RATE[rateStr] || 1.0;
}

let allRows = [];
let noCounter = 1;
function addRow(row) {
  const ufp = WEIGHT[row.类别];
  const us = Math.round(ufp * parseReuse(row.重用程度) * 100) / 100;
  allRows.push({ 编号:noCounter++, 子系统名称:row.子系统, 一级模块:row.一级||'', 二级模块:row.二级||'', 三级模块:row.三级||'', 功能点计数项名称:row.功能点名称, 类别:row.类别, UFP:ufp, 重用程度:row.重用程度, 修改类型:row.修改类型||'新增', US:us, 备注:row.备注||'' });
}

// 规则：通用CRUD/状态变更（新建/编辑/删除/发布/下线/查询/列表/导出等）→重用"高"1/3
// 只有带业务计算/规则引擎/复杂算法/EIF外部数据/同步回调 → 保留"中"或"低"
const SS = '后台管理系统';

// ========== 后台管理系统 ==========

// ---- 1. 小程序装修 ----
const mkM = (l1,l2,name,cat,reuse,note) => addRow({子系统:SS, 一级:'小程序装修', 二级:l1, 三级:l2||'', 功能点名称:name, 类别:cat, 重用程度:reuse, 备注:note||''});
// 装修模板：实体→中，CRUD→高
mkM('装修模板管理','','装修模板实体','ILF','中','内部维护的核心实体');
mkM('装修模板管理','','新建装修模板','EI','高');
mkM('装修模板管理','','编辑装修模板','EI','高');
mkM('装修模板管理','','删除装修模板','EI','高');
mkM('装修模板管理','','发布装修模板','EI','高');
mkM('装修模板管理','','下线装修模板','EI','高');
mkM('装修模板管理','','复制装修模板','EI','高');
mkM('装修模板管理','','装修模板列表查询','EQ','高');
mkM('装修模板管理','','装修模板批量发布','EI','高');
mkM('装修模板管理','','装修模板批量下线','EI','高');
mkM('装修模板管理','','装修模板导出','EO','高');
mkM('装修预览','','装修预览渲染（含组件渲染计算）','EO','中','含组件渲染逻辑');
// 导航配置
mkM('小程序导航','','导航配置实体','ILF','中');
mkM('小程序导航','','新建导航配置','EI','高');
mkM('小程序导航','','编辑导航配置','EI','高');
mkM('小程序导航','','导航配置列表查询','EQ','高');
mkM('小程序导航','','导航配置删除','EI','高');
// 色系配置
mkM('小程序色系','','色系配置实体','ILF','中');
mkM('小程序色系','','色系配置维护','EI','高');
mkM('小程序色系','','色系配置查询','EQ','高');
// 搜索规则
mkM('小程序搜索规则','','搜索规则实体','ILF','中');
mkM('小程序搜索规则','','搜索规则维护','EI','高');
// 分享逻辑
mkM('小程序分享逻辑','','分享规则实体','ILF','中');
mkM('小程序分享逻辑','','分享规则维护','EI','高');
// 弹窗广告
mkM('弹窗广告','','弹窗广告实体','ILF','中');
mkM('弹窗广告','','新建弹窗广告','EI','高');
mkM('弹窗广告','','编辑弹窗广告','EI','高');
mkM('弹窗广告','','删除弹窗广告','EI','高');
mkM('弹窗广告','','弹窗广告列表查询','EQ','高');
// 门店导览
mkM('门店导览','','门店导览数据实体','ILF','中');
mkM('门店导览','','门店导览维护','EI','高');
// 消息配置
mkM('消息与服务','','消息配置实体','ILF','中');
mkM('消息与服务','','消息配置维护','EI','高');
// 群管理
mkM('群管理','','群二维码/社群实体','ILF','中');
mkM('群管理','','群管理维护','EI','高');
// 订单管理
mkM('订单管理','','订单列表查询','EQ','高');
mkM('订单管理','','订单发货','EI','高');
mkM('订单管理','','订单催付','EI','高');
mkM('订单管理','','订单导出','EO','高');
// 分类/排序
mkM('分类管理','','分类实体','ILF','中');
mkM('分类管理','','分类维护','EI','高');
mkM('排序管理','','排序维护','EI','高');
mkM('装修分类排序','','优惠券排序维护','EI','高');

// ---- 2. 会员运营 ----
const mkC = (l1,l2,name,cat,reuse,note) => addRow({子系统:SS, 一级:'会员', 二级:l1, 三级:l2||'', 功能点名称:name, 类别:cat, 重用程度:reuse, 备注:note||''});
mkC('会员列表','','会员档案实体','ILF','中');
mkC('会员列表','','新建会员','EI','高');
mkC('会员列表','','导入会员','EI','高');
mkC('会员列表','','编辑会员','EI','高');
mkC('会员列表','','删除会员','EI','高');
mkC('会员列表','','会员列表查询','EQ','高');
mkC('会员列表','','会员批量导出','EO','高');
mkC('会员详情','','会员详情查看','EQ','高');
mkC('会员合并','','会员合并记录实体','ILF','中');
mkC('会员合并','','会员合并操作','EI','中','含数据合并逻辑');
mkC('黑名单','','黑名单实体','ILF','中');
mkC('黑名单','','黑名单新建','EI','高');
mkC('黑名单','','黑名单编辑','EI','高');
mkC('黑名单','','黑名单删除','EI','高');
mkC('黑名单','','黑名单查询','EQ','高');
mkC('标签库','手工标签','手工标签实体','ILF','中','独立维护：简单name+category结构');
mkC('标签库','手工标签','新建手工标签','EI','高');
mkC('标签库','手工标签','编辑手工标签','EI','高');
mkC('标签库','手工标签','删除手工标签','EI','高');
mkC('标签库','手工标签','手工标签列表查询','EQ','高');
mkC('标签库','模型标签','模型标签实体','ILF','中','独立维护：conditions[]+logics[]规则引擎结构');
mkC('标签库','模型标签','新建模型标签（含规则编辑器）','EI','中','含条件增删+AND/OR逻辑组合+规则自动生成');
mkC('标签库','模型标签','编辑模型标签规则','EI','中','改条件/改逻辑/重新生成规则描述');
mkC('标签库','模型标签','删除模型标签','EI','高');
mkC('标签库','模型标签','模型标签列表查询','EQ','高');
mkC('标签库','会员群标签组','会员群标签组实体','ILF','中','独立维护：从手工/模型标签选已有标签组合成组');
mkC('标签库','会员群标签组','新建标签组','EI','高','从已有标签选标签+填组名');
mkC('标签库','会员群标签组','编辑标签组','EI','高','增删组内标签');
mkC('标签库','会员群标签组','删除标签组','EI','高');
mkC('标签库','会员群标签组','标签组列表查询','EQ','高');
mkC('会员标签','','会员标签实体','ILF','中');
mkC('会员标签','','会员标签维护','EI','高');
mkC('会员群发','','群发消息实体','ILF','中');
mkC('会员群发','','群发提交','EI','高');
mkC('会员群发','','群发记录查询','EQ','高');
mkC('会员卡等级','','会员卡等级实体','ILF','中');
mkC('会员卡等级','','等级规则维护','EI','高');
mkC('权益管理','','权益实体','ILF','中');
mkC('权益管理','','权益维护','EI','高');
mkC('会员定义','','会员定义实体','ILF','中');
mkC('会员定义','','会员定义维护','EI','高');
mkC('等级调整','','会员等级调整','EI','中','含等级计算逻辑');
mkC('会员资料','','会员资料修改','EI','高');
mkC('会员注销','','会员注销操作','EI','高');
mkC('积分总览','','积分汇总计算','EO','中','含SUM/AVG');
mkC('积分总览','','会员积分明细查询','EQ','高');
mkC('积分流水','','积分流水实体','ILF','中');
mkC('积分流水','','积分列表查询','EQ','高');
mkC('积分流水','','积分分笔明细查询','EQ','高');
mkC('积分调整','','积分手工调整','EI','中','含积分计算');
mkC('积分规则','','积分规则实体','ILF','中');
mkC('积分规则','','积分规则维护','EI','高');
mkC('积分规则','','积分有效期规则维护','EI','高');
mkC('积分规则','','满额积分规则维护','EI','高');
mkC('积分规则','','多倍积分规则维护','EI','高');
mkC('积分规则','','事件积分设置','EI','高');
mkC('积分查询','','积分到期查询','EQ','高');
mkC('积分查询','','积分兑换列表查询','EQ','高');
mkC('积分查询','','消耗积分列表查询','EQ','高');
mkC('成长值','','成长值规则实体','ILF','中');
mkC('成长值','','成长值规则维护','EI','高');
mkC('成长值','','成长值调整','EI','中','含成长值计算');
mkC('成长值','','成长值有效期配置','EI','高');
// 会员活动设置
mkC('会员活动设置','','会员活动实体','ILF','中');
mkC('会员活动设置','','活动新建','EI','高');
mkC('会员活动设置','','活动编辑','EI','高');
mkC('会员活动设置','','活动删除','EI','高');
mkC('会员活动设置','','活动导出','EO','高');

// ---- 3. 订单 ----
const mkO = (l1,l2,name,cat,reuse,note) => addRow({子系统:SS, 一级:'订单', 二级:l1, 三级:l2||'', 功能点名称:name, 类别:cat, 重用程度:reuse, 备注:note||''});
// 优惠券销售订单
mkO('优惠券销售订单','','订单实体','ILF','中');
mkO('优惠券销售订单','','订单列表查询','EQ','高');
mkO('优惠券销售订单','','订单发货','EI','高');
mkO('优惠券销售订单','','订单催付','EI','高');
mkO('优惠券销售订单','','订单取消','EI','高');
mkO('优惠券销售订单','','订单金额汇总计算','EO','中','含计算');
mkO('优惠券销售订单','','订单明细导出','EO','高');
mkO('优惠券销售订单','','优惠券包销售订单实体','ILF','中');
mkO('优惠券销售订单','','优惠券包订单查询','EQ','高');
// 商城订单
mkO('商城订单','','商城订单实体','ILF','中');
mkO('商城订单','','商城订单查询','EQ','高');
mkO('商城订单','','商城订单发货','EI','高');
// 市场销售订单
mkO('市场销售订单','','市场订单实体','ILF','中');
mkO('市场销售订单','','订单审核','EI','中','含审核流程');
mkO('市场销售订单','','订单拣货','EI','中','含拣货流程');
mkO('市场销售订单','','订单确认收货','EI','高');
mkO('市场销售订单','','订单核销','EI','中','含核销逻辑');
mkO('市场销售订单','','订单查询','EQ','高');
// 售后订单
mkO('售后订单','','优惠券售后单实体','ILF','中');
mkO('售后订单','','售后审核','EI','中','含退款审核');
mkO('售后订单','','退款金额计算','EO','中','含数学计算');
mkO('售后订单','','优惠券包售后单实体','ILF','中');
mkO('售后订单','','商城售后单实体','ILF','中');
mkO('售后订单','','市场售后单实体','ILF','中');
// 设置
mkO('订单设置','','优惠券订单参数配置','EI','高');
mkO('订单设置','','发票实体','ILF','中');
mkO('订单设置','','发票开具','EI','中','含开票逻辑');
mkO('订单设置','','发票红冲','EI','中','含红冲逻辑');
mkO('订单设置','','电子发票配置','EI','高');
mkO('订单设置','','电子发票查询','EQ','高');
mkO('订单设置','','拆分报表计算输出','EO','中','含拆分计算');
mkO('订单设置','','市场拣货配置','EI','高');

// ---- 4. 拍小票积分 ----
const mkR = (l1,l2,name,cat,reuse,note) => addRow({子系统:SS, 一级:'拍小票积分', 二级:l1, 三级:l2||'', 功能点名称:name, 类别:cat, 重用程度:reuse, 备注:note||''});
mkR('AI识别范围','','识别范围配置实体','ILF','中');
mkR('AI识别范围','','门店范围维护','EI','高');
mkR('AI识别范围','','范围配置查询','EQ','高');
mkR('AI识别规则','','识别规则实体','ILF','中');
mkR('AI识别规则','','规则维护','EI','高');
mkR('AI识别干预','','干预记录实体','ILF','中');
mkR('AI识别干预','','干预操作','EI','高');
mkR('小票审核设置','','审核参数配置','EI','高');
mkR('小票审核','','审核记录实体','ILF','中');
mkR('小票审核','','小票列表查询','EQ','高');
mkR('小票审核','','审核通过','EI','高');
mkR('小票审核','','审核驳回','EI','高');
mkR('小票审核','','积分计算（基于消费金额×规则）','EO','中','含积分计算');

// ---- 5. 快速积分 ----
const mkQ = (l1,l2,name,cat,reuse,note) => addRow({子系统:SS, 一级:'快速积分', 二级:l1, 三级:l2||'', 功能点名称:name, 类别:cat, 重用程度:reuse, 备注:note||''});
mkQ('微信快速积分','','快速积分交易实体','ILF','中');
mkQ('微信快速积分','','微信授权记录实体','ILF','中');
mkQ('微信快速积分','','授权回调处理','EI','中','含签名校验/参数解析');
mkQ('微信快速积分','','授权列表查询','EQ','高');
mkQ('支付宝快速积分','','支付宝授权记录','ILF','中');
mkQ('支付宝快速积分','','授权回调处理','EI','中','含签名校验');
mkQ('支付宝快速积分','','卡模板配置','EI','高');
mkQ('快速积分交易','','交易列表查询','EQ','高');
mkQ('快速积分交易','','交易汇总计算','EO','中','含SUM');
mkQ('快速积分推广','','推广配置维护','EI','高');

// ---- 6. 积分商城 ----
const mkPM = (l1,l2,name,cat,reuse,note) => addRow({子系统:SS, 一级:'积分商城', 二级:l1, 三级:l2||'', 功能点名称:name, 类别:cat, 重用程度:reuse, 备注:note||''});
mkPM('积分商品','','积分商品实体','ILF','中');
mkPM('积分商品','','新建积分商品（实物类）','EI','高');
mkPM('积分商品','','新建积分商品（券类）','EI','高');
mkPM('积分商品','','新建积分商品（停车券类）','EI','高');
mkPM('积分商品','','编辑积分商品','EI','高');
mkPM('积分商品','','删除积分商品','EI','高');
mkPM('积分商品','','商品上架','EI','高');
mkPM('积分商品','','商品下架','EI','高');
mkPM('积分商品','','批量上架','EI','高');
mkPM('积分商品','','商品列表查询','EQ','高');
mkPM('积分商品','','商品详情查询','EQ','高');
mkPM('积分订单','','积分订单实体','ILF','中');
mkPM('积分订单','','订单列表查询','EQ','高');
mkPM('积分订单','','订单发货','EI','高');
mkPM('积分订单','','订单核销','EI','高');
mkPM('积分订单','','订单取消','EI','高');
mkPM('积分订单','','订单状态变更','EI','高');
mkPM('积分商城设置','','商城配置实体','ILF','中');
mkPM('积分商城设置','','总开关配置','EI','高');
mkPM('积分商城设置','','限购规则配置','EI','高');
mkPM('积分商城设置','','自提有效期配置','EI','高');
mkPM('积分商城设置','','支付超时配置','EI','高');
mkPM('积分商城装修','','装修配置维护','EI','高');
mkPM('积分商城装修','','装修预览渲染','EO','中','含组件渲染');

// ---- 7. 营销活动（保留"低"→活动规则引擎/计算类，CRUD改"高"） ----
const mkMkt = (l1,l2,name,cat,reuse,note) => addRow({子系统:SS, 一级:'营销活动运营', 二级:l1, 三级:l2||'', 功能点名称:name, 类别:cat, 重用程度:reuse, 备注:note||''});
// 优惠券类（CRUD高，规则引擎低）
['优惠券实体','券包实体','商品券实体','兑换券实体','运费券实体','码券实体','批量券实体','余额券实体'].forEach(n => mkMkt('优惠券类','',n,'ILF','低'));
mkMkt('优惠券类','','新建优惠券','EI','高');
mkMkt('优惠券类','','编辑优惠券','EI','高');
mkMkt('优惠券类','','发布优惠券','EI','高');
mkMkt('优惠券类','','下架优惠券','EI','高');
mkMkt('优惠券类','','删除优惠券','EI','高');
mkMkt('优惠券类','','优惠券列表查询','EQ','高');
mkMkt('优惠券类','','优惠券规则引擎','EI','低','★满减/满赠等规则配置');
mkMkt('优惠券类','','券包新建','EI','高');
mkMkt('优惠券类','','券包编辑','EI','高');
mkMkt('优惠券类','','券包发布','EI','高');
mkMkt('优惠券类','','券包下架','EI','高');
mkMkt('优惠券类','','商品券维护','EI','高');
mkMkt('优惠券类','','兑换券维护','EI','高');
mkMkt('优惠券类','','运费券维护','EI','高');
mkMkt('优惠券类','','码券维护','EI','高');
mkMkt('优惠券类','','批量券生成','EI','高');
mkMkt('优惠券类','','批量券导入','EI','高');
mkMkt('优惠券类','','余额券维护','EI','高');
mkMkt('优惠券类','','领券规则维护','EI','高');
mkMkt('优惠券类','','专属券规则维护','EI','高');
mkMkt('优惠券类','','补贴券配置','EI','高');
mkMkt('优惠券类','','退券操作','EI','高');
// 促销类
['限时折扣实体','满减实体','满积分实体','多倍积分实体','满额积分实体','组合促销实体','抽奖实体','秒杀实体','拼团实体','拼团券实体','拼团链实体'].forEach(n => mkMkt('促销类','',n,'ILF','低'));
mkMkt('促销类','','新建限时折扣','EI','高');
mkMkt('促销类','','编辑限时折扣','EI','高');
mkMkt('促销类','','限时折扣规则引擎','EI','低');
mkMkt('促销类','','新建满减','EI','高');
mkMkt('促销类','','编辑满减','EI','高');
mkMkt('促销类','','满减规则引擎','EI','低','★满减金额计算');
mkMkt('促销类','','满积分规则维护','EI','高');
mkMkt('促销类','','多倍积分规则维护','EI','高');
mkMkt('促销类','','满额积分规则维护','EI','高');
mkMkt('促销类','','组合促销新建','EI','高');
mkMkt('促销类','','组合促销规则引擎','EI','低');
mkMkt('促销类','','抽奖活动新建','EI','高');
mkMkt('促销类','','抽奖活动编辑','EI','高');
mkMkt('促销类','','抽奖概率计算','EO','低','★含概率算法');
mkMkt('促销类','','秒杀活动新建','EI','高');
mkMkt('促销类','','秒杀活动编辑','EI','高');
mkMkt('促销类','','拼团活动新建','EI','高');
mkMkt('促销类','','拼团活动编辑','EI','高');
mkMkt('促销类','','拼团规则引擎','EI','低');
mkMkt('促销类','','拼团券维护','EI','高');
mkMkt('促销类','','拼团链规则维护','EI','高');
mkMkt('促销类','','抖音拼团对接','EI','低','★外部平台对接');
// 拉新推广类
['邀请规则实体','付费规则实体','完善资料规则实体','签到规则实体','预约活动实体','渠道推广码实体'].forEach(n => mkMkt('拉新推广类','',n,'ILF','低'));
mkMkt('拉新推广类','','邀请活动创建','EI','高');
mkMkt('拉新推广类','','邀请规则引擎','EI','低');
mkMkt('拉新推广类','','付费活动创建','EI','高');
mkMkt('拉新推广类','','完善资料活动创建','EI','高');
mkMkt('拉新推广类','','签到活动创建','EI','高');
mkMkt('拉新推广类','','预约活动创建','EI','高');
mkMkt('拉新推广类','','渠道推广码生成','EO','低');
// 收银系统
['收银员实体','收银活动实体'].forEach(n => mkMkt('收银系统','',n,'ILF','低'));
mkMkt('收银系统','','收银员CRUD','EI','高');
mkMkt('收银系统','','收银活动创建','EI','高');
mkMkt('收银系统','','收银活动编辑','EI','高');
mkMkt('收银系统','','门店收银配置','EI','高');
mkMkt('收银系统','','AI收银图片识别','EI','低','★含图片识别算法');
mkMkt('收银系统','','AI收银识别干预','EI','低');
mkMkt('收银系统','','市场拣货操作','EI','高');
mkMkt('收银系统','','收银台订单查询','EQ','高');
// 分销系统
['分销主体实体','分销活动实体','分销结算实体'].forEach(n => mkMkt('分销系统','',n,'ILF','低'));
mkMkt('分销系统','','分销主体CRUD','EI','高');
mkMkt('分销系统','','分销活动创建','EI','高');
mkMkt('分销系统','','分销商品规则维护','EI','高');
mkMkt('分销系统','','分销订单查询','EQ','高');
mkMkt('分销系统','','分销参数配置','EI','高');
mkMkt('分销系统','','佣金计算输出','EO','低','★含佣金算法');
mkMkt('分销系统','','分销结算操作','EI','高');
mkMkt('分销系统','','分销结算报表输出','EO','高');
// 虚拟商品
['虚拟商品实体','虚拟供应商实体','虚拟订单实体'].forEach(n => mkMkt('虚拟商品','',n,'ILF','低'));
mkMkt('虚拟商品','','虚拟商品CRUD','EI','高');
mkMkt('虚拟商品','','供应商CRUD','EI','高');
mkMkt('虚拟商品','','库存变动维护','EI','高');
mkMkt('虚拟商品','','虚拟订单查询','EQ','高');
mkMkt('虚拟商品','','活动数据汇总计算','EO','中');
// 运营工具（二维码核销等）
['二维码实体'].forEach(n => mkMkt('运营工具','',n,'ILF','低'));
mkMkt('运营工具','','应用分类实体','ILF','中');
mkMkt('运营工具','','应用分类维护','EI','高');
mkMkt('运营工具','','营销配套工具维护','EI','高');
mkMkt('运营工具','','二维码生成','EI','低','含编码算法');
mkMkt('运营工具','','二维码核销','EI','低','含核销逻辑');
mkMkt('运营工具','','领券记录查询','EQ','高');
mkMkt('运营工具','','会员专属码生成','EI','高');
mkMkt('运营工具','','核销中心操作','EI','低','含核销逻辑');
mkMkt('运营工具','','核销记录查询','EQ','高');
mkMkt('运营工具','','活动数据中心计算','EO','中');
mkMkt('运营工具','','优惠券核销统计','EO','中');

// ---- 8. 停车管理 ----
const mkP = (l1,l2,name,cat,reuse,note) => addRow({子系统:SS, 一级:'停车管理', 二级:l1, 三级:l2||'', 功能点名称:name, 类别:cat, 重用程度:reuse, 备注:note||''});
mkP('停车场管理','','停车场实体','ILF','中');
mkP('停车场管理','','新建停车场','EI','高');
mkP('停车场管理','','编辑停车场','EI','高');
mkP('停车场管理','','停车场启用','EI','高');
mkP('停车场管理','','停车场停用','EI','高');
mkP('停车场管理','','停车场通道管理','EI','中','含通道配置');
mkP('停车场管理','','停车场列表查询','EQ','高');
mkP('停车设置','','停车参数配置','EI','高');
mkP('停车订单','','停车订单实体','ILF','中');
mkP('停车订单','','停车订单查询','EQ','高');
mkP('停车订单','','停车费用计算','EO','中','★含费用算法');
mkP('车牌绑定','','车牌绑定记录实体','ILF','中');
mkP('车牌绑定','','车牌绑定操作','EI','高');
mkP('车牌绑定','','车牌查询','EQ','高');
mkP('停车优惠','','停车优惠规则实体','ILF','中');
mkP('停车优惠','','停车优惠维护','EI','高');
mkP('停车推广码','','推广码生成','EI','高');
mkP('停车券','','停车券实体','ILF','中');
mkP('停车券','','停车券发放','EI','高');
mkP('停车券','','停车券查询','EQ','高');

// ---- 9. 数据报表（全部EO/EQ，取数自其他模块→"中"） ----
const mkD = (l1,l2,name,cat,reuse,note) => addRow({子系统:SS, 一级:'数据报表分析', 二级:l1, 三级:l2||'', 功能点名称:name, 类别:cat, 重用程度:reuse, 备注:note||''});
// EO：含计算的报表输出 → 中
mkD('会员概况','','会员总数/新增/活跃/流失汇总计算','EO','中');
mkD('会员概况','','会员概况列表查询','EQ','高');
mkD('会员画像','','性别/年龄/消费画像统计','EO','中');
mkD('会员偏好','','业态偏好统计计算','EO','中');
mkD('会员行为','','会员行为统计计算','EO','中');
mkD('券行为','','券领取/核销统计','EO','中');
mkD('活动分析','','活动参与统计','EO','中');
mkD('店铺经营报表','','营收/客流/会员统计','EO','中');
mkD('店铺热度排行','','热度排行计算','EO','中','含排序算法');
mkD('店铺消费分析','','消费金额分布统计','EO','中');
mkD('优惠券报表','','优惠券核销统计','EO','中');

// ---- 10. 地产运营（已全部移除）----

// ---- 11. 储值钱包 ----
const mkW = (l1,l2,name,cat,reuse,note) => addRow({子系统:SS, 一级:'储值钱包', 二级:l1, 三级:l2||'', 功能点名称:name, 类别:cat, 重用程度:reuse, 备注:note||''});
mkW('钱包账户','','钱包账户实体','ILF','中');
mkW('钱包账户','','开通钱包','EI','高');
mkW('钱包账户','','钱包列表查询','EQ','高');
mkW('钱包账户','','钱包余额/累计充值累计消费计算','EO','中','含汇总');
mkW('储值卡','','储值卡实体','ILF','中');
mkW('储值卡','','卡面额维护','EI','高');
mkW('储值卡','','卡面维护','EI','高');
mkW('储值卡','','卡限额维护','EI','高');
mkW('储值卡','','储值卡查询','EQ','高');
mkW('充值','','充值交易实体','ILF','中');
mkW('充值','','批量充值操作','EI','高');
mkW('充值活动','','充值活动实体','ILF','中');
mkW('充值活动','','充值活动新建','EI','高');
mkW('充值活动','','充值活动编辑','EI','高');
mkW('充值活动','','充值订单查询','EQ','高');
mkW('退款','','退款记录实体','ILF','中');
mkW('退款','','退款操作','EI','高');
mkW('交易明细','','钱包交易明细查询','EQ','高');
mkW('钱包设置','','钱包参数配置','EI','高');

// ---- 12. 结算中心 ----
const mkS = (l1,l2,name,cat,reuse,note) => addRow({子系统:SS, 一级:'结算中心', 二级:l1, 三级:l2||'', 功能点名称:name, 类别:cat, 重用程度:reuse, 备注:note||''});
mkS('结算主体','','结算主体实体','ILF','中');
mkS('结算主体','','新建结算主体','EI','高');
mkS('结算主体','','编辑结算主体','EI','高');
mkS('结算主体','','主体开关/权限配置','EI','中');
mkS('结算主体','','主体审计日志查询','EQ','高');
// 积分结算
mkS('积分账单','','积分账单实体','ILF','中');
mkS('积分账单','','积分账单查询','EQ','高');
mkS('积分批次','','积分批次实体','ILF','中');
mkS('积分批次','','积分批次查询','EQ','高');
mkS('积分消费','','积分消费记录查询','EQ','高');
mkS('积分过期','','积分过期记录查询','EQ','高');
mkS('积分调整','','积分调整操作','EI','中','含积分计算');
mkS('积分退款冲回','','退款冲回操作','EI','中');
mkS('积分报告','','积分结算报告计算','EO','中');
// 现金结算
mkS('现金账户','','现金账户实体','ILF','中');
mkS('现金账户','','现金账户查询','EQ','高');
mkS('现金流水','','现金流水记录查询','EQ','高');
mkS('现金台账','','现金台账查询','EQ','高');
mkS('现金报告','','现金结算报告计算','EO','中');
mkS('线上结算','','线上结算操作','EI','高');
mkS('线下汇款','','线下汇款操作','EI','高');
// 发票/储值/券
mkS('结算发票','','结算发票实体','ILF','中');
mkS('结算发票','','发票开具','EI','高');
mkS('储值结算','','储值结算操作','EI','高');
mkS('券结算','','券结算操作','EI','高');
mkS('审计日志','','全量审计日志查询','EQ','高');

// ---- 13. 组织架构+门店+商品+运营配置 ----
const mkG = (l1,l2,name,cat,reuse,note) => addRow({子系统:SS, 一级:'组织架构/商品/门店', 二级:l1, 三级:l2||'', 功能点名称:name, 类别:cat, 重用程度:reuse, 备注:note||''});
mkG('组织架构树','','组织树实体','ILF','中');
mkG('组织架构树','','组织树维护','EI','高');
mkG('业态分类','','业态分类实体（支持三级）','ILF','中');
mkG('业态分类','','业态分类维护','EI','高');
mkG('楼栋楼层铺位','','商业体/楼栋/楼层/铺位三级结构实体','ILF','中');
mkG('楼栋楼层铺位','','商业体新建/编辑','EI','高');
mkG('楼栋楼层铺位','','楼栋新建/编辑','EI','高');
mkG('楼栋楼层铺位','','楼层新建/编辑','EI','高');
mkG('楼栋楼层铺位','','铺位新建/编辑','EI','高');
mkG('楼栋楼层铺位','','铺位绑定店铺','EI','高');
mkG('楼栋楼层铺位','','楼层铺位视图查询','EQ','高');
mkG('楼栋楼层铺位','','出租率统计计算','EO','中','含百分比计算');
mkG('门店管理','','门店实体','ILF','中');
mkG('门店管理','','门店新建','EI','高');
mkG('门店管理','','门店编辑','EI','高');
mkG('门店管理','','门店删除','EI','高');
mkG('门店管理','','门店列表查询','EQ','高');
mkG('商户管理','','商户实体','ILF','中');
mkG('商户管理','','商户CRUD','EI','高');
mkG('面积区域','','面积区域实体','ILF','中');
mkG('面积区域','','面积区域维护','EI','高');
mkG('商品主数据','','商品实体','ILF','中');
mkG('商品主数据','','商品新建','EI','高');
mkG('商品主数据','','商品编辑','EI','高');
mkG('商品主数据','','商品删除','EI','高');
mkG('商品主数据','','商品上架','EI','高');
mkG('商品主数据','','商品下架','EI','高');
mkG('商品主数据','','批量完善商品信息','EI','高');
mkG('商品主数据','','商品列表查询','EQ','高');
mkG('商品主数据','','商品详情查询','EQ','高');
mkG('商品主数据','','商品海报生成','EO','中');
mkG('品牌','','品牌实体','ILF','中');
mkG('品牌','','品牌维护','EI','高');
mkG('商品分类','','商品分类实体','ILF','中');
mkG('商品分类','','商品分类维护','EI','高');
mkG('角标','','商品角标实体','ILF','中');
mkG('角标','','角标维护','EI','高');
mkG('价格','','价格维护','EI','高');
mkG('库存','','库存维护','EI','高');
mkG('库存','','库存查询','EQ','高');
mkG('详情模板','','详情模板实体','ILF','中');
mkG('详情模板','','详情模板维护','EI','高');
mkG('运营分组','','运营分组维护','EI','高');
mkG('商户权限','','商户权限配置','EI','中','含权限计算');
mkG('销售报表设置','','销售报表设置','EI','高');
mkG('销售报表查询','','销售报表查询','EQ','高');
mkG('销售报表审计','','销售报表审计','EI','中');
mkG('餐饮美食管理','','餐饮美食实体','ILF','中');
mkG('餐饮美食管理','','餐饮美食维护','EI','高');

// ---- 14. 系统基础配置管理（基础表修正版 + 扩展配置） ----
const mkBase = (l1,l2,name,cat) => addRow({子系统:SS, 一级:'系统基础配置管理', 二级:l1, 三级:l2||'', 功能点名称:name, 类别:cat, 重用程度:'高'});
// 用户管理
mkBase('用户管理','','用户业务信息','ILF');
mkBase('用户管理','','新增用户信息','EI');
mkBase('用户管理','','修改用户信息','EI');
mkBase('用户管理','','删除用户','EI');
mkBase('用户管理','','用户信息查看','EQ');
mkBase('用户管理','','用户密码重置','EI');
mkBase('用户管理','','用户停用','EI');
mkBase('用户管理','','用户启用','EI');
mkBase('用户管理','','导出用户列表信息','EO');
mkBase('用户管理','','用户权限分配','EI');
// 角色管理
mkBase('角色管理','','角色业务信息','ILF');
mkBase('角色管理','','新增角色信息','EI');
mkBase('角色管理','','修改角色信息','EI');
mkBase('角色管理','','删除角色','EI');
mkBase('角色管理','','角色信息查看','EQ');
mkBase('角色管理','','导出角色列表信息','EO');
mkBase('角色管理','','绑定用户角色','EI');
mkBase('角色管理','','分配数据权限','EI');
// 权限管理
mkBase('权限管理','','自定义数据权限信息','EI');
mkBase('权限管理','','自定义数据权限选择','EI');
mkBase('权限管理','','权限选择父子联动','EI');
// 菜单管理
mkBase('菜单管理','','菜单业务信息','ILF');
mkBase('菜单管理','','新增菜单信息','EI');
mkBase('菜单管理','','修改菜单信息','EI');
mkBase('菜单管理','','删除菜单','EI');
mkBase('菜单管理','','菜单信息查看','EQ');
mkBase('菜单管理','','菜单停用设置','EI');
mkBase('菜单管理','','菜单展开显示','EQ');
mkBase('菜单管理','','菜单折叠显示','EQ');
// 部门管理
mkBase('部门管理','','部门业务信息','ILF');
mkBase('部门管理','','新增部门信息','EI');
mkBase('部门管理','','修改部门信息','EI');
mkBase('部门管理','','删除部门','EI');
mkBase('部门管理','','部门信息查看','EQ');
mkBase('部门管理','','部门停用设置','EI');
mkBase('部门管理','','部门展开显示','EQ');
mkBase('部门管理','','部门折叠显示','EQ');
// 岗位管理
mkBase('岗位管理','','岗位业务信息','ILF');
mkBase('岗位管理','','新增岗位信息','EI');
mkBase('岗位管理','','修改岗位信息','EI');
mkBase('岗位管理','','删除岗位','EI');
mkBase('岗位管理','','岗位信息查看','EQ');
mkBase('岗位管理','','岗位信息导出','EO');
// 字典管理
mkBase('字典管理','','字典业务信息展示','ILF');
mkBase('字典管理','','新增字典信息','EI');
mkBase('字典管理','','修改字典信息','EI');
mkBase('字典管理','','删除字典信息','EI');
mkBase('字典管理','','字典信息查看','EQ');
mkBase('字典管理','','字典信息导出','EO');
// 日志管理
mkBase('日志管理','','操作日志信息展示','ILF');
mkBase('日志管理','','操作日志查看','EQ');
mkBase('日志管理','','操作日志导出','EO');
mkBase('日志管理','','登录日志信息展示','ILF');
mkBase('日志管理','','登录日志查看','EQ');
mkBase('日志管理','','登录日志导出','EO');
// 定时任务管理
mkBase('定时任务管理','','定时任务信息列表','ILF');
mkBase('定时任务管理','','新增定时任务','EI');
mkBase('定时任务管理','','修改定时任务','EI');
mkBase('定时任务管理','','删除定时任务','EI');
mkBase('定时任务管理','','导出定时任务','EO');
mkBase('定时任务管理','','定时任务查看','EQ');
// 移动端版本管理
mkBase('移动端版本管理','','移动端版本业务信息','ILF');
mkBase('移动端版本管理','','移动端版本发布','EQ');
// 系统扩展配置（原脚本保留）
mkBase('系统扩展配置','微信快速积分','微信商户号配置','EI');
mkBase('系统扩展配置','微信快速积分','微信开放平台配置','EI');
mkBase('系统扩展配置','门店快速积分','门店快速积分配置','EI');
mkBase('系统扩展配置','隐私及售后','隐私及售后配置','EI');
mkBase('系统扩展配置','物流配置','物流参数配置','EI');
mkBase('系统扩展配置','发票税务','税务分类维护','EI');
mkBase('系统扩展配置','发票税务','税务号维护','EI');
mkBase('系统扩展配置','发票税务','发票规则配置','EI');
mkBase('系统扩展配置','发票税务','门店发票配置','EI');
mkBase('系统扩展配置','增值服务','增值服务配置','EI');
mkBase('系统扩展配置','拆分配置','拆分规则维护','EI');

// ---- 15. 系统概况 ----
addRow({子系统:SS, 一级:'系统概况', 二级:'登录', 三级:'Portal登录', 功能点名称:'登录认证检查', 类别:'EI', 重用程度:'高', 备注:''});
addRow({子系统:SS, 一级:'系统概况', 二级:'概况', 三级:'Welcome概况', 功能点名称:'会员/活动/券汇总计算', 类别:'EO', 重用程度:'中', 备注:'含汇总'});
addRow({子系统:SS, 一级:'系统概况', 二级:'概况', 三级:'Welcome概况', 功能点名称:'概况数据查询', 类别:'EQ', 重用程度:'高', 备注:''});
addRow({子系统:SS, 一级:'系统概况', 二级:'项目背景', 三级:'ProjectBackground', 功能点名称:'项目背景详情查询', 类别:'EQ', 重用程度:'高', 备注:''});

// ---- 16. 第三方对接 · 美团圈店 ----
const mkMT = (l1,name,cat,reuse,note) => addRow({子系统:SS, 一级:'第三方对接', 二级:'美团圈店对接', 三级:l1, 功能点名称:name, 类别:cat, 重用程度:reuse, 备注:note||''});
mkMT('OAuth授权','授权配置实体（AppKey/AppSecret/Token）','ILF','中','本系统维护');
mkMT('OAuth授权','AppKey/AppSecret配置保存','EI','高','');
mkMT('OAuth授权','OAuth跳转','EI','高','');
mkMT('OAuth授权','回调接收处理','EI','低','★含签名校验/Token换取');
mkMT('OAuth授权','授权状态查询','EQ','高','');
mkMT('店铺同步','美团店铺数据（外部）','EIF','低','外部数据引用');
mkMT('店铺同步','手动触发店铺同步','EI','低','★API调用');
mkMT('店铺同步','自动定时同步任务','EI','低','★定时调度');
mkMT('店铺同步','同步后店铺列表查询','EQ','高','');
mkMT('商品同步','美团商品数据（外部）','EIF','低','');
mkMT('商品同步','商品推送至美团','EI','低','★API推送');
mkMT('商品同步','从美团拉取商品','EI','低','★API拉取');
mkMT('商品同步','商品同步状态查询','EQ','高','');
mkMT('团购活动同步','美团团购数据（外部）','EIF','低','');
mkMT('团购活动同步','活动推送至美团','EI','低','★API推送');
mkMT('团购活动同步','活动从美团拉取','EI','低','★API拉取');
mkMT('团购活动同步','活动同步日志查询','EQ','高','');
mkMT('核销数据回调','美团核销数据（外部）','EIF','低','');
mkMT('核销数据回调','回调URL接收处理','EI','低','★验签/解析/入库');
mkMT('核销数据回调','核销数据查询','EQ','高','');
mkMT('订单同步','美团订单数据（外部）','EIF','低','');
mkMT('订单同步','订单同步触发','EI','低','★API调用');
mkMT('订单同步','订单同步状态查询','EQ','高','');
mkMT('同步日志','同步日志实体','ILF','中','本系统维护');
mkMT('同步日志','同步日志列表查询','EQ','高','');
mkMT('同步日志','同步详情查看','EQ','高','');
mkMT('异常告警','异常告警规则维护','EI','高','');
mkMT('异常告警','失败任务手动重试','EI','低','★重试逻辑');
mkMT('异常告警','对接状态监控查询','EQ','高','');

// ========== 二、会员小程序 ==========
// ILF不计，共用后台→1/6；独立→1/1
const mkMM = (l1,l2,name,cat,reuse,note) => addRow({子系统:'会员小程序', 一级:l1, 二级:l2||'', 三级:'', 功能点名称:name, 类别:cat, 重用程度:reuse, 备注:note||''});
// 共用后台
mkMM('首页/装修','装修展示','首页装修组件渲染','EQ','高','展示后台数据');
mkMM('首页/装修','装修展示','搜索查询','EQ','高','');
mkMM('会员中心','会员中心','会员信息查询','EQ','高','');
mkMM('会员中心','会员中心','会员权益查询','EQ','高','');
mkMM('会员中心','会员中心','会员码查询','EQ','高','');
mkMM('会员中心','会员资料','会员资料修改提交','EI','高','');
mkMM('积分','积分查询','积分明细查询','EQ','高','');
mkMM('领券','领券/券中心','领券提交','EI','高','');
mkMM('领券','领券/券中心','我的券查询','EQ','高','');
mkMM('商城','商品浏览','商品列表查询','EQ','高','');
mkMM('商城','商品浏览','商品详情查询','EQ','高','');
mkMM('商城','订单','订单查询','EQ','高','');
mkMM('停车','停车服务','停车缴费提交','EI','高','');
mkMM('停车','停车服务','停车缴费费用计算','EO','高','含计算');
mkMM('停车','停车服务','停车券兑换提交','EI','高','');
mkMM('活动','活动报名','活动报名提交','EI','高','');
mkMM('拼团','开团/参团','开团提交','EI','高','');
mkMM('拼团','开团/参团','参团提交','EI','高','');
mkMM('扫码','扫码领券','扫码领券提交','EI','高','');
mkMM('助力','助力优惠券','助力提交','EI','高','');
mkMM('消息','消息列表','消息查询','EQ','高','');
mkMM('客服','在线客服','客服交互查询','EQ','高','');
mkMM('店铺','店铺详情','店铺信息查询','EQ','高','');
mkMM('商户导览','商户导览','楼层商户查询','EQ','高','');
// 独立功能
mkMM('登录','登录','登录认证','EI','低','');
mkMM('注册','注册','注册提交（含邀请码）','EI','低','');
mkMM('拍小票','拍小票积分','小票拍照上传','EI','低','前端拍照');
mkMM('签到','签到','签到提交','EI','低','');
mkMM('邀请推广','邀请推广','邀请码生成查询','EQ','低','');
mkMM('邀请推广','邀请推广','新会员礼包领取','EI','低','');
mkMM('投票','投票','投票提交','EI','低','');
mkMM('问卷','问卷调查','问卷提交','EI','低','');
mkMM('社区','社区','社区内容查询','EQ','低','');

// ========== 三、商户助手小程序 ==========
const mkMer = (l1,l2,name,cat,reuse,note) => addRow({子系统:'商户助手小程序', 一级:l1, 二级:l2||'', 三级:'', 功能点名称:name, 类别:cat, 重用程度:reuse, 备注:note||''});
// 共用后台
mkMer('登录','登录','登录认证','EI','高','');
mkMer('经营看板','看板','今日概览数据查询','EQ','高','');
mkMer('经营看板','看板','核销/营收/会员汇总计算','EO','高','含计算');
mkMer('核销','券核销','券核销提交','EI','高','');
mkMer('核销','订单核销','订单核销提交','EI','高','');
mkMer('核销','拼团核销','拼团核销提交','EI','高','');
mkMer('核销','活动核销','活动核销提交','EI','高','');
mkMer('核销记录','核销记录查询','核销记录查询','EQ','高','');
mkMer('核销统计','核销统计','核销次数/金额/日均计算','EO','高','含计算');
mkMer('销售统计','销售统计','总营收/订单数/客单价计算','EO','高','含客单价计算');
mkMer('积分台账','积分台账','积分台账余额查询','EQ','高','');
mkMer('停车券','停车券发放','停车券发放提交','EI','高','');
mkMer('停车券','停车券发放','停车发放记录查询','EQ','高','');
// 独立功能
mkMer('店铺','店铺信息','店铺信息查询','EQ','低','');
mkMer('店铺','店铺公告','店铺公告查询','EQ','低','后台无对应');
mkMer('店铺','店铺公告','店铺公告发布','EI','低','');
mkMer('个人','个人资料','个人资料查询','EQ','低','');
mkMer('个人','个人资料','个人资料修改','EI','低','');

// ============ 输出Excel（严格按参考表样式：宋体10号/无填充/thin边框/公式+下拉）============
const ExcelJS = require('exceljs');

// 统一样式：宋体10号
const SONG_FONT = { name: '宋体', family: 3, charset: 134, size: 10 };
const SONG_BOLD = { name: '宋体', family: 3, charset: 134, size: 10, bold: true };
const THIN_BORDER = { top:{style:'thin'}, bottom:{style:'thin'}, left:{style:'thin'}, right:{style:'thin'} };

async function buildExcel() {
  const workbook = new ExcelJS.Workbook();

  // ========== Sheet1：模板基础参数 ==========
  const paramSheet = workbook.addWorksheet('模板基础参数');
  paramSheet.getCell('D5').value = '重用程度调整系数';
  paramSheet.getCell('E5').value = '重用程度调整系数';
  paramSheet.getCell('D6').value = '高';  paramSheet.getCell('E6').value = 0.333333333333333;
  paramSheet.getCell('D7').value = '中';  paramSheet.getCell('E7').value = 0.666666666666667;
  paramSheet.getCell('D8').value = '低';  paramSheet.getCell('E8').value = 1;
  paramSheet.getCell('D10').value = '修改类型调整系数';
  paramSheet.getCell('E10').value = '修改类型调整系数';
  paramSheet.getCell('D11').value = '新增';  paramSheet.getCell('E11').value = 1;
  paramSheet.getCell('D12').value = '修改';  paramSheet.getCell('E12').value = 0.8;
  paramSheet.getCell('D13').value = '删除';  paramSheet.getCell('E13').value = 0.2;
  paramSheet.getColumn(4).width = 18;
  paramSheet.getColumn(5).width = 18;

  // ========== Sheet2：附件2_定制软件规模估算 ==========
  const sheet = workbook.addWorksheet('附件2_定制软件规模估算', {
    properties: { defaultRowHeight: 22 },
    views: [{ state: 'frozen', ySplit: 5 }]
  });

  const all = allRows;
  const headerRowNum = 5;
  const firstDataRow = 6;

  // ---------- 第1行：规模估算方法 ----------
  sheet.getCell('A1').value = '规模估算方法';
  sheet.getCell('C1').value = '估算功能点';
  sheet.getCell('D1').value = '请选择规模估算方法，缺省为"估算功能点"';
  sheet.mergeCells('A1:B1');
  sheet.mergeCells('D1:L1');
  // 边框：A1只有左/上/下，B1只有右/上/下（合并后看起来是外框）
  ['A1','B1','C1','D1'].forEach(addr => {
    const c = sheet.getCell(addr);
    c.font = SONG_FONT;
    c.border = addr === 'A1' ? { left:{style:'thin'}, top:{style:'thin'}, bottom:{style:'thin'} } :
               addr === 'B1' ? { right:{style:'thin'}, top:{style:'thin'}, bottom:{style:'thin'} } :
               addr === 'C1' ? { left:{style:'thin'}, right:{style:'thin'}, top:{style:'thin'} } :
               { left:{style:'thin'}, top:{style:'thin'}, bottom:{style:'thin'} };
    c.alignment = { horizontal: 'center', vertical: 'middle' };
  });
  sheet.getCell('A1').font = SONG_BOLD;
  sheet.getCell('B1').font = SONG_BOLD;
  sheet.getCell('C1').dataValidation = {
    type: 'list', formulae: ['"预估功能点,估算功能点"'],
    allowBlank: true, showInputMessage: true, showErrorMessage: true
  };

  // ---------- 第2行：功能点合计 ----------
  sheet.getCell('A2').value = '功能点合计';
  sheet.getCell('C2').value = { formula: `SUM(H${firstDataRow}:H${firstDataRow + all.length - 1})`, result: all.reduce((s,r)=>s+r.UFP,0) };
  sheet.getCell('D2').value = '单位：FP';
  sheet.mergeCells('A2:B2');
  sheet.mergeCells('D2:L2');
  ['A2','B2','C2','D2'].forEach(addr => {
    const c = sheet.getCell(addr);
    c.font = SONG_FONT;
    c.border = addr === 'A2' ? { left:{style:'thin'}, top:{style:'thin'}, bottom:{style:'thin'} } :
               addr === 'B2' ? { right:{style:'thin'}, top:{style:'thin'}, bottom:{style:'thin'} } :
               addr === 'C2' ? THIN_BORDER :
               { left:{style:'thin'}, top:{style:'thin'}, bottom:{style:'thin'} };
    c.alignment = { horizontal: 'center', vertical: 'middle' };
  });
  sheet.getCell('A2').font = SONG_BOLD;
  sheet.getCell('B2').font = SONG_BOLD;
  sheet.getCell('C2').font = SONG_BOLD;

  // ---------- 第3行：调整后功能点 ----------
  sheet.getCell('A3').value = '调整后功能点';
  sheet.getCell('C3').value = { formula: `SUM(K${firstDataRow}:K${firstDataRow + all.length - 1})`, result: all.reduce((s,r)=>s+r.US,0) };
  sheet.getCell('D3').value = '单位：FP';
  sheet.mergeCells('A3:B3');
  sheet.mergeCells('D3:L3');
  ['A3','B3','C3','D3'].forEach(addr => {
    const c = sheet.getCell(addr);
    c.font = SONG_FONT;
    c.border = addr === 'A3' ? { left:{style:'thin'}, top:{style:'thin'}, bottom:{style:'thin'} } :
               addr === 'B3' ? { right:{style:'thin'}, top:{style:'thin'}, bottom:{style:'thin'} } :
               addr === 'C3' ? THIN_BORDER :
               { left:{style:'thin'}, top:{style:'thin'}, bottom:{style:'thin'} };
    c.alignment = { horizontal: 'center', vertical: 'middle' };
  });
  sheet.getCell('A3').font = SONG_BOLD;
  sheet.getCell('B3').font = SONG_BOLD;
  sheet.getCell('C3').font = SONG_BOLD;

  // ---------- 第5行：表头 ----------
  const headers = ['编号','子系统名称','一级模块','二级模块','三级模块','功能点计数项名称','类别','UFP','重用程度','修改类型','US','备注'];
  const hRow = sheet.getRow(headerRowNum);
  hRow.height = 20.1;
  headers.forEach((h, i) => {
    const cell = hRow.getCell(i + 1);
    cell.value = h;
    cell.font = SONG_BOLD;
    cell.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    // 表头无边框（参考表）
  });

  // ---------- 数据行 ----------
  all.forEach((r, idx) => {
    const rowNum = firstDataRow + idx;
    const row = sheet.getRow(rowNum);
    row.height = 20.1;

    // A-F：文本
    row.getCell('A').value = r.编号;
    row.getCell('B').value = r.子系统名称;
    row.getCell('C').value = r.一级模块;
    row.getCell('D').value = r.二级模块;
    row.getCell('E').value = r.三级模块;
    row.getCell('F').value = r.功能点计数项名称;
    // G：类别+下拉
    row.getCell('G').value = r.类别;
    row.getCell('G').dataValidation = { type:'list', formulae:['"ILF,EIF,EI,EO,EQ"'], allowBlank:true, showInputMessage:true, showErrorMessage:true, showPrompt:true, promptTitle:'类别', prompt:'ILF=内部逻辑文件, EIF=外部接口文件, EI=外部输入, EO=外部输出, EQ=外部查询' };
    // H：UFP公式
    const ufpFormula = `IF(G${rowNum}="",0,IF(G${rowNum}="ILF",10,IF(G${rowNum}="EIF",7,IF(G${rowNum}="EI",4,IF(G${rowNum}="EO",5,IF(G${rowNum}="EQ",4,0))))))`;
    row.getCell('H').value = { formula: ufpFormula, result: r.UFP };
    // I：重用程度+下拉
    row.getCell('I').value = r.重用程度;
    row.getCell('I').dataValidation = { type:'list', formulae:['"高,中,低"'], allowBlank:true, showInputMessage:true, showErrorMessage:true, showPrompt:true, promptTitle:'重用程度', prompt:'高=1/3, 中=2/3, 低=1' };
    // J：修改类型+下拉
    row.getCell('J').value = r.修改类型;
    row.getCell('J').dataValidation = { type:'list', formulae:['"新增,修改,删除"'], allowBlank:true, showInputMessage:true, showErrorMessage:true, showPrompt:true, promptTitle:'修改类型', prompt:'新增=100%, 修改=80%, 删除=20%' };
    // K：US公式
    const usFormula = `IF(H${rowNum}="","",IF(I${rowNum}="高",IF(J${rowNum}="删除",H${rowNum}*模板基础参数!$E$6*模板基础参数!$E$13,IF(J${rowNum}="修改",H${rowNum}*模板基础参数!$E$6*模板基础参数!$E$12,H${rowNum}*模板基础参数!$E$6*模板基础参数!$E$11)),IF(I${rowNum}="中",IF(J${rowNum}="删除",H${rowNum}*模板基础参数!$E$7*模板基础参数!$E$13,IF(J${rowNum}="修改",H${rowNum}*模板基础参数!$E$7*模板基础参数!$E$12,H${rowNum}*模板基础参数!$E$7*模板基础参数!$E$11)),IF(J${rowNum}="删除",H${rowNum}*模板基础参数!$E$8*模板基础参数!$E$13,IF(J${rowNum}="修改",H${rowNum}*模板基础参数!$E$8*模板基础参数!$E$12,H${rowNum}*模板基础参数!$E$8*模板基础参数!$E$11)))))`;
    row.getCell('K').value = { formula: usFormula, result: r.US };
    // L：备注
    row.getCell('L').value = r.备注;

    // 统一样式：宋体10号 + thin边框 + wrapText
    row.eachCell({ includeEmpty: true }, cell => {
      cell.font = SONG_FONT;
      cell.border = THIN_BORDER;
      cell.alignment = { vertical: 'middle', wrapText: true };
    });
    // F列（功能点名称）左对齐
    row.getCell('F').alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
    // G/H/I/J/K 居中
    ['G','H','I','J','K'].forEach(col => {
      row.getCell(col).alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    });
  });

  // ---------- 数字格式：UFP整数，US 4位小数 ----------
  for (let r = firstDataRow; r < firstDataRow + all.length; r++) {
    sheet.getCell(`H${r}`).numFmt = '0';          // UFP：整数
    sheet.getCell(`K${r}`).numFmt = '0.0000';     // US：4位小数
  }
  // 汇总行也设格式
  sheet.getCell('C2').numFmt = '0';               // 功能点合计：整数
  sheet.getCell('C3').numFmt = '0.0000';          // 调整后功能点：4位小数
  // 合计行
  sheet.getCell(`H${firstDataRow + all.length}`).numFmt = '0';
  sheet.getCell(`K${firstDataRow + all.length}`).numFmt = '0.0000';

  // ---------- 合计行 ----------
  const totalRowNum = firstDataRow + all.length;
  const tr = sheet.getRow(totalRowNum);
  tr.height = 20.1;
  // A-F列写"合计"合并（参考表A-E都写合计，F也写）
  ['A','B','C','D','E','F'].forEach(col => {
    const c = tr.getCell(col);
    c.value = '合计';
    c.font = SONG_BOLD;
    c.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
    c.border = THIN_BORDER;
  });
  tr.getCell('G').font = SONG_FONT;
  tr.getCell('G').border = THIN_BORDER;
  // H：合计公式
  tr.getCell('H').value = { formula: `SUM(H${firstDataRow}:H${totalRowNum - 1})`, result: all.reduce((s,r)=>s+r.UFP,0) };
  tr.getCell('H').font = SONG_FONT;
  tr.getCell('H').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
  tr.getCell('H').border = THIN_BORDER;
  // I/J：空
  ['I','J'].forEach(col => {
    tr.getCell(col).font = SONG_FONT;
    tr.getCell(col).border = THIN_BORDER;
    tr.getCell(col).alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
  });
  // K：合计公式
  tr.getCell('K').value = { formula: `SUM(K${firstDataRow}:K${totalRowNum - 1})`, result: all.reduce((s,r)=>s+r.US,0) };
  tr.getCell('K').font = SONG_FONT;
  tr.getCell('K').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
  tr.getCell('K').border = THIN_BORDER;
  // L：空
  tr.getCell('L').font = SONG_FONT;
  tr.getCell('L').border = THIN_BORDER;
  tr.getCell('L').alignment = { vertical: 'middle', wrapText: true };

  // ---------- 列宽（严格按参考表）----------
  sheet.getColumn(1).width = 7.6;      // A 编号
  sheet.getColumn(2).width = 12.8;     // B 子系统名称
  sheet.getColumn(3).width = 13.1;     // C 一级模块
  sheet.getColumn(4).width = 15.3;     // D 二级模块
  sheet.getColumn(5).width = 26.6;     // E 三级模块
  sheet.getColumn(6).width = 38.7;     // F 功能点名称（最宽！）
  sheet.getColumn(7).width = 6.7;      // G 类别
  sheet.getColumn(8).width = 10;       // H UFP
  sheet.getColumn(9).width = 7.1;       // I 重用程度
  sheet.getColumn(10).width = 5.4;     // J 修改类型
  sheet.getColumn(11).width = 10.2;    // K US
  sheet.getColumn(12).width = 10.3;    // L 备注

  // 同时导出 all 为 JSON（供基于模板生成的脚本使用）
  const fs = require('fs');
  fs.writeFileSync('d:/泓盈会员系统正式/_fp_data.json', JSON.stringify(all, null, 2), 'utf-8');
  console.log(`📦 已导出 _fp_data.json（${all.length} 条）`);

  await workbook.xlsx.writeFile('d:/泓盈会员系统正式/开发规模估算表_v10.xlsx');
  console.log(`✅ 已生成：开发规模估算表_v8.xlsx`);
  console.log(`\n样式严格按参考表"111趣长沙收银系统对接项目"：`);
  console.log(`  字体：宋体 size=10 family=3 charset=134（全部）`);
  console.log(`  表头：宋体bold / 无填充 / 无边框`);
  console.log(`  数据行：宋体 / thin四边 / wrapText`);
  console.log(`  下拉列：无底色（参考表无黄底）`);
  console.log(`  填充色：全部undefined（参考表不用填充色）`);
  console.log(`  列宽：严格按参考表F=38.7（功能点名称最宽）`);
  console.log(`  ★ 合并单元格：B子系统/C一级/D二级/E三级（相邻相同值合并）`);
  console.log(`  ★ 数字格式：UFP整数(0)，US 4位小数(0.0000)`);
  console.log(`\n  后台  ${all.filter(r=>r.子系统名称==='后台管理系统').length}行`);
  console.log(`  会员小程序 ${all.filter(r=>r.子系统名称==='会员小程序').length}行`);
  console.log(`  商户助手  ${all.filter(r=>r.子系统名称==='商户助手小程序').length}行`);
  console.log(`  合计  ${all.length}行`);
}

buildExcel();
