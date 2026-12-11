/**
 * 中秋主题演示种子数据
 *
 * 统一存放所有中秋主题的券/活动/装修/审核记录的种子数据
 * 所有端（小程序 + PC 后台）都 import 这份数据，保证一致性
 */

/* ========== 1. 小程序积分明细（金币流水） ========== */
export const MID_AUTUMN_POINTS_LOGS = [
  { id: 1, type: '签到', points: 2688, balance: 12580, remark: '中秋签到专属奖励 🎑', time: '09-15 08:30' },
  { id: 2, type: '消费', points: 320, balance: 9892, remark: '中秋月饼礼盒 ¥320', time: '09-14 19:20' },
  { id: 3, type: '奖励', points: 1000, balance: 9572, remark: '老带新奖励·新会员注册', time: '09-13 14:05' },
  { id: 4, type: '签到', points: 88, balance: 8572, remark: '每日签到', time: '09-13 09:15' },
  { id: 5, type: '消费', points: 156, balance: 8484, remark: '中秋晚餐消费 ¥156', time: '09-12 20:32' },
  { id: 6, type: '奖励', points: 500, balance: 8328, remark: '扫码领券活动参与奖', time: '09-12 11:40' },
]

/* ========== 2. 中秋券（3 张，PC 后台 + 小程序 CouponCenter/Coupons 共用） ========== */
export const MID_AUTUMN_COUPONS = [
  {
    id: 'C-MID-001',
    name: '中秋团圆满减券',
    type: 'fullcut',       // fullcut / cash / parking / goods
    value: 30,
    minSpend: 299,
    expireDate: '2026-09-30',
    remaining: 856,
    total: 1000,
    claimed: false,
    // 展示增强字段
    brandColor: '#dc2626',
    subtitle: '花好月圆·满299立减30',
  },
  {
    id: 'C-MID-002',
    name: '月饼礼盒抵扣券',
    type: 'cash',
    value: 50,
    minSpend: 0,
    expireDate: '2026-09-30',
    remaining: 120,
    total: 500,
    claimed: false,
    brandColor: '#f59e0b',
    subtitle: '¥50 抵扣任意月饼礼盒',
  },
  {
    id: 'C-MID-003',
    name: '中秋停车免费券',
    type: 'parking',
    value: 400,           // 4.00 元 = 400 分
    minSpend: 0,
    expireDate: '2026-10-07',
    remaining: 234,
    total: 300,
    claimed: false,
    brandColor: '#2563eb',
    subtitle: '中秋假期·4小时免费停车',
  },
]

/* ========== 3. 中秋活动（2 个） ========== */
export const MID_AUTUMN_ACTIVITIES = [
  {
    id: 'A-MID-001',
    title: '中秋月圆·扫码领券',
    date: '2026-09-15 至 2026-09-30',
    time: '09:00 - 22:00',
    location: '洋湖水街·全部门店',
    joined: 268,
    limit: 1000,
    signed: false,
    reward: 100,
    subtitle: '防转发·每人限领1张',
    icon: '🎯',
  },
  {
    id: 'A-MID-002',
    title: '玉兔奔月·会员码专属',
    date: '2026-09-15 至 2026-10-15',
    time: '全天开放',
    location: '全部门店·会员码核销',
    joined: 89,
    limit: 500,
    signed: false,
    reward: 200,
    subtitle: '老带新·新老会员各得¥20券',
    icon: '🐰',
  },
]

