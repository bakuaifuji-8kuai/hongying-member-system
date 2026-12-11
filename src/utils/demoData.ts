// Auto-generated from online COS bundle
// 数据版本：v7（车牌绑定记录字段已对齐 customerName/phone/status）

export type DemoItem = Record<string, any>;

export const DATASETS: Record<string, DemoItem[]> = {
  members: [
  {
    "id": "M001",
    "nickname": "张伟",
    "phone": "188****7928",
    "level": "黄金会员",
    "points": 12580,
    "growth": 8500,
    "status": "正常",
    "registerTime": "2025-12-15 10:30:00",
    "avatar": ""
  },
  {
    "id": "M002",
    "nickname": "李娜",
    "phone": "139****5678",
    "level": "白银会员",
    "points": 6820,
    "growth": 3200,
    "status": "正常",
    "registerTime": "2026-01-08 14:20:00",
    "avatar": ""
  },
  {
    "id": "M003",
    "nickname": "王芳",
    "phone": "136****9012",
    "level": "钻石会员",
    "points": 35200,
    "growth": 18000,
    "status": "正常",
    "registerTime": "2025-08-20 09:15:00",
    "avatar": ""
  },
  {
    "id": "M004",
    "nickname": "刘强",
    "phone": "137****3456",
    "level": "普通会员",
    "points": 320,
    "growth": 150,
    "status": "正常",
    "registerTime": "2026-07-01 16:45:00",
    "avatar": ""
  },
  {
    "id": "M005",
    "nickname": "陈静",
    "phone": "135****7890",
    "level": "黄金会员",
    "points": 9860,
    "growth": 5200,
    "status": "正常",
    "registerTime": "2026-02-14 11:00:00",
    "avatar": ""
  },
  {
    "id": "M006",
    "nickname": "赵磊",
    "phone": "186****6789",
    "level": "白银会员",
    "points": 4150,
    "growth": 2100,
    "status": "正常",
    "registerTime": "2026-04-22 13:30:00",
    "avatar": ""
  },
  {
    "id": "M007",
    "nickname": "孙丽",
    "phone": "159****0123",
    "level": "钻石会员",
    "points": 28900,
    "growth": 14500,
    "status": "冻结",
    "registerTime": "2025-06-10 08:45:00",
    "avatar": ""
  },
  {
    "id": "M008",
    "nickname": "周军",
    "phone": "189****4567",
    "level": "普通会员",
    "points": 80,
    "growth": 40,
    "status": "正常",
    "registerTime": "2026-08-01 20:10:00",
    "avatar": ""
  },
  {
    "id": "M009",
    "nickname": "吴敏",
    "phone": "133****8901",
    "level": "黄金会员",
    "points": 15600,
    "growth": 9200,
    "status": "正常",
    "registerTime": "2025-11-05 15:25:00",
    "avatar": ""
  },
  {
    "id": "M010",
    "nickname": "郑涛",
    "phone": "158****2345",
    "level": "白银会员",
    "points": 5430,
    "growth": 2800,
    "status": "正常",
    "registerTime": "2026-03-18 12:00:00",
    "avatar": ""
  }
],
  merchants: [
  {
    "id": "SHOP001",
    "name": "洋湖水街-瑞幸咖啡",
    "category": "餐饮",
    "owner": "张伟",
    "phone": "400-888-0001",
    "status": "营业中",
    "createTime": "2025-01-10 09:00:00"
  },
  {
    "id": "SHOP002",
    "name": "洋湖水街-海底捞火锅",
    "category": "零售",
    "owner": "李娜",
    "phone": "400-888-0002",
    "status": "营业中",
    "createTime": "2025-03-15 10:00:00"
  },
  {
    "id": "SHOP003",
    "name": "洋湖水街-喜茶",
    "category": "数码",
    "owner": "王芳",
    "phone": "400-888-0003",
    "status": "营业中",
    "createTime": "2025-05-20 08:30:00"
  },
  {
    "id": "SHOP004",
    "name": "天心阁古玩城-吉野家",
    "category": "家居",
    "owner": "刘强",
    "phone": "400-888-0004",
    "status": "营业中",
    "createTime": "2025-07-01 14:00:00"
  },
  {
    "id": "SHOP005",
    "name": "天心阁古玩城-CoCo都可茶饮",
    "category": "美妆",
    "owner": "陈静",
    "phone": "400-888-0005",
    "status": "休息中",
    "createTime": "2025-09-10 11:00:00"
  }
],
  parkingLots: [
  {
    "id": "PARK001",
    "name": "洋湖水街A区停车场",
    "address": "洋湖水街A区地下1层",
    "totalSpots": 500,
    "availableSpots": 128,
    "rate": "5元/小时",
    "status": "营业中",
    "createTime": "2025-01-01 00:00:00"
  },
  {
    "id": "PARK002",
    "name": "洋湖水街B区停车场",
    "address": "洋湖水街B区地下2层",
    "totalSpots": 380,
    "availableSpots": 56,
    "rate": "5元/小时",
    "status": "营业中",
    "createTime": "2025-06-01 00:00:00"
  },
  {
    "id": "PARK003",
    "name": "洋湖水街地面停车场",
    "address": "洋湖水街1号楼前",
    "totalSpots": 80,
    "availableSpots": 12,
    "rate": "8元/小时",
    "status": "营业中",
    "createTime": "2025-03-15 00:00:00"
  }
],
  parkingPlates: [
  {
    "id": "PLATE001",
    "memberId": "M001",
    "customerName": "张伟",
    "phone": "188****7928",
    "plateNo": "浙A·88888",
    "type": "家用",
    "isDefault": true,
    "status": "已绑定",
    "bindTime": "2026-01-15 10:00:00"
  },
  {
    "id": "PLATE002",
    "memberId": "M002",
    "customerName": "李娜",
    "phone": "139****5678",
    "plateNo": "浙B·66666",
    "type": "家用",
    "isDefault": true,
    "status": "已绑定",
    "bindTime": "2026-02-20 14:00:00"
  },
  {
    "id": "PLATE003",
    "memberId": "M003",
    "customerName": "王芳",
    "phone": "136****9012",
    "plateNo": "浙C·12345",
    "type": "商务",
    "isDefault": true,
    "status": "已绑定",
    "bindTime": "2026-03-10 09:00:00"
  },
  {
    "id": "PLATE004",
    "memberId": "M003",
    "customerName": "王芳",
    "phone": "136****9012",
    "plateNo": "浙C·99999",
    "type": "家用",
    "isDefault": false,
    "status": "已解绑",
    "bindTime": "2026-05-05 16:00:00"
  },
  {
    "id": "PLATE005",
    "memberId": "M005",
    "customerName": "陈静",
    "phone": "135****7890",
    "plateNo": "浙D·77777",
    "type": "家用",
    "isDefault": true,
    "status": "已绑定",
    "bindTime": "2026-04-18 11:30:00"
  }
],
  parkingDiscounts: [
  {
    "id": "DISC001",
    "name": "会员日5折优惠",
    "type": "折扣",
    "value": 0.5,
    "minConsume": 200,
    "validDays": [
      1,
      3,
      5
    ],
    "status": "启用",
    "createTime": "2026-01-01 00:00:00"
  },
  {
    "id": "DISC002",
    "name": "满300免2小时",
    "type": "免费时长",
    "value": 120,
    "minConsume": 300,
    "validDays": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "status": "启用",
    "createTime": "2026-02-01 00:00:00"
  },
  {
    "id": "DISC003",
    "name": "国庆长假优惠",
    "type": "免费时长",
    "value": 240,
    "minConsume": 500,
    "validDays": [],
    "status": "已停用",
    "createTime": "2025-09-20 00:00:00"
  }
],
  goods: [
  {
    "id": "G001",
    "name": "商务套餐",
    "price": 680,
    "category": "餐饮",
    "stock": 200,
    "merchantId": "SHOP001",
    "status": "在售"
  },
  {
    "id": "G002",
    "name": "夏季连衣裙",
    "price": 2000,
    "category": "服装",
    "stock": 50,
    "merchantId": "SHOP002",
    "status": "在售"
  },
  {
    "id": "G003",
    "name": "无线蓝牙耳机",
    "price": 800,
    "category": "数码",
    "stock": 120,
    "merchantId": "SHOP003",
    "status": "在售"
  },
  {
    "id": "G004",
    "name": "北欧风布艺沙发",
    "price": 3500,
    "category": "家居",
    "stock": 20,
    "merchantId": "SHOP004",
    "status": "在售"
  },
  {
    "id": "G005",
    "name": "家庭聚餐套餐",
    "price": 680,
    "category": "餐饮",
    "stock": 150,
    "merchantId": "SHOP001",
    "status": "在售"
  },
  {
    "id": "G006",
    "name": "保湿精华套装",
    "price": 880,
    "category": "美妆",
    "stock": 200,
    "merchantId": "SHOP005",
    "status": "在售"
  }
],
  growthRules: [
  {
    "id": "GR001",
    "name": "餐饮消费获值",
    "type": "消费获值",
    "ratio": 1,
    "caliper": "actual",
    "dailyLimit": 500,
    "enabled": true,
    "createTime": "2026-01-01 00:00:00"
  },
  {
    "id": "GR002",
    "name": "零售消费获值",
    "type": "消费获值",
    "ratio": 1,
    "caliper": "actual",
    "dailyLimit": 300,
    "enabled": true,
    "createTime": "2026-01-01 00:00:00"
  },
  {
    "id": "GR003",
    "name": "券核销获值",
    "type": "券核销获值",
    "ratio": 1,
    "caliper": "total",
    "dailyLimit": 200,
    "enabled": true,
    "createTime": "2026-03-01 00:00:00"
  },
  {
    "id": "GR004",
    "name": "积分消耗获值",
    "type": "积分获值",
    "pointsPerGrowth": 100,
    "dailyLimit": 50,
    "enabled": true,
    "createTime": "2026-05-01 00:00:00"
  },
  {
    "id": "GR005",
    "name": "活动参与获值",
    "type": "活动获值",
    "mode": "fixed",
    "defaultValue": 50,
    "dailyLimit": 100,
    "enabled": true,
    "createTime": "2026-06-01 00:00:00"
  }
],
  foodStores: [
  {
    "id": "FOOD001",
    "name": "川味轩",
    "category": "川菜",
    "address": "洋湖水街A区3楼",
    "phone": "400-888-1001",
    "tables": 30,
    "status": "营业中",
    "createTime": "2025-02-01 00:00:00"
  },
  {
    "id": "FOOD002",
    "name": "粤味居",
    "category": "粤菜",
    "address": "洋湖水街A区4楼",
    "phone": "400-888-1002",
    "tables": 25,
    "status": "营业中",
    "createTime": "2025-04-15 00:00:00"
  },
  {
    "id": "FOOD003",
    "name": "日料工坊",
    "category": "日料",
    "address": "洋湖水街B区2楼",
    "phone": "400-888-1003",
    "tables": 20,
    "status": "营业中",
    "createTime": "2025-06-01 00:00:00"
  },
  {
    "id": "FOOD004",
    "name": "江南人家",
    "category": "江浙菜",
    "address": "洋湖水街B区3楼",
    "phone": "400-888-1004",
    "tables": 35,
    "status": "休息中",
    "createTime": "2025-08-20 00:00:00"
  },
  {
    "id": "FOOD005",
    "name": "湘味小厨",
    "category": "湘菜",
    "address": "洋湖水街底商",
    "phone": "400-888-1005",
    "tables": 15,
    "status": "营业中",
    "createTime": "2026-01-10 00:00:00"
  }
],
  coupons: [
  {
    "id": "C001",
    "name": "满200减20券",
    "type": "满减券",
    "value": 20,
    "threshold": 200,
    "scope": "全品类",
    "stock": 500,
    "remainCount": 385,
    "startDate": "2026-01-01",
    "endDate": "2026-12-31",
    "status": "上架",
    "issuer": "运营中心"
  },
  {
    "id": "C002",
    "name": "会员日8.5折券",
    "type": "折扣券",
    "value": 0.85,
    "threshold": 0,
    "scope": "百货品类",
    "stock": 300,
    "remainCount": 220,
    "startDate": "2026-01-01",
    "endDate": "2026-12-31",
    "status": "上架",
    "issuer": "运营中心"
  },
  {
    "id": "C003",
    "name": "50元无门槛券",
    "type": "无门槛券",
    "value": 50,
    "threshold": 0,
    "scope": "全品类",
    "stock": 200,
    "remainCount": 158,
    "startDate": "2026-01-01",
    "endDate": "2026-06-30",
    "status": "上架",
    "issuer": "运营中心"
  },
  {
    "id": "C004",
    "name": "百货满500减80券",
    "type": "满减券",
    "value": 80,
    "threshold": 500,
    "scope": "百货品类",
    "stock": 300,
    "remainCount": 280,
    "startDate": "2026-01-01",
    "endDate": "2026-12-31",
    "status": "上架",
    "issuer": "运营中心"
  },
  {
    "id": "C005",
    "name": "超市9折券",
    "type": "折扣券",
    "value": 0.9,
    "threshold": 0,
    "scope": "超市品类",
    "stock": 400,
    "remainCount": 350,
    "startDate": "2026-01-01",
    "endDate": "2026-12-31",
    "status": "上架",
    "issuer": "运营中心"
  },
  {
    "id": "C006",
    "name": "新客满100减15券",
    "type": "满减券",
    "value": 15,
    "threshold": 100,
    "scope": "全品类",
    "stock": 1000,
    "remainCount": 820,
    "startDate": "2026-01-01",
    "endDate": "2026-12-31",
    "status": "上架",
    "issuer": "运营中心"
  },
  {
    "id": "C007",
    "name": "家电满2000减200券",
    "type": "满减券",
    "value": 200,
    "threshold": 2000,
    "scope": "家电品类",
    "stock": 100,
    "remainCount": 92,
    "startDate": "2026-01-01",
    "endDate": "2026-12-31",
    "status": "上架",
    "issuer": "运营中心"
  }
],
  pointsGoods: [
  {
    "id": "PG001",
    "name": "精美陶瓷杯",
    "type": "实物礼品",
    "points": 500,
    "cash": 0,
    "stock": 200,
    "remainStock": 165,
    "image": "cup",
    "category": "生活用品",
    "exchangeMode": "纯积分",
    "limitPerMember": 5,
    "description": "泓盈定制款陶瓷杯，简约设计，送礼自用两相宜"
  },
  {
    "id": "PG002",
    "name": "定制雨伞",
    "type": "实物礼品",
    "points": 300,
    "cash": 0,
    "stock": 300,
    "remainStock": 280,
    "image": "umbrella",
    "category": "生活用品",
    "exchangeMode": "纯积分",
    "limitPerMember": 3,
    "description": "防风防雨双层伞，泓盈LOGO定制"
  },
  {
    "id": "PG003",
    "name": "品牌保温杯",
    "type": "实物礼品",
    "points": 2000,
    "cash": 0,
    "stock": 50,
    "remainStock": 38,
    "image": "bottle",
    "category": "生活用品",
    "exchangeMode": "纯积分",
    "limitPerMember": 2,
    "description": "316不锈钢保温杯，500ml大容量"
  },
  {
    "id": "PG004",
    "name": "满100减20优惠券",
    "type": "优惠券礼品",
    "points": 800,
    "cash": 0,
    "stock": 500,
    "remainStock": 420,
    "image": "coupon",
    "category": "优惠券",
    "exchangeMode": "纯积分",
    "limitPerMember": 10,
    "couponId": "C001"
  },
  {
    "id": "PG005",
    "name": "50元无门槛券",
    "type": "优惠券礼品",
    "points": 2000,
    "cash": 0,
    "stock": 200,
    "remainStock": 180,
    "image": "coupon",
    "category": "优惠券",
    "exchangeMode": "纯积分",
    "limitPerMember": 5,
    "couponId": "C003"
  },
  {
    "id": "PG006",
    "name": "2小时停车券",
    "type": "停车券礼品",
    "points": 600,
    "cash": 0,
    "stock": 1000,
    "remainStock": 850,
    "image": "parking",
    "category": "停车券",
    "exchangeMode": "纯积分",
    "limitPerMember": 10,
    "parkingCouponId": "P001"
  },
  {
    "id": "PG007",
    "name": "4小时停车券",
    "type": "停车券礼品",
    "points": 1200,
    "cash": 0,
    "stock": 500,
    "remainStock": 420,
    "image": "parking",
    "category": "停车券",
    "exchangeMode": "纯积分",
    "limitPerMember": 5,
    "parkingCouponId": "P002"
  },
  {
    "id": "PG008",
    "name": "北欧风香薰套装",
    "type": "实物礼品",
    "points": 5000,
    "cash": 100,
    "stock": 80,
    "remainStock": 62,
    "image": "gift",
    "category": "精品",
    "exchangeMode": "积分+现金",
    "limitPerMember": 2,
    "description": "进口香薰蜡烛礼盒装，送礼佳品"
  }
],
  pointsOrders: [
  {
    "id": "PO20260812001",
    "orderNo": "PO20260812001",
    "memberId": "M009",
    "memberName": "吴敏",
    "goodsId": "PG004",
    "goodsName": "满100减20优惠券",
    "points": 800,
    "cash": 0,
    "quantity": 1,
    "status": "已完成",
    "createTime": "2026-08-12 16:45:00",
    "completeTime": "2026-08-12 16:45:00"
  },
  {
    "id": "PO20260813001",
    "orderNo": "PO20260813001",
    "memberId": "M001",
    "memberName": "张伟",
    "goodsId": "PG001",
    "goodsName": "精美陶瓷杯",
    "points": 500,
    "cash": 0,
    "quantity": 2,
    "status": "待发货",
    "createTime": "2026-08-13 10:30:00",
    "completeTime": ""
  },
  {
    "id": "PO20260811001",
    "orderNo": "PO20260811001",
    "memberId": "M005",
    "memberName": "陈静",
    "goodsId": "PG006",
    "goodsName": "2小时停车券",
    "points": 600,
    "cash": 0,
    "quantity": 3,
    "status": "已完成",
    "createTime": "2026-08-11 14:20:00",
    "completeTime": "2026-08-11 14:20:00"
  },
  {
    "id": "PO20260813002",
    "orderNo": "PO20260813002",
    "memberId": "M003",
    "memberName": "王芳",
    "goodsId": "PG008",
    "goodsName": "北欧风香薰套装",
    "points": 5000,
    "cash": 100,
    "quantity": 1,
    "status": "已完成",
    "createTime": "2026-08-13 09:15:00",
    "completeTime": "2026-08-13 09:15:00"
  }
],
};

