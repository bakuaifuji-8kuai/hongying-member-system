import {
  VideoCamera, Ticket, Van, Present, Place, Wallet, Collection, Key,
  Files, FullScreen, Clock, Lightning, UserFilled, Discount, Tickets,
  Box, Trophy, Calendar, Coin, ShoppingBag, Edit, Bell, Camera,
  Share, Message, Tools, User, Phone, ChatDotSquare, Avatar,
  Headset, Document, Setting
} from '@element-plus/icons-vue'

export interface AppItem {
  name: string
  desc: string
  icon: any
  color: string
  route: string
}

export const channelApps: AppItem[] = [
  { name: '抖音团购', desc: '抖音平台售券，支持微信小程序、线下POS用券，实现跨平台无缝引流', icon: VideoCamera, color: '#111', route: '/marketing/douyin-group' },
]

export const couponApps: AppItem[] = [
  { name: '商品券', desc: '抵扣商品金额', icon: Ticket, color: '#ff7875', route: '/marketing/goods-coupon' },
  { name: '运费券', desc: '线上商城使用，抵扣运费金额', icon: Van, color: '#ff9c6e', route: '/marketing/freight-coupon' },
  { name: '兑换券', desc: '到店使用，出示券码核验', icon: Present, color: '#ffc53d', route: '/marketing/exchange-coupon' },
  { name: '停车券', desc: '抵扣停车费', icon: Place, color: '#73d13d', route: '/marketing/parking-coupon' },
  { name: '余额券', desc: '可多次使用，抵扣商品金额', icon: Wallet, color: '#40a9ff', route: '/marketing/balance-coupon' },
  { name: '优惠券包', desc: '用户一次获得多张优惠券', icon: Collection, color: '#9254de', route: '/marketing/coupon-package' },
  { name: '口令券', desc: '输入口令兑换优惠券', icon: Key, color: '#f759ab', route: '/marketing/code-coupon' },
  { name: '支付有礼', desc: '订单支付成功送优惠券', icon: Present, color: '#ff7a45', route: '/marketing/pay-gift' },
  { name: '批量发券', desc: '后台直接将券发放到指定账户', icon: Files, color: '#36cfc9', route: '/marketing/batch-coupon' },
  { name: '扫码领券', desc: '扫描门店/店铺动态二维码领券', icon: FullScreen, color: '#597ef7', route: '/marketing/scan-coupon' },
]

export const promoApps: AppItem[] = [
  { name: '限时折扣', desc: '商品限时优惠', icon: Clock, color: '#ff4d4f', route: '/marketing/limited-discount' },
  { name: '限时秒杀', desc: '商品限时抢购', icon: Lightning, color: '#faad14', route: '/marketing/seckill' },
  { name: '商品拼团', desc: '会员可拼团购买商品', icon: UserFilled, color: '#73d13d', route: '/marketing/group-buy' },
  { name: '满减/满折', desc: '满N元减/折、满N件减/折', icon: Discount, color: '#1890ff', route: '/marketing/full-reduction' },
  { name: '团抵券', desc: '团N元抵Y元，支持多挡位', icon: Tickets, color: '#fa541c', route: '/marketing/group-voucher' },
  { name: '组合促销', desc: 'N件一口价、N件组合促销', icon: Box, color: '#13c2c2', route: '/marketing/combo-promotion' },
]

export const interactiveApps: AppItem[] = [
  { name: '抽奖', desc: '用户参与抽奖', icon: Trophy, color: '#eb2f96', route: '/marketing/lottery' },
  { name: '预约活动', desc: '用户可提前预约参与活动', icon: Calendar, color: '#13c2c2', route: '/marketing/appointment' },
  { name: '签到有礼', desc: '用户参与签到获得奖励', icon: Bell, color: '#fadb14', route: '/marketing/sign-gift' },
  { name: '问卷调查', desc: '收集并分析用户数据', icon: Document, color: '#722ed1', route: '/marketing/survey' },
  { name: '逛逛', desc: '内容种草 促进转化', icon: Camera, color: '#13c2c2', route: '/marketing/stroll' },
]