/* ========== 4. 审核中心记录（PC 后台 localStorage: audit_records_v1） ========== */
export const MID_AUTUMN_AUDIT_RECORDS = [
  {
    id: 'AUD-MID-001',
    bizType: '优惠券',
    name: '中秋团圆满减券',
    code: 'C-MID-001',
    applyer: '运营-小美',
    applyTime: '2026-09-10 09:00:00',
    status: '审核通过',
    auditTime: '2026-09-10 10:30:00',
    auditOpinion: '活动设置合理，同意上线',
    targetId: 'C-MID-001',
    targetModule: 'BatchCoupon',
    payload: {
      type: '满减券', value: 30, minSpend: 299,
      startTime: '2026-09-15', endTime: '2026-09-30',
      storeScope: '全部门店',
    },
  },
  {
    id: 'AUD-MID-002',
    bizType: '优惠券',
    name: '月饼礼盒抵扣券',
    code: 'C-MID-002',
    applyer: '运营-小美',
    applyTime: '2026-09-10 09:05:00',
    status: '审核通过',
    auditTime: '2026-09-10 10:31:00',
    auditOpinion: '同意上线',
    targetId: 'C-MID-002',
    targetModule: 'GoodsCoupon',
    payload: {
      type: '无门槛券', value: 50,
      startTime: '2026-09-15', endTime: '2026-09-30',
      scope: '月饼礼盒类',
    },
  },
  {
    id: 'AUD-MID-003',
    bizType: '优惠券',
    name: '中秋停车免费券',
    code: 'C-MID-003',
    applyer: '运营-阿强',
    applyTime: '2026-09-10 10:00:00',
    status: '审核通过',
    auditTime: '2026-09-10 11:00:00',
    auditOpinion: '停车券设置合理',
    targetId: 'C-MID-003',
    targetModule: 'ParkingCoupon',
    payload: {
      type: '停车券', hours: 4,
      startTime: '2026-09-15', endTime: '2026-10-07',
    },
  },
  {
    id: 'AUD-MID-004',
    bizType: '互动活动',
    name: '中秋月圆·扫码领券',
    code: 'A-MID-001',
    applyer: '运营-小美',
    applyTime: '2026-09-10 14:00:00',
    status: '审核通过',
    auditTime: '2026-09-10 15:20:00',
    auditOpinion: '扫码领券活动设置合理',
    targetId: 'A-MID-001',
    targetModule: 'ScanCoupon',
    payload: {
      type: '扫码领券防转发', storeScope: '全部门店',
      startTime: '2026-09-15', endTime: '2026-09-30',
      perLimit: 1,
    },
  },
  {
    id: 'AUD-MID-005',
    bizType: '拉新活动',
    name: '玉兔奔月·会员码专属',
    code: 'A-MID-002',
    applyer: '运营-阿强',
    applyTime: '2026-09-10 15:00:00',
    status: '审核通过',
    auditTime: '2026-09-10 16:00:00',
    auditOpinion: '老带新活动设置合理',
    targetId: 'A-MID-002',
    targetModule: 'MemberCode',
    payload: {
      type: '会员码专属·老带新',
      startTime: '2026-09-15', endTime: '2026-10-15',
    },
  },
]

/* ========== 5. 小程序商城首页装修（localStorage: hw_miniapp_pages_v2） ========== */
export const MID_AUTUMN_HOME_DECORATION = [
  {
    id: 'seed-qx',
    name: '中秋主题首页',
    isDefault: true,
    status: '已发布',
    components: [
      { id: 'c1', type: 'search', props: { placeholder: '搜索商品 / 券 / 活动', style: 'round', marginTop: 0, marginBottom: 12 } },
      { id: 'c2', type: 'carousel', props: {
          cornerStyle: 'round', interval: 5000, marginTop: 0, marginBottom: 14,
          images: [
            { url: '', linkType: 'route', linkValue: '中秋月圆人团圆·最高立减¥100' },
            { url: '', linkType: 'route', linkValue: '月饼礼盒·限时8折' },
            { url: '', linkType: 'route', linkValue: '玉兔奔月·会员码专属' },
          ],
        }
      },
      { id: 'c3', type: 'broadcast', props: { text: '🧧 中秋活动全线上新！领券、抢月饼、赢停车券，最高省¥100', bgColor: '#fef3c7', textColor: '#b45309', marginTop: 0, marginBottom: 12 } },
      { id: 'c4', type: 'title', props: { text: '中秋限定', style: 'bold', position: 'left', color: '#1e293b', paddingTop: 6, paddingBottom: 6, marginTop: 0, marginBottom: 0 } },
      { id: 'c5', type: 'limitedDiscount', props: { layout: 'list', recommendType: 'auto', goodsCount: 4, sortType: 'discount', marginTop: 0, marginBottom: 14 } },
      { id: 'c6', type: 'title', props: { text: '中秋专属券', style: 'bold', position: 'left', color: '#1e293b', paddingTop: 6, paddingBottom: 6, marginTop: 0, marginBottom: 0 } },
      { id: 'c7', type: 'coupon', props: { layout: 'slide', couponCount: 3, marginTop: 0, marginBottom: 14 } },
      { id: 'c8', type: 'title', props: { text: '常用功能', style: 'bold', position: 'left', color: '#1e293b', paddingTop: 6, paddingBottom: 6, marginTop: 0, marginBottom: 0 } },
      { id: 'c9', type: 'nav', props: { style: 'grid', count: 8, items: [
          { name: '停车缴费', icon: '', linkType: 'route', linkValue: 'parking' },
          { name: '金币码',   icon: '', linkType: 'route', linkValue: 'member-code' },
          { name: '每日签到', icon: '', linkType: 'route', linkValue: 'checkin' },
          { name: '领券中心', icon: '', linkType: 'route', linkValue: 'coupon-center' },
          { name: '会员权益', icon: '', linkType: 'route', linkValue: 'member-benefits' },
          { name: '餐饮导览', icon: '', linkType: 'route', linkValue: 'restaurant' },
          { name: '老带新',   icon: '', linkType: 'route', linkValue: 'referral' },
          { name: '在线客服', icon: '', linkType: 'route', linkValue: 'online-service' },
        ], marginTop: 0, marginBottom: 14 } },
      { id: 'c10', type: 'title', props: { text: '中秋好货', style: 'bold', position: 'left', color: '#1e293b', paddingTop: 6, paddingBottom: 6, marginTop: 0, marginBottom: 0 } },
      { id: 'c11', type: 'goods', props: { layout: 'grid2', showTitle: true, showPrice: true, source: 'manual', count: 6, marginTop: 0, marginBottom: 0 } },
    ],
  },
]

