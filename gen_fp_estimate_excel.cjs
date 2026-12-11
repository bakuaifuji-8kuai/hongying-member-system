// 泓盈商业体项目 · 功能点测算脚本（输出Excel）
const XLSX = require('xlsx');
const fs = require('fs');

const PARAMS = {
  scaleFactor: 1.21,
  categoryFactor: 1.0,
  qualityFactor: 1.10,
  secureFactor: 1.05,
  productivity: 7.01,
  hoursPerMonth: 174,
  unitPrice: 1.8,
};

const REUSE = { HIGH: 1/3, MID: 2/3, LOW: 1.0, MOBILE_HIGH: 1/6, MOBILE_INDEP: 1.0 };

function calcUFP(ilf, eif, ei, eo, eq) {
  return 10 * ilf + 7 * eif + 4 * ei + 5 * eo + 4 * eq;
}

function reuseLabel(v, isMobile) {
  if (isMobile) return v === REUSE.MOBILE_HIGH ? '1/6(高重用)' : '1/1(独立)';
  if (v === REUSE.HIGH) return '1/3(高重用)';
  if (v === REUSE.MID) return '2/3(中重用)';
  if (v === REUSE.LOW) return '1/1(低重用)';
  return '';
}

const BACKEND_MODULES = [
  { no:1, name:'系统欢迎/概况/登录', files:3, desc:'Portal登录页 + Welcome概况页 + ProjectBackground',
    ilf:0,eif:0,ei:0,eo:1,eq:2, reuse:REUSE.MID, note:'概况含汇总计算→EO' },
  { no:2, name:'小程序装修', files:15, desc:'装修模板/导航/色系/搜索/分享/广告/消息/门店导览/群',
    ilf:8,eif:0,ei:14,eo:2,eq:15, reuse:REUSE.MID, note:'全配置型模块' },
  { no:3, name:'会员运营', files:38, desc:'会员档案/会员卡/积分/成长值/标签/黑名单/渠道码/裂变码/欢迎语/事件/合并',
    ilf:12,eif:0,ei:15,eo:3,eq:18, reuse:REUSE.MID, note:'核心会员数据维护' },
  { no:4, name:'订单', files:19, desc:'销售/售后/优惠券销售/优惠券包/商城/市场订单 + 发票/设置',
    ilf:7,eif:0,ei:12,eo:4,eq:10, reuse:REUSE.MID, note:'全订单类型CRUD+发货/审核/退款' },
  { no:5, name:'拍小票积分', files:6, desc:'AI范围/规则/干预 + 审核设置 + 审核/积分计算',
    ilf:3,eif:0,ei:4,eo:1,eq:2, reuse:REUSE.MID, note:'AI识别+人工审核+积分计算' },
  { no:6, name:'快速积分', files:7, desc:'微信/支付宝快速积分/卡模板/推广/交易/授权',
    ilf:3,eif:0,ei:4,eo:1,eq:4, reuse:REUSE.MID, note:'第三方支付对接' },
  { no:7, name:'积分商城', files:6, desc:'积分商品(3类型)/积分订单/商城设置/商城装修',
    ilf:4,eif:0,ei:6,eo:1,eq:4, reuse:REUSE.MID, note:'积分兑换全流程' },
  { no:8, name:'营销活动运营', files:56, desc:'28种活动：优惠券8种+促销10种+拉新7种+收银6种+分销8种+虚拟商品',
    ilf:28,eif:0,ei:42,eo:28,eq:56, reuse:REUSE.LOW, note:'★定制度最高，含AI收银/抖音拼团→1.0' },
  { no:9, name:'运营工具', files:15, desc:'应用中心/二维码/核销/预警/SMS/自动化/引导/素材/审核',
    ilf:9,eif:0,ei:8,eo:3,eq:12, reuse:REUSE.MID, note:'平台运营工具集合' },
  { no:10, name:'停车管理', files:8, desc:'停车场/设置/订单/车牌/优惠/推广码/券',
    ilf:6,eif:0,ei:6,eo:1,eq:6, reuse:REUSE.MID, note:'停车全链路' },
  { no:11, name:'数据报表分析', files:10, desc:'会员概况/画像/偏好/行为/券行为/活动/店铺报表/热度/消费分析/券报表',
    ilf:0,eif:0,ei:0,eo:10,eq:10, reuse:REUSE.MID, note:'★本模块不维护数据→ILF=0，全部带SUM/AVG/COUNT计算' },
  { no:12, name:'地产运营', files:5, desc:'楼盘(含封面COS直传)/业主名单/业主认证/地产活动审核',
    ilf:4,eif:0,ei:4,eo:0,eq:5, reuse:REUSE.MID, note:'地产专属模块' },
  { no:13, name:'储值钱包', files:12, desc:'钱包账户/储值卡(面额/卡面/限额)/批量充值/充值活动/订单/退款',
    ilf:8,eif:0,ei:8,eo:2,eq:7, reuse:REUSE.MID, note:'储值消费全链路' },
  { no:14, name:'结算中心', files:22, desc:'结算主体/用户/开关/积分账单批次消费过期/积分调整退款/现金账户流水台账报告/线上线下结算/发票/储值券结算/审计',
    ilf:15,eif:0,ei:8,eo:4,eq:16, reuse:REUSE.MID, note:'多商业体多主体分账' },
  { no:15, name:'组织架构+门店+商品+运营配置', files:33, desc:'组织树/楼栋楼层铺位(三级+出租率)/业态分类(三级)/商户/门店/面积区域/商品主数据/品牌/分类/角标/模板/餐饮/运营分组/商户权限/销售报表',
    ilf:14,eif:0,ei:14,eo:2,eq:12, reuse:REUSE.MID, note:'★基础主数据模块' },
  { no:16, name:'系统设置（通用）', files:23, desc:'员工/角色/日志/微信支付宝配置/门店快速积分/隐私/物流/发票/税务/账号/工单/增值服务/拆分/订单/引导',
    ilf:12,eif:0,ei:10,eo:0,eq:12, reuse:REUSE.HIGH, note:'★通用基础模块→1/3' },
];