export const DATA_VERSION = 'v7';
const STORAGE_PREFIX = 'hw_demo_';

export const localDb = {
  initIfEmpty(key: string, defaultData: any[]): any[] {
    const dataKey = STORAGE_PREFIX + key;
    const stored = localStorage.getItem(dataKey);
    const storedVer = localStorage.getItem(STORAGE_PREFIX + 'version');
    if (!stored || storedVer !== DATA_VERSION) {
      localStorage.setItem(dataKey, JSON.stringify(defaultData));
      localStorage.setItem(STORAGE_PREFIX + 'version', DATA_VERSION);
      return defaultData;
    }
    try { return JSON.parse(stored); } catch {
      localStorage.setItem(dataKey, JSON.stringify(defaultData));
      return defaultData;
    }
  },
  all<T = any>(key: string): T[] {
    return JSON.parse(localStorage.getItem(STORAGE_PREFIX + key) || '[]');
  },
  save<T>(key: string, items: T[]): void {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(items));
  },
  upsert<T extends { id: string }>(key: string, item: T): T[] {
    const items = (this as any).all(key);
    const idx = items.findIndex(i => String(i.id) === String(item.id));
    if (idx >= 0) { items[idx] = { ...items[idx], ...item }; } else { items.unshift(item); }
    this.save(key, items);
    return items;
  },
  remove(key: string, id: string): void {
    const items = this.all(key).filter(i => String((i as any).id) !== String(id));
    this.save(key, items);
  },
  query<T>(key: string, where: Partial<T>): T[] {
    return (this as any).all(key).filter(item =>
      Object.entries(where).every(([k, v]) => (item as any)[k] === v)
    );
  },
  resetAll(): void {
    Object.keys(DATASETS).forEach(key => {
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(DATASETS[key]));
    });
    localStorage.setItem(STORAGE_PREFIX + 'version', DATA_VERSION);
  },
};

export function initAllDemoData(): void {
  Object.entries(DATASETS).forEach(([key, items]) => {
    localDb.initIfEmpty(key, items);
  });
}

export default { DATASETS, DATA_VERSION, localDb, initAllDemoData };