export const pointApps: AppItem[] = [
  { name: '满额积分', desc: '购买商品满额/满件送积分', icon: Coin, color: '#f5222d', route: '/marketing/full-point' },
  { name: '多倍积分', desc: '购买指定商品多倍积分', icon: Coin, color: '#fa541c', route: '/marketing/multiple-point' },
  { name: '积分商城', desc: '使用积分兑换商品、优惠券', icon: ShoppingBag, color: '#722ed1', route: '/marketing/point-mall' },
]

export const referralApps: AppItem[] = [
  { name: '完善资料有礼', desc: '用户完善个人资料获得奖励', icon: Edit, color: '#2f54eb', route: '/customer/info-gift' },
  { name: '团购接龙', desc: '用户可参与团购享受折扣', icon: UserFilled, color: '#52c41a', route: '/marketing/group-chain' },
  { name: '全员分销', desc: '全员推广 佣金激励', icon: Share, color: '#1890ff', route: '/marketing/all-distribution' },
  { name: '邀请有礼', desc: '邀请用户注册新会员得奖励', icon: Message, color: '#fa8c16', route: '/marketing/invite-gift' },
]

export const toolApps: AppItem[] = [
  { name: '优惠券互斥组', desc: '设置指定优惠券不可同时使用', icon: Tools, color: '#f5222d', route: '/marketing/coupon-exclusive' },
  { name: '优惠券作废', desc: '可作废未使用的优惠券码', icon: Document, color: '#faad14', route: '/marketing/coupon-void' },
  { name: '优惠券补贴规则', desc: '设置平台补贴费用规则', icon: Wallet, color: '#52c41a', route: '/marketing/coupon-subsidy' },
]

export const addBuddyApps: AppItem[] = [
  { name: '批量加好友', desc: '批量设置员工待添加会员', icon: User, color: '#1890ff', route: '/customer/add-buddy' },
  { name: '渠道活码', desc: '精准管理会员，了解会员来源', icon: Phone, color: '#52c41a', route: '/customer/channel-code' },
  { name: '裂变群码', desc: '配置群满后自动开群', icon: ChatDotSquare, color: '#722ed1', route: '/customer/fission-code' },
]

export const welcomeApps: AppItem[] = [
  { name: '会员欢迎语', desc: '员工好友欢迎语', icon: Message, color: '#fa8c16', route: '/customer/customer-welcome' },
  { name: '会员群欢迎语', desc: '导购群的欢迎语素材', icon: Avatar, color: '#eb2f96', route: '/customer/customer-group-welcome' },
  { name: '对外信息展示', desc: '树立专业的对外形象', icon: User, color: '#2f54eb', route: '/customer/member-info' },
]

export const talkSendApps: AppItem[] = [
  { name: '导购话术库', desc: '快速响应顾客', icon: ChatDotSquare, color: '#13c2c2', route: '/customer/talk-skills' },
  { name: '会员群发', desc: '指定导购给会员发送消息', icon: Message, color: '#52c41a', route: '/customer/send' },
  { name: '会员群群发', desc: '指定群主给社群发送消息', icon: ChatDotSquare, color: '#faad14', route: '/customer/group-send' },
]

export const vipManageApps: AppItem[] = [
  { name: '大会员列表', desc: '大会员信息管理与查询', icon: User, color: '#c41d7f', route: '/marketing/vip-customer' },
  { name: '大会员标签库', desc: '大会员专属标签管理', icon: Headset, color: '#389e0d', route: '/marketing/vip-labels' },
]

export const vipRecordApps: AppItem[] = [
  { name: '维护记录', desc: '查看员工拜访记录', icon: Document, color: '#d46b08', route: '/marketing/maintain-record' },
]

export const vipSalesApps: AppItem[] = [
  { name: '商品提货券', desc: '顾客使用券兑换指定商品', icon: Present, color: '#096dd9', route: '/marketing/pickup-coupon' },
  { name: '销售单管理', desc: '员工代客下单与销售单管理', icon: Document, color: '#d4380d', route: '/marketing/sales-order' },
  { name: '售后单管理', desc: '大会员售后单管理', icon: Document, color: '#cf1322', route: '/marketing/after-sales-order' },
  { name: '订单交易配置', desc: '设置大会员订单交易基础配置', icon: Setting, color: '#595959', route: '/marketing/trade-config' },
]