const MINI_MEMBER = [
  { no:1,name:'首页/装修展示',pages:3,shared:true, ei:0,eo:0,eq:3, note:'展示后台装修数据' },
  { no:2,name:'登录/注册',pages:2,shared:false, ei:2,eo:0,eq:0, note:'注册独立流程' },
  { no:3,name:'会员中心',pages:5,shared:true, ei:1,eo:0,eq:4, note:'资料修改后台也有' },
  { no:4,name:'领券/券中心',pages:2,shared:true, ei:1,eo:0,eq:2, note:'领券提交' },
  { no:5,name:'积分商城浏览',pages:2,shared:true, ei:0,eo:0,eq:3, note:'商品+订单查询' },
  { no:6,name:'停车服务',pages:4,shared:true, ei:1,eo:0,eq:2, note:'缴费含费用计算' },
  { no:7,name:'拍小票/签到',pages:2,shared:false, ei:2,eo:0,eq:0, note:'前端拍照上传→独立' },
  { no:8,name:'活动/报名/拼团',pages:2,shared:true, ei:3,eo:0,eq:0, note:'报名+开团+参团' },
  { no:9,name:'扫码领券/助力',pages:2,shared:true, ei:2,eo:0,eq:0, note:'扫码+助力' },
  { no:10,name:'邀请推广/新会员礼包',pages:2,shared:false, ei:2,eo:0,eq:0, note:'小程序端独立' },
  { no:11,name:'投票/问卷',pages:2,shared:false, ei:2,eo:0,eq:0, note:'独立功能' },
  { no:12,name:'购房/楼盘/预约',pages:3,shared:true, ei:1,eo:0,eq:3, note:'预约看房提交' },
  { no:13,name:'房贷计算器',pages:1,shared:false, ei:0,eo:1,eq:0, note:'★后台没有→独立EO' },
  { no:14,name:'业主认证/日常打卡',pages:2,shared:false, ei:2,eo:0,eq:0, note:'小程序端独立' },
  { no:15,name:'租房/店铺/社区/客服/消息',pages:6,shared:false, ei:0,eo:0,eq:6, note:'浏览类' },
];