/* ========== 6. 小程序积分商城装修（localStorage: point_mall_decorations） ========== */
export const MID_AUTUMN_POINT_MALL_DECORATION = [
  {
    id: 'seed-mall',
    name: '中秋主题积分商城',
    isDefault: true,
    status: '已发布',
    components: [
      { id: 'm1', type: 'broadcast', props: { text: '🎁 中秋兑换季开启！月饼礼盒、玉兔保温杯、停车券全场兑换', bgColor: '#fef3c7', textColor: '#b45309', marginTop: 0, marginBottom: 12 } },
      { id: 'm2', type: 'carousel', props: {
          cornerStyle: 'round', interval: 4500, marginTop: 0, marginBottom: 14,
          images: [
            { url: '', linkType: 'route', linkValue: '中秋兑换季 · 最高立减¥88' },
            { url: '', linkType: 'route', linkValue: '月饼礼盒 · 680金币+¥30' },
            { url: '', linkType: 'route', linkValue: '停车全天券 · 500金币' },
          ],
        }
      },
      { id: 'm3', type: 'title', props: { text: '中秋限定兑换', style: 'bold', position: 'left', color: '#1e293b', paddingTop: 6, paddingBottom: 6, marginTop: 0, marginBottom: 0 } },
      { id: 'm4', type: 'goods', props: { layout: 'grid2', showTitle: true, showPrice: true, source: 'manual', count: 6, marginTop: 0, marginBottom: 14 } },
      { id: 'm5', type: 'title', props: { text: '中秋专属券', style: 'bold', position: 'left', color: '#1e293b', paddingTop: 6, paddingBottom: 6, marginTop: 0, marginBottom: 0 } },
      { id: 'm6', type: 'coupon', props: { layout: 'slide', couponCount: 3, marginTop: 0, marginBottom: 14 } },
      { id: 'm7', type: 'memberInfo', props: { style: 'card', showAvatar: true, showPoint: true, showLevel: true, marginTop: 0, marginBottom: 14 } },
      { id: 'm8', type: 'parking', props: { style: 'card', marginTop: 0, marginBottom: 0 } },
    ],
  },
]

/* ========== 7. 小程序 localStorage key 清单 ========== */
export const LS_KEYS = {
  coupons: 'mid_autumn_coupons',            // 小程序卡券
  couponCenter: 'mid_autumn_coupon_center', // 小程序领券中心
  activities: 'mid_autumn_activities',      // 小程序活动报名
  auditRecords: 'audit_records_v1',          // 审核中心（PC 后台 + 小程序同源）
  mallHome: 'hw_miniapp_pages_v2',          // 商城首页装修
  pointMall: 'point_mall_decorations',      // 积分商城装修
}
