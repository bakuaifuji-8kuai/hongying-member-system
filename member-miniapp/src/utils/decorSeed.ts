/**
 * 天街风 · 装修数据初始化器
 *
 * 职责：首次加载时向 localStorage 注入一套完整的天街风格装修数据
 *      Admin 后台装修器后续发布的数据会覆盖这份默认值
 *
 * 存储格式和 Admin 后台装修器完全一致：
 *   localStorage[hw_miniapp_pages_v2] = DecoratePage[]
 *
 * 包含 3 个页面：
 *   1. tab_home       - 首页
 *   2. tab_points     - 金币/商城 Tab
 *   3. tab_member     - 我的页
 */

import { orgTreeSeed } from './orgSeed'

/* ============ Unsplash 真实图（cross-origin <img> 无 CORS 问题） ============ */
const IMG = {
  // 商场/Banner
  MALL_EXTERIOR: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1200&q=80',
  FOOD: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
  COFFEE: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80',
  GIFT_BOX: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&q=80',
  MALL_INTERIOR: 'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=1200&q=80',
  DESSERT: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=80',
  TEA: 'https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=800&q=80',
  PROPERTY: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
  PARKING: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=1200&q=80',
}

/* ============ 天街风装修数据（洋湖水街口径） ============ */
/* ============ 多商业体首页文案配置（每商业体一套差异化首页） ============ */
interface HomeVariant {
  location: string
  hero: { title: string; subtitle: string; image: string }
  calendar: { title: string; subtitle: string; linkValue: string; entries: { text: string; sub: string }[] }
  brand: { bizTabs: { name: string; label: string }[]; items: { id: string; name: string; biz: string; floor: string; tags: string[]; image: string }[] }
  rec: { cards: { title: string; sub?: string; badge?: string; price?: string; btnText?: string; image?: string; bgColor?: string; linkValue?: string }[] }
}

const HOME_NAV_ITEMS = [
  { name: '停车缴费', icon: 'ParkingCircle', color: '#ff8c1a', linkType: 'route', linkValue: 'parking' },
  { name: '快速积分', icon: 'Zap', color: '#3b82f6', linkType: 'route', linkValue: 'photo-points' },
  { name: '逛商城', icon: 'Store', color: '#ef4444', linkType: 'route', linkValue: '/mall' },
  { name: '会员权益…', icon: 'Crown', color: '#f59e0b', linkType: 'route', linkValue: 'member-benefits' },
  { name: '联系客服', icon: 'Headphones', color: '#8b5cf6', linkType: 'route', linkValue: 'online-service' },
  { name: '自助导购', icon: 'Heart', color: '#ec4899', linkType: 'route', linkValue: 'community' },
  { name: '我要打车', icon: 'Car', color: '#06b6d4', linkType: 'route', linkValue: 'parking' },
  { name: '我要充电', icon: 'BatteryCharging', color: '#10b981', linkType: 'route', linkValue: 'parking-pay' },
  { name: '我要租借', icon: 'Package', color: '#f97316', linkType: 'route', linkValue: 'rental' },
  { name: '全部服务', icon: 'LayoutGrid', color: '#6366f1', linkType: 'route', linkValue: '/member' },
]