const MINI_MERCHANT = [
  { no:1,name:'登录',pages:1,shared:true, ei:1,eo:0,eq:0, note:'后台有' },
  { no:2,name:'经营看板',pages:1,shared:true, ei:0,eo:1,eq:1, note:'汇总核销/营收/会员' },
  { no:3,name:'核销操作(4种)',pages:4,shared:true, ei:4,eo:0,eq:0, note:'券/订单/拼团/活动核销' },
  { no:4,name:'核销记录与统计',pages:2,shared:true, ei:0,eo:1,eq:1, note:'统计含计算' },
  { no:5,name:'销售统计',pages:1,shared:true, ei:0,eo:1,eq:0, note:'客单价计算' },
  { no:6,name:'积分台账',pages:1,shared:true, ei:0,eo:0,eq:1, note:'台账余额查询' },
  { no:7,name:'停车券发放/记录',pages:2,shared:true, ei:1,eo:0,eq:1, note:'发放+记录' },
  { no:8,name:'店铺信息/公告/个人',pages:3,shared:false, ei:1,eo:0,eq:2, note:'店铺公告→独立' },
];

function reuseLabel(v, isMobile) {
  if (isMobile) return v === REUSE.MOBILE_HIGH ? '1/6(高重用)' : '1/1(独立)';
  if (v === REUSE.HIGH) return '1/3(高重用)';
  if (v === REUSE.MID) return '2/3(中重用)';
  if (v === REUSE.LOW) return '1/1(低重用)';
  return '';
}

function computeModuleRow(m, isMobile) {
  let ilf, eif, ei, eo, eq, _reuseLabel, ufp, adjFp;
  if (!isMobile) {
    ilf=m.ilf; eif=m.eif; ei=m.ei; eo=m.eo; eq=m.eq;
    ufp = calcUFP(ilf,eif,ei,eo,eq);
    adjFp = Math.round(ufp * m.reuse);
    _reuseLabel = reuseLabel(m.reuse, false);
  } else {
    ilf=0; eif=0; ei=m.ei; eo=m.eo; eq=m.eq;
    if (m.shared) {
      const eiC=ei*REUSE.MOBILE_HIGH, eoC=eo*REUSE.MOBILE_HIGH, eqC=eq*REUSE.MOBILE_HIGH;
      ufp = Math.round(calcUFP(0,0,eiC,eoC,eqC));
      _reuseLabel = reuseLabel(REUSE.MOBILE_HIGH, true);
    } else {
      ufp = calcUFP(0,0,ei,eo,eq);
      _reuseLabel = reuseLabel(REUSE.MOBILE_INDEP, true);
    }
    adjFp = ufp;
  }
  return { ilf,eif,ei,eo,eq,ufp,adjFp,reuseLabel:_reuseLabel };
}

// ============ 构建Excel ============
const workbook = XLSX.utils.book_new();

