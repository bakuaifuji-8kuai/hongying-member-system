// 生成系统菜单层级Excel文档
const ExcelJS = require('exceljs')
const path = require('path')

async function generateExcel() {
  const workbook = new ExcelJS.Workbook()
  const worksheet = workbook.addWorksheet('系统菜单层级', {
    properties: { defaultRowHeight: 20 },
  })

  // 定义列
  worksheet.columns = [
    { header: '序号', key: 'index', width: 8 },
    { header: '一级菜单', key: 'level1', width: 20 },
    { header: '二级菜单', key: 'level2', width: 30 },
    { header: '路径', key: 'path', width: 50 },
    { header: '图标', key: 'icon', width: 18 },
    { header: '备注', key: 'remark', width: 30 },
  ]

  // 表头样式
  const headerRow = worksheet.getRow(1)
  headerRow.height = 28
  headerRow.font = { bold: true, size: 12, color: { argb: 'FFFFFFFF' } }
  headerRow.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF409EFF' },
  }
  headerRow.alignment = { vertical: 'middle', horizontal: 'center' }
  headerRow.border = {
    top: { style: 'thin' },
    left: { style: 'thin' },
    bottom: { style: 'thin' },
    right: { style: 'thin' },
  }

  // 菜单数据（完整从 menu.ts 提取）
  const menuData = [
    { level1: '概况', children: [] },
    {
      level1: '商城',
      children: [
        { title: '商城信息', path: '/mall/info' },
        { title: '搜索热词', path: '/mall/search-hot' },
        { title: '搜索规则', path: '/mall/search-rule' },
        { title: '商城进店规则', path: '/mall/enter-rule' },
        { title: '地址关键词', path: '/mall/address-keyword' },
        { title: '商城分享逻辑', path: '/mall/share-logic' },
        { title: '商城页面', path: '/mall/pages' },
        { title: '商城导航', path: '/mall/navigation' },
        { title: '商城色系', path: '/mall/color' },
        { title: '用户中心', path: '/mall/user-center' },
        { title: '直播页面', path: '/mall/live-page' },
        { title: '分类管理', path: '/mall/category' },
        { title: '优惠券排序', path: '/mall/coupon-sort' },
        { title: '弹窗广告', path: '/mall/popup-ad' },
      ],
    },
    {
      level1: '客户',
      children: [
        { title: '批量加好友', path: '/customer/add-buddy' },
        { title: '渠道活码', path: '/customer/channel-code' },
        { title: '裂变群码', path: '/customer/fission-code' },
        { title: '客户欢迎语', path: '/customer/customer-welcome' },
        { title: '客户群欢迎语', path: '/customer/customer-group-welcome' },
        { title: '导购话术库', path: '/customer/talk-skills' },
        { title: '对外信息展示', path: '/customer/member-info' },
        { title: '客户群发', path: '/customer/send' },
        { title: '客户群群发', path: '/customer/group-send' },
        { title: '客户列表', path: '/customer/list' },
        { title: '客户群列表', path: '/customer/customer-group' },
        { title: '客户群组', path: '/customer/group' },
        { title: '离职继承', path: '/customer/leave' },
        { title: '继承查询', path: '/customer/leave-result' },
        { title: '标签库', path: '/customer/labels' },
        { title: '标签可视化', path: '/customer/visualization' },
        { title: '会员卡设置', path: '/customer/vipcard-settings' },
        { title: '权益管理', path: '/customer/benefits' },
        { title: '积分管理', path: '/customer/integral' },
        { title: '会员定义', path: '/customer/definition' },
        { title: '等级调整', path: '/customer/level-settings' },
        { title: '资料修改', path: '/customer/profile-settings' },
        { title: '会员注销', path: '/customer/cancellation' },
        { title: '黑名单', path: '/customer/black-list' },
        { title: '会员合并', path: '/customer/merge' },
        { title: '积分调整', path: '/customer/integral-settings' },
        { title: '积分列表', path: '/customer/integral-list' },
        { title: '积分兑换列表', path: '/customer/integral-exchange-list' },
        { title: '满额积分', path: '/customer/full-integral' },
        { title: '多倍积分', path: '/customer/multiple-integral' },
        { title: '完善资料有礼', path: '/customer/info-gift' },
        { title: '事件设置', path: '/customer/event-setting' },
        { title: '活动设置', path: '/customer/activity-setting' },
      ],
    },
    {
      level1: '营运',
      children: [
        { title: '销售上报设置', path: '/operation/sales-reporting/settings' },
        { title: '商户设置', path: '/operation/merchant-settings' },
        { title: '销售上报查询', path: '/operation/sales-reporting/query' },
        { title: '销售上报审核', path: '/operation/sales-reporting/audit' },
        { title: '业务组管理', path: '/operation/business-group' },
      ],
    },
    {
      level1: '商品',
      children: [
        { title: '商品库', path: '/goods/library' },
        { title: '店铺商品', path: '/goods/shop-goods' },
        { title: '价格管理', path: '/goods/price' },
        { title: '库存管理', path: '/goods/stock' },
        { title: '商详模版', path: '/goods/detail-template' },
        { title: '经营分类', path: '/goods/business-category' },
        { title: '分享设置', path: '/goods/share-settings' },
        { title: '库区码管理', path: '/goods/area-code' },
        { title: '商品主档', path: '/goods/master' },
        { title: '门店商品', path: '/goods/store-goods' },
        { title: '商城分类', path: '/goods/mall-category' },
        { title: '商品服务', path: '/goods/service' },
        { title: '品牌管理', path: '/goods/brand' },
        { title: '商品角标', path: '/goods/corner-mark' },
      ],
    },
    {
      level1: '订单',
      children: [
        { title: '购百销售订单', path: '/order/mall-sales' },
        { title: '购百售后订单', path: '/order/mall-after-sales' },
        { title: '超市销售订单', path: '/order/market-sales' },
        { title: '超市售后订单', path: '/order/market-after-sales' },
        { title: '超市拣货订单', path: '/order/market-picking' },
        { title: '销售订单', path: '/order/sales' },
        { title: '售后订单', path: '/order/after-sales' },
        { title: '分账报表', path: '/order/split-report' },
        { title: '购百订单设置', path: '/order/mall-settings' },
        { title: '超市订单设置', path: '/order/market-settings' },
        { title: '优惠券订单设置', path: '/order/coupon-settings' },
        { title: '电子小票设置', path: '/order/e-receipt-settings' },
        { title: '超市拣货设置', path: '/order/market-picking-settings' },
        { title: '超市小票设置', path: '/order/market-receipt-settings' },
        { title: '发票管理', path: '/order/invoice' },
      ],
    },
    {
      level1: '运营',
      children: [
        { title: '应用中心', path: '/marketing/app-center' },
        { title: '订阅消息', path: '/marketing/subscribe-msg' },
        { title: '导购消息', path: '/marketing/guide-msg' },
        { title: '短信管理', path: '/marketing/sms' },
        { title: '短信发送记录', path: '/marketing/sms-record' },
        { title: '短信群发', path: '/marketing/sms-mass' },
        { title: '计费统计', path: '/marketing/sms-billing' },
        { title: '客户短信', path: '/marketing/customer-sms' },
        { title: '短信签名', path: '/marketing/sms-signature' },
        { title: '自动化任务', path: '/marketing/automation' },
        { title: '文本', path: '/marketing/material-text' },
        { title: '图片', path: '/marketing/material-image' },
        { title: '网页', path: '/marketing/material-web' },
        { title: '视频', path: '/marketing/material-video' },
        { title: '小程序', path: '/marketing/material-miniapp' },
        { title: '分销设置', path: '/marketing/distribution-settings' },
        { title: '分销员管理', path: '/marketing/distributor' },
        { title: '分销商品', path: '/marketing/distribution-goods' },
        { title: '分销订单', path: '/marketing/distribution-order' },
        { title: '分销佣金', path: '/marketing/distribution-commission' },
        { title: '结算记录', path: '/marketing/distribution-settlement' },
        { title: '收银店铺', path: '/marketing/cashier-shop' },
        { title: '收银员管理', path: '/marketing/cashier' },
        { title: '收银销售订单', path: '/marketing/cashier-sales' },
        { title: '收银售后订单', path: '/marketing/cashier-after-sales' },
        { title: '收银设置', path: '/marketing/cashier-settings' },
        { title: '收银推广', path: '/marketing/cashier-promotion' },
        { title: '直播间管理', path: '/marketing/live-room' },
        { title: '购百直播商品', path: '/marketing/live-goods' },
        { title: 'AI小票范围', path: '/marketing/ai-receipt-scope' },
        { title: 'AI小票规则', path: '/marketing/ai-receipt-rule' },
        { title: 'AI小票干预', path: '/marketing/ai-receipt-intervene' },
        { title: '小票审核设置', path: '/marketing/receipt-audit-settings' },
        { title: '拍小票积分', path: '/marketing/receipt-point' },
        { title: '微信快速积分', path: '/marketing/wx-quick-point' },
        { title: '支付宝快速积分', path: '/marketing/alipay-quick-point' },
        { title: '支付宝卡模板', path: '/marketing/alipay-card-template' },
        { title: '快速积分推广', path: '/marketing/quick-point-promotion' },
        { title: '快速积分交易', path: '/marketing/quick-point-trade' },
        { title: '微信授权列表', path: '/marketing/wx-auth' },
        { title: '支付宝授权列表', path: '/marketing/alipay-auth' },
        { title: '停车场管理', path: '/marketing/parking' },
        { title: '停车设置', path: '/marketing/parking-settings' },
        { title: '停车订单', path: '/marketing/parking-order' },
        { title: '车牌绑定记录', path: '/marketing/parking-plate' },
        { title: '停车优惠', path: '/marketing/parking-discount' },
        { title: '停车推广码', path: '/marketing/parking-promo' },
        { title: '微信客服', path: '/marketing/wx-service' },
        { title: '虚拟商品', path: '/marketing/virtual-goods' },
        { title: '虚拟商品库存', path: '/marketing/virtual-stock' },
        { title: '虚拟商品订单', path: '/marketing/virtual-order' },
        { title: '虚拟供应商', path: '/marketing/virtual-supplier' },
        { title: '预警设置', path: '/marketing/warning-settings' },
        { title: '预警记录', path: '/marketing/warning-record' },
        { title: '不积分列表', path: '/marketing/no-point-list' },
        { title: '逛逛账号', path: '/marketing/stroll-account' },
        { title: '发布逛逛', path: '/marketing/stroll-publish' },
        { title: '逛逛内容管理', path: '/marketing/stroll-content' },
        { title: '逛逛内容装修', path: '/marketing/stroll-decorate' },
        { title: '物品管理', path: '/marketing/item' },
        { title: '租借单管理', path: '/marketing/rental-order' },
        { title: '抖音团购', path: '/marketing/douyin-group' },
        { title: '抖音团购新建活动', path: '/marketing/douyin-group-create' },
        { title: '商品券', path: '/marketing/goods-coupon' },
        { title: '运费券', path: '/marketing/freight-coupon' },
        { title: '兑换券', path: '/marketing/exchange-coupon' },
        { title: '停车券', path: '/marketing/parking-coupon' },
        { title: '余额券', path: '/marketing/balance-coupon' },
        { title: '优惠券包', path: '/marketing/coupon-package' },
        { title: '口令券', path: '/marketing/code-coupon' },
        { title: '支付有礼', path: '/marketing/pay-gift' },
        { title: '批量发券', path: '/marketing/batch-coupon' },
        { title: '扫码领券', path: '/marketing/scan-coupon' },
        { title: '限时折扣', path: '/marketing/limited-discount' },
        { title: '限时秒杀', path: '/marketing/seckill' },
        { title: '商品拼团', path: '/marketing/group-buy' },
        { title: '满减/满折', path: '/marketing/full-reduction' },
        { title: '组合促销', path: '/marketing/combo-promotion' },
        { title: '抽奖', path: '/marketing/lottery' },
        { title: '预约活动', path: '/marketing/appointment' },
        { title: '满额积分', path: '/marketing/full-point' },
        { title: '多倍积分', path: '/marketing/multiple-point' },
        { title: '积分商城', path: '/marketing/point-mall' },
        { title: '签到有礼', path: '/marketing/sign-gift' },
        { title: '逛逛', path: '/marketing/stroll' },
        { title: '团购接龙', path: '/marketing/group-chain' },
        { title: '全员分销', path: '/marketing/all-distribution' },
        { title: '邀请有礼', path: '/marketing/invite-gift' },
        { title: '问卷调查', path: '/marketing/survey' },
        { title: '优惠券互斥组', path: '/marketing/coupon-exclusive' },
        { title: '优惠券作废', path: '/marketing/coupon-void' },
        { title: '优惠券补贴规则', path: '/marketing/coupon-subsidy' },
        { title: '大客户列表', path: '/marketing/vip-customer' },
        { title: '维护记录', path: '/marketing/maintain-record' },
        { title: '大客户标签库', path: '/marketing/vip-labels' },
        { title: '商品提货券', path: '/marketing/pickup-coupon' },
        { title: '销售单管理', path: '/marketing/sales-order' },
        { title: '售后单管理', path: '/marketing/after-sales-order' },
        { title: '订单交易配置', path: '/marketing/trade-config' },
      ],
    },
    {
      level1: '数据',
      children: [
        { title: '报表中心', path: '/data/report' },
        { title: '积分分析', path: '/data/point-analysis' },
        { title: '客户概况', path: '/data/customer-overview' },
        { title: '客群画像', path: '/data/customer-portrait' },
        { title: '客群偏好', path: '/data/customer-preference' },
        { title: '员工统计', path: '/data/staff-stat' },
        { title: '朋友圈数据', path: '/data/moments' },
        { title: '企微统计', path: '/data/wework-stat' },
        { title: '客户群统计', path: '/data/group-stat' },
        { title: '券分摊明细', path: '/data/coupon-split' },
        { title: '超市商品统计', path: '/data/market-goods-stat' },
      ],
    },
    {
      level1: '门店',
      children: [
        { title: '区域管理', path: '/store/area' },
        { title: '门店管理', path: '/store/list' },
        { title: '法人管理', path: '/store/legal' },
        { title: '供应商管理', path: '/store/supplier' },
        { title: '店铺分组', path: '/store/group' },
        { title: '店铺管理', path: '/store/shop' },
        { title: '店铺装修', path: '/store/decorate' },
        { title: '运费模板', path: '/store/freight' },
        { title: '搜索热词', path: '/store/search-hot' },
        { title: '超市门店', path: '/store/market' },
        { title: '配送地址', path: '/store/delivery-address' },
      ],
    },
    {
      level1: '钱包',
      children: [
        { title: '钱包账户管理', path: '/wallet/account' },
        { title: '钱包功能说明', path: '/wallet/intro' },
        { title: '钱包设置', path: '/wallet/settings' },
        { title: '钱包交易记录', path: '/wallet/trade' },
        { title: '卡面管理', path: '/wallet/card-face' },
        { title: '面额管理', path: '/wallet/denomination' },
        { title: '发卡额度管理', path: '/wallet/card-limit' },
        { title: '购卡充值活动', path: '/wallet/recharge-activity' },
        { title: '批量充值管理', path: '/wallet/batch-recharge' },
        { title: '购卡充值订单', path: '/wallet/recharge-order' },
        { title: '购物卡明细', path: '/wallet/card-detail' },
        { title: '退卡管理', path: '/wallet/refund' },
      ],
    },
    {
      level1: '资金',
      children: [
        { title: '商城资金账户', path: '/finance/mall-account' },
        { title: '门店资金账户', path: '/finance/store-account' },
        { title: '店铺资金账户', path: '/finance/shop-account' },
        { title: '停车资金账户', path: '/finance/parking-account' },
        { title: '门店对账单', path: '/finance/store-bill' },
        { title: '门店对账明细', path: '/finance/store-bill-detail' },
        { title: '店铺对账单', path: '/finance/shop-bill' },
        { title: '店铺对账明细', path: '/finance/shop-bill-detail' },
        { title: '订单分账明细', path: '/finance/order-split' },
        { title: '券订单分账明细', path: '/finance/coupon-order-split' },
      ],
    },
    {
      level1: '设置',
      children: [
        { title: '物流商配置', path: '/setting/logistics' },
        { title: '微信快速积分商户号', path: '/setting/wx-merchant' },
        { title: '门店快速积分', path: '/setting/store-quick-point' },
        { title: '员工管理', path: '/setting/staff' },
        { title: '角色管理', path: '/setting/role' },
        { title: '账号购买', path: '/setting/account-buy' },
        { title: '订单管理', path: '/setting/order' },
        { title: '分账管理', path: '/setting/split' },
        { title: '配置开票规则', path: '/setting/invoice-rule' },
        { title: '税号管理', path: '/setting/tax-number' },
        { title: '门店开票设置', path: '/setting/store-invoice' },
        { title: '税收分类', path: '/setting/tax-category' },
        { title: '导购设置', path: '/setting/guide' },
        { title: '隐私及售后', path: '/setting/privacy' },
        { title: '操作日志', path: '/setting/log' },
        { title: '服务中心', path: '/setting/service-center' },
        { title: '我的服务', path: '/setting/my-service' },
        { title: '我的订单', path: '/setting/my-order' },
      ],
    },
    { level1: '实验室', children: [] },
  ]

  // 图标映射
  const iconMap = {
    '概况': 'Odometer',
    '商城': 'Shop',
    '客户': 'User',
    '营运': 'DataLine',
    '商品': 'Goods',
    '订单': 'Document',
    '运营': 'Promotion',
    '数据': 'TrendCharts',
    '门店': 'OfficeBuilding',
    '钱包': 'Wallet',
    '资金': 'Money',
    '设置': 'Setting',
    '实验室': 'Cpu',
  }

  // 填充数据
  let rowIndex = 2
  let index = 1
  const level1Colors = {
    '概况': 'FF67C23A',
    '商城': 'FF409EFF',
    '客户': 'FF909399',
    '营运': 'FFE6A23C',
    '商品': 'FF9254DE',
    '订单': 'FF36CFC9',
    '运营': 'FFF759AB',
    '数据': 'FF597EF7',
    '门店': 'FF73D13D',
    '钱包': 'FFFFC53D',
    '资金': 'FFFF7A45',
    '设置': 'FF8C8C8C',
    '实验室': 'FFB37FEB',
  }

  menuData.forEach((menu) => {
    const color = level1Colors[menu.level1] || 'FFFFFFFF'
    const icon = iconMap[menu.level1] || ''

    if (menu.children.length === 0) {
      // 无子菜单的一级菜单
      worksheet.addRow({
        index: index++,
        level1: menu.level1,
        level2: '-',
        path: menu.level1 === '概况' ? '/welcome' : `/${menu.level1 === '实验室' ? 'lab' : ''}`,
        icon: icon,
        remark: '',
      })
      const row = worksheet.getRow(rowIndex)
      row.alignment = { vertical: 'middle', horizontal: 'center' }
      row.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' },
      }
      // 一级菜单单元格背景色
      row.getCell(2).fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: color },
      }
      row.getCell(2).font = { bold: true, color: { argb: 'FFFFFFFF' } }
      rowIndex++
    } else {
      // 有子菜单
      const startRow = rowIndex
      menu.children.forEach((child) => {
        worksheet.addRow({
          index: index++,
          level1: menu.level1,
          level2: child.title,
          path: child.path,
          icon: '',
          remark: '',
        })
        const row = worksheet.getRow(rowIndex)
        row.alignment = { vertical: 'middle', horizontal: 'left' }
        row.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' },
        }
        row.getCell(1).alignment = { vertical: 'middle', horizontal: 'center' }
        row.getCell(5).alignment = { vertical: 'middle', horizontal: 'center' }
        rowIndex++
      })
      // 合并一级菜单单元格
      worksheet.mergeCells(startRow, 2, rowIndex - 1, 2)
      const mergedCell = worksheet.getCell(startRow, 2)
      mergedCell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: color },
      }
      mergedCell.font = { bold: true, size: 12, color: { argb: 'FFFFFFFF' } }
      mergedCell.alignment = { vertical: 'middle', horizontal: 'center' }
    }
  })

  // 冻结表头
  worksheet.views = [{ state: 'frozen', ySplit: 1 }]

  // 添加自动筛选
  worksheet.autoFilter = {
    from: { row: 1, column: 1 },
    to: { row: 1, column: 6 },
  }

  // 保存文件
  const filePath = path.join(__dirname, '系统菜单层级.xlsx')
  await workbook.xlsx.writeFile(filePath)
  console.log(`Excel文件已生成: ${filePath}`)
  console.log(`总行数: ${rowIndex - 1}（含表头）`)
  console.log(`菜单总数: ${index - 1}`)
}

generateExcel().catch((err) => {
  console.error('生成Excel失败:', err)
  process.exit(1)
})