const HOME_VARIANTS: Record<string, HomeVariant> = {
  '洋湖水街': {
    location: '长沙洋湖水街',
    hero: { title: '2026 水街数码节', subtitle: '狂撒千万补贴 礼遇百万会员', image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80' },
    calendar: {
      title: '09月活动预告', subtitle: '洋湖水街会员活动等你来', linkValue: '/activity-signup',
      entries: [
        { text: '数码品类礼遇199减20', sub: '09.06' },
        { text: '开学礼遇 会员卡5折', sub: '09.12' },
        { text: '数码惊喜 餐饮组合', sub: '09.18' },
        { text: '数码甩卖 会员日好礼', sub: '09.19' },
      ],
    },
    brand: {
      bizTabs: [
        { name: '', label: '全部(148)' },
        { name: '餐饮美食', label: '餐饮美食(46)' },
        { name: '服饰鞋包', label: '服饰鞋包(38)' },
        { name: '生活服务', label: '生活服务' },
      ],
      items: [
        { id: 'b1', name: '费大厨', biz: '餐饮美食', floor: '4F', tags: ['中餐粗粮'], image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80' },
        { id: 'b2', name: '星巴克 BESTAR', biz: '餐饮美食', floor: '4F', tags: ['咖啡'], image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80' },
        { id: 'b3', name: '赛大厨', biz: '餐饮美食', floor: '4F', tags: ['中餐精至'], image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80' },
        { id: 'b4', name: '粥粉', biz: '餐饮美食', floor: '4F', tags: ['中餐精至'], image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80' },
        { id: 'b5', name: '慕缔戈汉堡', biz: '餐饮美食', floor: '8F', tags: ['西式快餐'], image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80' },
        { id: 'b6', name: '新一·一番转', biz: '餐饮美食', floor: 'B1', tags: ['日式牛肉寿喜自'], image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&q=80' },
        { id: 'b7', name: '魏家凉皮', biz: '餐饮美食', floor: '8F', tags: ['凉皮'], image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400&q=80' },
        { id: 'b8', name: '泰香米卡', biz: '餐饮美食', floor: '8F', tags: ['泰餐'], image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&q=80' },
        { id: 'b9', name: '奈雪的茶', biz: '餐饮美食', floor: '1F', tags: ['奈雪的茶'], image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80' },
      ],
    },
    rec: {
      cards: [
        { title: '参与活动赢新机 百元打造金榜特权', sub: '水街小米之家已开启预约', badge: 'Xiaomi 15 系列', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80', bgColor: 'linear-gradient(150deg,#111827,#1f2937)', linkValue: '/coupon-center' },
        { title: '中秋节月饼礼盒券', badge: '新客专享', price: '36.6', btnText: '领取', image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&q=80', bgColor: 'linear-gradient(150deg,#1c1917,#292524)', linkValue: '/points' },
      ],
    },
  },
  '太平老街': {
    location: '长沙太平老街',
    hero: { title: '2026 老街年货节', subtitle: '千年老街烟火气 会员好礼天天领', image: 'https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?w=800&q=80' },
    calendar: {
      title: '12月活动预告', subtitle: '太平老街会员活动等你来', linkValue: '/activity-signup',
      entries: [
        { text: '年货礼盒 满199减30', sub: '12.06' },
        { text: '小吃券包 9.9元抢购', sub: '12.12' },
        { text: '文创伴手礼 会员8折', sub: '12.18' },
        { text: '跨年狂欢 抽免单大奖', sub: '12.24' },
      ],
    },
    brand: {
      bizTabs: [
        { name: '', label: '全部(96)' },
        { name: '长沙小吃', label: '长沙小吃(32)' },
        { name: '饮品甜点', label: '饮品甜点(24)' },
        { name: '文创零售', label: '文创零售' },
      ],
      items: [
        { id: 't1', name: '茶颜悦色', biz: '饮品甜点', floor: '1F', tags: ['网红', '长沙必打卡'], image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80' },
        { id: 't2', name: '黑色经典臭豆腐', biz: '长沙小吃', floor: '1F', tags: ['长沙小吃'], image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=400&q=80' },
        { id: 't3', name: '贾谊故居文创店', biz: '文创零售', floor: '1F', tags: ['文创', '伴手礼'], image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&q=80' },
        { id: 't4', name: '糖油粑粑老铺', biz: '长沙小吃', floor: '1F', tags: ['传统小吃'], image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80' },
        { id: 't5', name: '文和友大香肠', biz: '长沙小吃', floor: '1F', tags: ['排队王'], image: 'https://images.unsplash.com/photo-1529006557810-274b9752ac35?w=400&q=80' },
        { id: 't6', name: '梅菜扣肉饼', biz: '长沙小吃', floor: '1F', tags: ['现做现卖'], image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80' },
        { id: 't7', name: '胡记炸炸炸', biz: '长沙小吃', floor: '1F', tags: ['本地推荐'], image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&q=80' },
        { id: 't8', name: '老长沙大香肠', biz: '长沙小吃', floor: '1F', tags: ['风味小吃'], image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=400&q=80' },
        { id: 't9', name: '太平街手作工坊', biz: '文创零售', floor: '1F', tags: ['手作体验'], image: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=400&q=80' },
      ],
    },
    rec: {
      cards: [
        { title: '老街年货礼盒券 满199减30', sub: '太平老街特产严选', badge: '年货节专享', price: '59', btnText: '领取', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&q=80', bgColor: 'linear-gradient(150deg,#7c2d12,#9a3412)', linkValue: '/coupon-center' },
        { title: '小吃券包 9.9元抢购', badge: '会员日特惠', price: '9.9', btnText: '抢购', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80', bgColor: 'linear-gradient(150deg,#1c1917,#292524)', linkValue: '/points' },
      ],
    },
  },
  '天心阁古玩城': {
    location: '长沙天心阁古玩城',
    hero: { title: '2026 古玩城收藏节', subtitle: '藏尽千年文脉 会员专属礼遇', image: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=800&q=80' },
    calendar: {
      title: '12月活动预告', subtitle: '天心阁古玩城会员活动等你来', linkValue: '/activity-signup',
      entries: [
        { text: '收藏品鉴会 会员免费入场', sub: '12.06' },
        { text: '古玩集市 满赠鉴定券', sub: '12.12' },
        { text: '文房四宝 会员8折', sub: '12.18' },
        { text: '年末珍品拍卖会', sub: '12.26' },
      ],
    },
    brand: {
      bizTabs: [
        { name: '', label: '全部(58)' },
        { name: '古玩收藏', label: '古玩收藏(26)' },
        { name: '餐饮美食', label: '餐饮美食(18)' },
        { name: '文房字画', label: '文房字画' },
      ],
      items: [
        { id: 'g1', name: '吉野家', biz: '餐饮美食', floor: '1F', tags: ['快速出餐'], image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=400&q=80' },
        { id: 'g2', name: 'CoCo都可茶饮', biz: '餐饮美食', floor: '1F', tags: ['茶饮'], image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80' },
        { id: 'g3', name: '古玩斋', biz: '古玩收藏', floor: '2F', tags: ['瓷器', '鉴定'], image: 'https://images.unsplash.com/photo-1566127992631-137a642a90f4?w=400&q=80' },
        { id: 'g4', name: '翰墨轩', biz: '文房字画', floor: '2F', tags: ['字画', '书法'], image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400&q=80' },
        { id: 'g5', name: '聚宝阁', biz: '古玩收藏', floor: '2F', tags: ['玉器'], image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=400&q=80' },
        { id: 'g6', name: '文房四宝堂', biz: '文房字画', floor: '1F', tags: ['笔墨纸砚'], image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&q=80' },
        { id: 'g7', name: '钱币收藏社', biz: '古玩收藏', floor: '2F', tags: ['钱币', '邮票'], image: 'https://images.unsplash.com/photo-1589086820839-b2e649f5cda4?w=400&q=80' },
        { id: 'g8', name: '湘绣苑', biz: '文房字画', floor: '1F', tags: ['湘绣', '非遗'], image: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=400&q=80' },
        { id: 'g9', name: '老茶客茶馆', biz: '餐饮美食', floor: '1F', tags: ['品茗'], image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&q=80' },
      ],
    },
    rec: {
      cards: [
        { title: '收藏节鉴定券 免费领', sub: '古玩城专业鉴定服务', badge: '会员专享', price: '0', btnText: '领取', image: 'https://images.unsplash.com/photo-1566127992631-137a642a90f4?w=400&q=80', bgColor: 'linear-gradient(150deg,#1e293b,#334155)', linkValue: '/coupon-center' },
        { title: '文房四宝礼盒 会员8折', badge: '年末钜惠', price: '128', btnText: '兑换', image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&q=80', bgColor: 'linear-gradient(150deg,#1c1917,#292524)', linkValue: '/points' },
      ],
    },
  },
}

function buildHomePage(biz: string) {
  const v = HOME_VARIANTS[biz] || HOME_VARIANTS['洋湖水街']
  return {
    id: 'tab_home__' + biz,
    name: biz + '-官方首页',
    biz,
    pageType: 'tab' as const,
    route: '/home',
    isDefault: biz === '洋湖水街',
    status: 'published' as const,
    publishTime: new Date().toISOString(),
    components: [
      // 1️⃣ StatusBar：定位 + 搜索 + 铃铛（一行三合一顶栏，天街风）
      { id: 'h1', type: 'statusBar', props: {
          location: v.location,
          placeholder: '会员 / 卡券',
          showBell: true,
          marginTop: 0,
          marginBottom: 8,
        } },

      // 2️⃣ BannerImage hero：大字活动 KV + 宽幅人物大图
      { id: 'h2', type: 'bannerImage', props: {
          style: 'hero',
          title: v.hero.title,
          subtitle: v.hero.subtitle,
          height: 300,
          image: v.hero.image,
          linkType: 'route',
          linkValue: '/activity-signup',
          marginTop: 0,
          marginBottom: 8,
        } },

      // 3️⃣ Nav：10 宫格天街风（白卡 + 彩色线性图标，1:1 对齐设计稿）
      { id: 'h3', type: 'nav', props: {
          theme: 'mall',
          columns: 5,
          items: HOME_NAV_ITEMS,
          marginTop: 8,
          marginBottom: 16,
        } },

      // 4️⃣ LeftImageRightCards 日历风：月活动预告 + 新店开业图片卡
      { id: 'h4', type: 'leftImageRightCards', props: {
          theme: 'calendar',
          year: '2026',
          month: v.calendar.title.slice(0, 2),
          title: v.calendar.title,
          subtitle: v.calendar.subtitle,
          linkValue: v.calendar.linkValue,
          entries: v.calendar.entries,
          cards: [
            { title: '新店开业', tag: '即将开业 敬请期待', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80', linkValue: '/shop-detail' },
            { title: '人气新店', tag: '会员专享优惠', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&q=80', linkValue: '/shop-detail' },
          ],
          marginTop: 0,
          marginBottom: 18,
        } },

      // 5️⃣ BrandDirectory：品牌目录（天街风：黑粗体分类tab + 楼层胶囊 + 真图商户卡）
      { id: 'h5', type: 'brandDirectory', props: {
          bizTabs: v.brand.bizTabs,
          floorTabs: ['全部楼层', '1F', '2F', '3F', '4F', '5F', 'B1'],
          count: 9,
          items: v.brand.items,
          marginTop: 0,
          marginBottom: 18,
        } },

      // 6️⃣ RecommendCards：热门推荐（tab 行 + 2 列大图卡）
      { id: 'h6', type: 'recommendCards', props: {
          tabs: [
            { label: '热门推荐' },
            { label: '品牌优惠', linkValue: '/coupon-center' },
            { label: '会员福利', linkValue: '/member-benefits' },
          ],
          cards: v.rec.cards,
          marginTop: 0,
          marginBottom: 0,
        } },
    ],
  }
}

function buildMemberPage() {
  return {
    id: 'tab_member',
    name: '我的',
    pageType: 'tab' as const,
    route: '/member',
    isDefault: false,
    status: 'published' as const,
    publishTime: new Date().toISOString(),
    components: [
      // 会员卡（深蓝毛玻璃）
      { id: 'm1', type: 'memberCard', props: { marginTop: 0, marginBottom: 16 } },
      { id: 'm2', type: 'memberStats', props: { marginTop: 0, marginBottom: 16 } },
      { id: 'm3', type: 'memberBenefits', props: { marginTop: 0, marginBottom: 16 } },
      { id: 'm4', type: 'memberMenu', props: { marginTop: 0, marginBottom: 0 } },
    ],
  }
}

function buildPointsPage() {
  return {
    id: 'tab_points',
    name: '积分商城',
    pageType: 'tab' as const,
    route: '/points',
    isDefault: false,
    status: 'published' as const,
    publishTime: new Date().toISOString(),
    components: [
      // 1️⃣ 积分大卡（深绿渐变 + 大字 26,868 + 金币装饰）
      { id: 'pp1', type: 'pointsHeader', props: {
          gradient: 'linear-gradient(135deg, #065F46 0%, #047857 50%, #10B981 100%)',
          showCoin: true, showDetailLink: true,
          title: '我的积分',
          detailLink: '/points-history',
        } },

      // 2️⃣ 积分到期提醒条（broadcast）
      { id: 'pp2', type: 'broadcast', props: {
          text: '您有 1,280 积分将于 9月30日到期，及时兑换避免浪费',
          bgColor: '#FEF3C7', textColor: '#92400E',
        } },

      // 3️⃣ 粉色 banner —— 甜蜜告白专场
      { id: 'pp3', type: 'bannerImage', props: {
          title: '💕 甜蜜告白专场',
          subtitle: '满200减20元 · 情人节专享限时优惠',
          bgColor: 'linear-gradient(135deg, #FCE7F3 0%, #F472B6 50%, #EC4899 100%)',
          linkValue: '/activity-signup',
          marginTop: 12, marginBottom: 0,
        } },

      // 4️⃣ Title：七夕限定专区 + 查看更多
      { id: 'pp4', type: 'title', props: {
          text: '七夕限定专区',
          style: 'bold', showMore: true, moreText: '查看更多', moreLink: '/mall',
          paddingTop: 16, paddingBottom: 12,
        } },

      // 5️⃣ 3列商品卡 —— 玫瑰花束/巧克力礼盒/情侣套餐
      { id: 'pp5', type: 'goodsWaterfall', props: {
          columns: 3, count: 3, priceUnit: '积分',
          marginTop: 0, marginBottom: 0,
          items: [
            { id: 'gp1', name: '玫瑰花束', price: 999, stock: 100, image: IMG.FOOD },
            { id: 'gp2', name: '进口巧克力礼盒', price: 2999, stock: 50, image: IMG.GIFT_BOX },
            { id: 'gp3', name: '情侣套餐', price: 5999, stock: 30, image: IMG.DESSERT },
          ],
        } },

      // 6️⃣ Title：七夕专属卡券
      { id: 'pp6', type: 'title', props: {
          text: '七夕专属卡券',
          style: 'bold', position: 'left',
          paddingTop: 20, paddingBottom: 12,
        } },

      // 7️⃣ 券卡横排 —— 2张券
      { id: 'pp7', type: 'coupon', props: {
          layout: 'horizontal', couponCount: 2,
          items: [
            { id: 'cp1', name: '50元餐饮福利券', faceValue: 50, threshold: 399, expireText: '有效期至 2026.08.31', actionText: '去使用' },
            { id: 'cp2', name: '20元服饰购物福利券', faceValue: 20, threshold: 199, expireText: '有效期至 2026.08.31', actionText: '去使用' },
          ],
        } },
    ],
  }
}


/* ============ orgTreeSeed 注入（商户导览楼层动态数据源） ============ */

const ORG_TREE_KEY = 'hw_org_tree_v1'
const ORG_TREE_VERSION_KEY = 'hw_org_tree_seed_version'
const ORG_TREE_SEED_VERSION = '20261209-complex-v2'

function ensureOrgTreeSeed() {
  try {
    const needReset = localStorage.getItem(ORG_TREE_VERSION_KEY) !== ORG_TREE_SEED_VERSION
    const has = localStorage.getItem(ORG_TREE_KEY)
    if (needReset || !has) {
      localStorage.setItem(ORG_TREE_KEY, JSON.stringify(orgTreeSeed))
      localStorage.setItem(ORG_TREE_VERSION_KEY, ORG_TREE_SEED_VERSION)
      console.log('[OrgTree] 注入楼层/门店组织树 → ' + ORG_TREE_KEY)
    }
  } catch (e) { console.error('[OrgTree] 注入失败:', e) }
}

/* ============ 活动种子（CompActivityList 数据源） ============ */
const ACTIVITY_KEY = 'hw_activity_list'
const ACTIVITY_SEED_VERSION = '20260929-activity-v3'
function ensureActivitySeed() {
  try {
    const needReset = localStorage.getItem(ACTIVITY_KEY + '_version') !== ACTIVITY_SEED_VERSION
    const has = localStorage.getItem(ACTIVITY_KEY)
    if (needReset || !has) {
      const list = [
        { id: 'act-mall-001', title: '首届嗨购节', description: '满200返20元代金券', status: '进行中', scope: '商场', category: '商场', reward: { points: 500 }, deadline: '2026-10-31', typeColor: 'linear-gradient(135deg,#dc2626,#ef4444)', icon: '🛍️' },
      ]
      localStorage.setItem(ACTIVITY_KEY, JSON.stringify(list))
      localStorage.setItem(ACTIVITY_KEY + '_version', ACTIVITY_SEED_VERSION)
      console.log('[DecorSeed] 注入活动数据 → ' + ACTIVITY_KEY)
    }
  } catch (e) { console.error('[DecorSeed] 活动种子失败:', e) }
}

/* ============ GPS 定位模拟种子（CompStatusBar 没配 location 时读） ============ */
const CITY_KEY = 'hw_city'
const CITY_SEED_VERSION = '20260929-v1'
const CITY_VERSION_KEY = 'hw_city_seed_version'
function ensureCitySeed() {
  try {
    const needReset = localStorage.getItem(CITY_VERSION_KEY) !== CITY_SEED_VERSION
    const has = localStorage.getItem(CITY_KEY)
    if (needReset || !has) {
      localStorage.setItem(CITY_KEY, '长沙')
      localStorage.setItem(CITY_VERSION_KEY, CITY_SEED_VERSION)
      console.log('[DecorSeed] 注入 GPS 定位城市 → ' + CITY_KEY + ' = 长沙')
    }
  } catch (e) { console.error('[DecorSeed] 城市种子失败:', e) }
}

/* ============ 主入口 ============ */

/** 3 个装修域的 localStorage key（和 decoration.ts STORAGE_KEYS + PAGE_ID_MAP 对齐） */
const SEED_TARGETS: Array<{ key: string; builder: () => any; label: string }> = [
  { key: 'hw_miniapp_pages_v2', builder: () => ['洋湖水街', '太平老街', '天心阁古玩城'].map(buildHomePage), label: '首页(mall)' },
  { key: 'point_mall_decorations', builder: buildPointsPage, label: '积分商城(pointMall)' },
  { key: 'member_page_decorations', builder: buildMemberPage, label: '我的(member)' },
]

/* decorSeed 版本号 — 变了就强制覆盖 localStorage 旧数据 */
const DECOR_SEED_VERSION = '20261209-decor-v19'
const DECOR_SEED_VERSION_KEY = 'hw_decor_seed_version'

export function ensureDecorationSeed() {
  try {
    ensureOrgTreeSeed()       // ← 组织树（楼层/门店）
    ensureCitySeed()          // ← GPS 定位城市
    ensureActivitySeed()      // ← 活动数据
    let injected = 0
    const needReset = localStorage.getItem(DECOR_SEED_VERSION_KEY) !== DECOR_SEED_VERSION
    if (needReset) console.log('[DecorSeed] 版本变更，强制刷新全部种子数据')
    for (const t of SEED_TARGETS) {
      if (needReset) localStorage.removeItem(t.key)
      const raw = localStorage.getItem(t.key)
      const hasValid = raw && (() => {
        try {
          const arr = JSON.parse(raw)
          return Array.isArray(arr) && arr.some((p: any) => p.status === 'published' && p.components?.length > 0)
        } catch { return false }
      })()
      if (!hasValid) {
        const built = t.builder()
        const pages = Array.isArray(built) ? built : [built]
        localStorage.setItem(t.key, JSON.stringify(pages))
        injected++
        console.log(`[DecorSeed] 注入 ${t.label}（${pages.length} 页） → ${t.key}`)
      }
    }
    localStorage.setItem(DECOR_SEED_VERSION_KEY, DECOR_SEED_VERSION)
    if (injected > 0) console.log(`[DecorSeed] 共注入 ${injected} 个页面（版本=${DECOR_SEED_VERSION}）`)
  } catch (e) {
    console.error('[DecorSeed] 注入失败:', e)
  }
}

export function resetDecorationSeed() {
  try {
    for (const t of SEED_TARGETS) localStorage.removeItem(t.key)
    ensureDecorationSeed()
  } catch {}
}