// Sheet1: 测算说明
const sheet1Data = [
  ['泓盈商业体项目 · 开发规模估算表'],
  ['按《长财评综〔2023〕12号 长沙市财政评审中心政府投资信息化项目评审指南》'],
  ['采用 NESMA 估算功能点法'],
  [],
  ['【评审指南参数取值】'],
  ['参数', '取值', '说明'],
  ['规模调整因子', PARAMS.scaleFactor, '可研达初设深度，按概预算阶段'],
  ['软件类别调整因子', PARAMS.categoryFactor, '主体为业务处理系统'],
  ['质量特性调整系数', PARAMS.qualityFactor, '(性能效率+兼容性+可靠性+安全性)×0.025+1'],
  ['信创调整系数', PARAMS.secureFactor, '政府项目信创要求'],
  ['基准生产率', PARAMS.productivity + ' 人时/FP', '2022年全行业P50'],
  ['人月折算系数', PARAMS.hoursPerMonth + ' 人时', '21.75天/月 × 8小时/天'],
  ['长沙地区开发人月费用单价', PARAMS.unitPrice + ' 万元', '含直接人力成本、间接成本、利润及税费'],
  [],
  ['【重用系数规则】'],
  ['模块类型', '重用系数', '说明'],
  ['通用基础模块', '1/3（高重用）', '员工/角色/权限/日志/设置等'],
  ['常规业务模块', '2/3（中重用）', 'CRUD/流程管理/配置类'],
  ['高度定制化模块', '1/1（低重用）', '营销活动/算法/AI收银等'],
  ['移动终端（与后台共用）', 'ILF不计 + 事务1/6', '数据功能不重复计取，事务功能按高重用1/6'],
  ['移动终端（独立）', '1/1', '后台无对应完整功能'],
  [],
  ['【NESMA功能点计数公式】'],
  ['UFP = 10×ILF + 7×EIF + 4×EI + 5×EO + 4×EQ'],
  ['ILF：内部逻辑文件（系统内维护的数据实体）'],
  ['EIF：外部接口文件（引用但不在本系统维护的数据）'],
  ['EI：外部输入（数据由外向内穿越边界，如表单提交、数据导入）'],
  ['EO：外部输出（数据向外输出且含计算/派生，如统计报表、图表）'],
  ['EQ：外部查询（数据向外输出但不含计算，如列表查询、详情展示）'],
  [],
  ['【软件开发费公式（评审指南4.1.1）】'],
  ['软件开发费 = 功能点数 × 类别因子 × 质量系数 × 信创系数 × 基准生产率 ÷ 人月系数 × 人月单价'],
  ['功能点数 = 调整后FP × 规模调整因子'],
  ['调整后FP = Σ(各模块UFP × 重用系数)'],
];
const ws0 = XLSX.utils.aoa_to_sheet(sheet1Data);
XLSX.utils.book_append_sheet(workbook, ws0, '测算说明');

// Sheet2: 后台管理系统
function buildBackendSheet(name, modules) {
  const rows = [
    [name],
    [],
    ['序号','模块名称','文件数','ILF','EIF','EI','EO','EQ','UFP','重用系数','调整后FP','说明'],
  ];
  let tILF=0,tEIF=0,tEI=0,tEO=0,tEQ=0,tUFP=0,tAdj=0;
  modules.forEach(m => {
    const r = computeModuleRow(m, false);
    rows.push([m.no, m.name, m.files, r.ilf, r.eif, r.ei, r.eo, r.eq, r.ufp, r.reuseLabel, r.adjFp, m.note]);
    tILF+=r.ilf; tEIF+=r.eif; tEI+=r.ei; tEO+=r.eo; tEQ+=r.eq; tUFP+=r.ufp; tAdj+=r.adjFp;
  });
  rows.push([]);
  rows.push(['合计', '', '', tILF, tEIF, tEI, tEO, tEQ, tUFP, '', tAdj, '']);
  rows.push([]);
  rows.push(['费用计算（评审指南公式）']);
  const scaleAdj = Math.round(tAdj * PARAMS.scaleFactor);
  const months = scaleAdj * PARAMS.productivity / PARAMS.hoursPerMonth;
  const monthsFinal = months * PARAMS.categoryFactor * PARAMS.qualityFactor * PARAMS.secureFactor;
  const fee = Math.round(monthsFinal * PARAMS.unitPrice * 100) / 100;
  rows.push(['调整后FP', tAdj]);
  rows.push(['× 规模调整因子(' + PARAMS.scaleFactor + ')', scaleAdj, 'FP']);
  rows.push(['× 基准生产率(' + PARAMS.productivity + ') ÷ 人月(' + PARAMS.hoursPerMonth + ')', months.toFixed(2), '人月']);
  rows.push(['× 类别(' + PARAMS.categoryFactor + ')×质量(' + PARAMS.qualityFactor + ')×信创(' + PARAMS.secureFactor + ')', monthsFinal.toFixed(2), '人月']);
  rows.push(['× 单价(' + PARAMS.unitPrice + '万)', fee, '万元']);
  rows.push(['后台管理系统开发费', fee, '万元']);
  return { rows, tAdj, fee };
}

const backResult = buildBackendSheet('① 后台管理系统（Vue3+TS，约296个Vue文件）', BACKEND_MODULES);
const ws1 = XLSX.utils.aoa_to_sheet(backResult.rows);
XLSX.utils.book_append_sheet(workbook, ws1, '①后台管理系统');

// Sheet3: 会员小程序
function buildMiniSheet(name, modules, isMember) {
  const rows = [
    [name],
    [],
    ['序号','模块名称','页面数','独立/共用','EI','EO','EQ','折算UFP','重用系数','调整后FP','说明'],
  ];
  let tEI=0,tEO=0,tEQ=0,tUFP=0,tAdj=0;
  modules.forEach(m => {
    const r = computeModuleRow(m, true);
    const type = m.shared ? '共用→1/6' : '独立→1/1';
    rows.push([m.no, m.name, m.pages, type, m.ei, m.eo, m.eq, r.ufp, r.reuseLabel, r.adjFp, m.note]);
    tEI+=m.ei; tEO+=m.eo; tEQ+=m.eq; tUFP+=r.ufp; tAdj+=r.adjFp;
  });
  rows.push([]);
  rows.push(['合计','','', '', tEI, tEO, tEQ, tUFP, '', tAdj, '']);
  rows.push([]);
  rows.push(['费用计算']);
  const scaleAdj = Math.round(tAdj * PARAMS.scaleFactor);
  const months = scaleAdj * PARAMS.productivity / PARAMS.hoursPerMonth;
  const monthsFinal = months * PARAMS.categoryFactor * PARAMS.qualityFactor * PARAMS.secureFactor;
  const fee = Math.round(monthsFinal * PARAMS.unitPrice * 100) / 100;
  rows.push(['调整后FP', tAdj]);
  rows.push(['× 规模调整因子', scaleAdj, 'FP']);
  rows.push(['开发人月', monthsFinal.toFixed(2), '人月']);
  rows.push(['开发费', fee, '万元']);
  return { rows, tAdj, fee };
}

const miniMemResult = buildMiniSheet('② 会员小程序（React+TS+H5，44个页面）', MINI_MEMBER, true);
const ws2 = XLSX.utils.aoa_to_sheet(miniMemResult.rows);
XLSX.utils.book_append_sheet(workbook, ws2, '②会员小程序');

const miniMerResult = buildMiniSheet('③ 商户助手小程序（React+TS+H5，15个页面）', MINI_MERCHANT, false);
const ws3 = XLSX.utils.aoa_to_sheet(miniMerResult.rows);
XLSX.utils.book_append_sheet(workbook, ws3, '③商户助手小程序');

// Sheet4: 汇总
const totalFee = backResult.fee + miniMemResult.fee + miniMerResult.fee;
const summaryRows = [
  ['泓盈商业体项目 · 开发规模估算汇总表'],
  ['按《长财评综〔2023〕12号》'],
  [],
  ['项目名称', '泓盈会员管理系统（商业体版）'],
  ['评审指南', '长财评综〔2023〕12号 长沙市财政评审中心政府投资信息化项目评审指南'],
  ['测算方法', 'NESMA 估算功能点法'],
  ['测算日期', new Date().toISOString().slice(0,10)],
  [],
  ['系统构成'],
  ['序号', '子系统名称', '技术栈', '模块数', '文件/页面数', '调整后功能点(FP)', '开发人月', '开发费(万元)'],
  ['1', '后台管理系统', 'Vue3 + TypeScript + Element Plus', 16, '296 Vue文件', backResult.tAdj, '', backResult.fee],
  ['2', '会员小程序', 'React + TypeScript + Vite H5', 15, '44 页面', miniMemResult.tAdj, '', miniMemResult.fee],
  ['3', '商户助手小程序', 'React + TypeScript + Vite H5', 8, '15 页面', miniMerResult.tAdj, '', miniMerResult.fee],
  [],
  ['合计', '', '', '', '', backResult.tAdj + miniMemResult.tAdj + miniMerResult.tAdj, '', totalFee],
  [],
  ['费用计算说明'],
  ['公式：软件开发费 = 功能点数 × 软件类别因子 × 质量特性系数 × 信创调整系数 × 基准生产率 ÷ 人月折算系数 × 人月费用单价'],
  ['其中：功能点数 = 调整后功能点 × 规模调整因子'],
  [],
  ['参数取值'],
  ['参数', '取值', '备注'],
  ['规模调整因子', PARAMS.scaleFactor, '可研达初设深度（长政办发〔2021〕20号），按概预算阶段取值'],
  ['软件类别调整因子', PARAMS.categoryFactor, '主体功能为业务处理系统'],
  ['质量特性调整系数', PARAMS.qualityFactor, '性能效率+兼容性+可靠性+安全性四项×0.025+1'],
  ['信创调整系数', PARAMS.secureFactor, '政府项目信创要求（≤1.05）'],
  ['软件开发基准生产率', PARAMS.productivity, '2022年全行业软件开发生产率P50（人时/功能点）'],
  ['人月折算系数', PARAMS.hoursPerMonth, '21.75天/月 × 8小时/天'],
  ['长沙地区开发人月单价', PARAMS.unitPrice, '万元/人月（含直接人力+间接+利润+税费）'],
  [],
  ['功能点计数汇总（后台管理系统）'],
  ['功能点类型', '数量', '权重', '未调整功能点UFP'],
  ['ILF 内部逻辑文件', BACKEND_MODULES.reduce((s,m)=>s+m.ilf,0), 10, BACKEND_MODULES.reduce((s,m)=>s+m.ilf*10,0)],
  ['EIF 外部接口文件', BACKEND_MODULES.reduce((s,m)=>s+m.eif,0), 7, BACKEND_MODULES.reduce((s,m)=>s+m.eif*7,0)],
  ['EI 外部输入', BACKEND_MODULES.reduce((s,m)=>s+m.ei,0), 4, BACKEND_MODULES.reduce((s,m)=>s+m.ei*4,0)],
  ['EO 外部输出', BACKEND_MODULES.reduce((s,m)=>s+m.eo,0), 5, BACKEND_MODULES.reduce((s,m)=>s+m.eo*5,0)],
  ['EQ 外部查询', BACKEND_MODULES.reduce((s,m)=>s+m.eq,0), 4, BACKEND_MODULES.reduce((s,m)=>s+m.eq*4,0)],
  ['合计UFP', '', '', BACKEND_MODULES.reduce((s,m)=>s+calcUFP(m.ilf,m.eif,m.ei,m.eo,m.eq),0)],
  [],
  ['重用系数调整（后台）'],
  ['重用等级', '系数', '涉及模块', '模块数'],
  ['高重用', '1/3', '系统设置（通用）', 1],
  ['中重用', '2/3', '除营销活动/通用设置外全部业务模块', 14],
  ['低重用', '1/1', '营销活动运营（28种活动，高度定制）', 1],
  ['后台调整后FP合计', '', '', backResult.tAdj],
  [],
  ['移动终端重用说明'],
  ['后台已计取的数据功能（ILF/EIF）', '小程序端不重复计取'],
  ['后台已计取的事务功能（EI/EO/EQ）', '小程序端按高重用1/6计取'],
  ['后台无对应完整功能的独立功能', '按1.0计取'],
  [],
  ['★ 本估算为《开发规模估算表》，对应评审指南附录 A.6 格式'],
  ['★ 未计入：成品软件购置费、设备购置费、系统集成费、数据工程费、项目建设其他费、预备费、运维费等'],
  ['★ 人月费用单价按评审指南表3取值（长沙地区，含税）'],
];
const ws4 = XLSX.utils.aoa_to_sheet(summaryRows);
XLSX.utils.book_append_sheet(workbook, ws4, '汇总表');

XLSX.writeFile(workbook, 'd:/泓盈会员系统正式/开发规模估算表.xlsx');
console.log('✅ Excel已生成：d:/泓盈会员系统正式/开发规模估算表.xlsx');

console.log('\n═══════════════════════════════════════════');
console.log('  测算结果汇总');
console.log('═══════════════════════════════════════════');
console.log(`  ① 后台管理系统   ${backResult.tAdj} FP → ${backResult.fee} 万元`);
console.log(`  ② 会员小程序      ${miniMemResult.tAdj} FP → ${miniMemResult.fee} 万元`);
console.log(`  ③ 商户助手小程序   ${miniMerResult.tAdj} FP → ${miniMerResult.fee} 万元`);
console.log(`  ──────────────────────────────────────────`);
console.log(`  三系统合计         ${backResult.tAdj + miniMemResult.tAdj + miniMerResult.tAdj} FP → ${totalFee.toFixed(2)} 万元`);
console.log('═══════════════════════════════════════════');
