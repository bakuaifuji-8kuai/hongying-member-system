/** 组织架构种子数据 */
export interface OrgNode {
  id: string; label: string;
  type: 'commercial' | 'building' | 'floor' | 'store';
  code?: string; status: 'active' | 'closed';
  children?: OrgNode[];
  businessType?: string; leaseStart?: string; leaseEnd?: string;
  manager?: string; phone?: string;
  floorNo?: string; area?: number;
  buildingNo?: string; floorCount?: number;
  address?: string; createTime?: string;
  /** 商业体所在城市（装修器商业体下拉展示用） */
  city?: string;
  /** 商业体经纬度（必填，地图/定位用） */
  longitude?: number; latitude?: number;

  // === 门店扩展字段（商家助手同步 + 经营统计）===
  /** 一键拨号（可与 phone 不同，去掉横杠） */
  dialNumber?: string;
  /** 营业时间 */
  hours?: string;
  /** 详细地址（跨楼层） */
  storeAddress?: string;
  /** 人均消费 */
  avgCost?: number;
  /** 菜系列表 */
  cuisines?: string[];
  /** 菜品数量 */
  dishesCount?: number;
  /** 门店故事 */
  story?: string;
  /** 评分 1-5 */
  rating?: number;
  /** 标签 */
  tags?: string[];
  /** 今日订单数（经营统计） */
  todayOrders?: number;
  /** 今日营收 ¥（经营统计） */
  todayRevenue?: number;
  /** 是否新店 */
  isNew?: boolean;
  /** 是否热门 */
  isHot?: boolean;
}

export const orgTreeSeed: OrgNode[] = [
  {
    id: 'org-kaide', label: '洋湖水街商业体', type: 'commercial', code: 'COM-001', status: 'active',
    address: '湖南省长沙市岳麓区河西商圈', createTime: '2025-01-01 00:00:00', city: '长沙', longitude: 112.9421, latitude: 28.1462,
    children: [
      {
        id: 'org-kaide-a', label: 'A座', type: 'building', code: 'BD-A01', status: 'active', buildingNo: 'A座', floorCount: 8, createTime: '2025-01-01 00:00:00',
        children: [
          {
            id: 'org-kaide-a-f1', label: '1F', type: 'floor', code: 'FL-A01-1F', status: 'active', floorNo: '1F', area: 1800,
            children: [
              { id: 'org-kaide-a-f1-01', label: '洋湖水街-瑞幸咖啡', type: 'store', code: 'ST-001', status: 'active', businessType: '饮品甜点', leaseStart: '2025-01-15', leaseEnd: '2027-01-14', manager: '张伟', phone: '400-888-0001', createTime: '2025-01-15 09:00:00', dialNumber: '4008880001', hours: '07:00-22:00', longitude: 112.9418, latitude: 28.1465, storeAddress: '长沙市岳麓区河西商圈洋湖水街A座1F-01号', avgCost: 22, cuisines: ['咖啡茶饮'], dishesCount: 48, story: '以「自提+外送」为核心模式，主打高性价比精品咖啡，全国门店超万家。', rating: 4.7, tags: ['连锁', '24小时', '自提免排队'], todayOrders: 680, todayRevenue: 18950, isHot: true },
              { id: 'org-kaide-a-f1-02', label: '洋湖水街-喜茶', type: 'store', code: 'ST-003', status: 'active', businessType: '饮品甜点', leaseStart: '2025-05-20', leaseEnd: '2027-05-19', manager: '王芳', phone: '400-888-0003', createTime: '2025-05-20 08:30:00', dialNumber: '4008880003', hours: '10:00-22:00', longitude: 112.9424, latitude: 28.146, storeAddress: '长沙市岳麓区河西商圈洋湖水街A座1F-03号', avgCost: 28, cuisines: ['茶饮'], dishesCount: 62, story: '灵感之茶，坚持「鲜果+鲜奶+现制」的匠心品质。', rating: 4.8, tags: ['网红', '排队王'], todayOrders: 520, todayRevenue: 15680, isHot: true },
            ]
          },
          {
            id: 'org-kaide-a-f2', label: '2F', type: 'floor', code: 'FL-A01-2F', status: 'active', floorNo: '2F', area: 2200,
            children: [
              { id: 'org-kaide-a-f2-01', label: '洋湖水街-海底捞火锅', type: 'store', code: 'ST-002', status: 'active', businessType: '火锅烧烤', leaseStart: '2025-03-15', leaseEnd: '2026-09-14', manager: '李娜', phone: '400-888-0002', createTime: '2025-03-15 10:00:00', dialNumber: '4008880002', hours: '10:00-22:00', longitude: 112.9419, latitude: 28.1463, storeAddress: '长沙市岳麓区河西商圈洋湖水街A座2F-01号', avgCost: 128, cuisines: ['火锅', '川菜'], dishesCount: 96, story: '服务至上的火锅品牌，川味麻辣汤底 + 招牌虾滑，生日还送蛋糕。', rating: 4.6, tags: ['排队王', '生日福利', '儿童友好'], todayOrders: 320, todayRevenue: 41260 },
            ]
          }
        ]
      },
      {
        id: 'org-kaide-b', label: 'B座', type: 'building', code: 'BD-B01', status: 'active', buildingNo: 'B座', floorCount: 12, createTime: '2025-01-01 00:00:00',
        children: [
          {
            id: 'org-kaide-b-f1', label: '1F', type: 'floor', code: 'FL-B01-1F', status: 'active', floorNo: '1F', area: 2000,
            children: [
              { id: 'org-kaide-b-f1-01', label: '洋湖水街-屈臣氏', type: 'store', code: 'ST-006', status: 'active', businessType: '美妆护肤', leaseStart: '2025-02-01', leaseEnd: '2027-01-31', manager: '赵磊', phone: '400-888-0006', createTime: '2025-02-01 09:00:00', dialNumber: '4008880006', hours: '10:00-22:00', longitude: 112.9426, latitude: 28.1461, storeAddress: '长沙市岳麓区河西商圈洋湖水街B座1F-06号', avgCost: 85, cuisines: [], dishesCount: 1200, story: '全国领先的保健及美容产品零售商，汇聚全球美妆个护名品。', rating: 4.4, tags: ['大牌云集', '会员专享'], todayOrders: 156, todayRevenue: 13260 },
              { id: 'org-kaide-b-f1-02', label: '洋湖水街-优衣库', type: 'store', code: 'ST-007', status: 'active', businessType: '服饰鞋包', leaseStart: '2025-04-01', leaseEnd: '2027-03-31', manager: '孙丽', phone: '400-888-0007', createTime: '2025-04-01 09:00:00', dialNumber: '4008880007', hours: '10:00-22:00', longitude: 112.9428, latitude: 28.1464, storeAddress: '长沙市岳麓区河西商圈洋湖水街B座1F-07号', avgCost: 180, cuisines: [], dishesCount: 2800, story: '「服适人生」LifeWear 理念，简约百搭的基础款满足日常所需。', rating: 4.5, tags: ['基础款', '面料舒适'], todayOrders: 210, todayRevenue: 37800 },
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'org-bixiang', label: '天心阁古玩城商业体', type: 'commercial', code: 'COM-002', status: 'active',
    address: '湖南省长沙市天心区白沙路', createTime: '2025-01-01 00:00:00', city: '长沙', longitude: 112.9829, latitude: 28.1831,
    children: [
      {
        id: 'org-bixiang-a', label: 'A栋', type: 'building', code: 'BD-C01', status: 'active', buildingNo: 'A栋', floorCount: 4, createTime: '2025-01-01 00:00:00',
        children: [
          {
            id: 'org-bixiang-a-f1', label: '1F', type: 'floor', code: 'FL-C01-1F', status: 'active', floorNo: '1F', area: 1500,
            children: [
              { id: 'org-bixiang-a-f1-01', label: '天心阁古玩城-吉野家', type: 'store', code: 'ST-004', status: 'active', businessType: '快餐小吃', leaseStart: '2025-07-01', leaseEnd: '2026-06-30', manager: '刘强', phone: '400-888-0004', createTime: '2025-07-01 14:00:00', dialNumber: '4008880004', hours: '07:00-22:00', longitude: 112.9826, latitude: 28.1834, storeAddress: '长沙市天心区白沙路天心阁古玩城A栋1F-04号', avgCost: 38, cuisines: ['日料', '快餐'], dishesCount: 42, story: '日式经典牛肉饭，汤汁浓郁，牛肉嫩滑，15 分钟快速出餐。', rating: 4.3, tags: ['快速出餐', '性价比高'], todayOrders: 890, todayRevenue: 33820, isNew: true },
              { id: 'org-bixiang-a-f1-02', label: '天心阁古玩城-CoCo都可茶饮', type: 'store', code: 'ST-005', status: 'closed', businessType: '饮品甜点', leaseStart: '2025-09-10', leaseEnd: '2026-03-09', manager: '陈静', phone: '400-888-0005', createTime: '2025-09-10 11:00:00', dialNumber: '4008880005', hours: '暂停营业', longitude: 112.9831, latitude: 28.1829, storeAddress: '长沙市天心区白沙路天心阁古玩城A栋1F-05号', avgCost: 18, cuisines: ['茶饮'], dishesCount: 50, story: '', rating: 4.0, tags: ['停业装修'], todayOrders: 0, todayRevenue: 0 },
            ]
          }
        ]
      }
    ]
  }
,
  {
    id: 'org-taiping', label: '太平老街商业体', type: 'commercial', code: 'COM-003', status: 'active',
    address: '湖南省长沙市天心区太平街', createTime: '2025-01-01 00:00:00', city: '长沙', longitude: 112.9759, latitude: 28.1948,
    children: [
      {
        id: 'org-taiping-a', label: '主街', type: 'building', code: 'BD-T01', status: 'active', buildingNo: '主街', floorCount: 2, createTime: '2025-01-01 00:00:00',
        children: [
          {
            id: 'org-taiping-a-f1', label: '1F', type: 'floor', code: 'FL-T01-1F', status: 'active', floorNo: '1F', area: 2600,
            children: [
              { id: 'org-taiping-a-f1-01', label: '太平老街-茶颜悦色', type: 'store', code: 'ST-T01', status: 'active', businessType: '饮品甜点', leaseStart: '2025-02-01', leaseEnd: '2027-01-31', manager: '周敏', phone: '400-888-1001', createTime: '2025-02-01 09:00:00', dialNumber: '4008881001', hours: '09:00-23:00', longitude: 112.9756, latitude: 28.1952, storeAddress: '长沙市天心区太平街主街1F-01号', avgCost: 20, cuisines: ['茶饮'], dishesCount: 36, story: '长沙本土茶饮代表，中式鲜茶与国风包装深受年轻客群喜爱。', rating: 4.9, tags: ['网红', '长沙必打卡'], todayOrders: 960, todayRevenue: 22600, isHot: true },
              { id: 'org-taiping-a-f1-02', label: '太平老街-黑色经典臭豆腐', type: 'store', code: 'ST-T02', status: 'active', businessType: '快餐小吃', leaseStart: '2025-03-10', leaseEnd: '2027-03-09', manager: '吴刚', phone: '400-888-1002', createTime: '2025-03-10 10:00:00', dialNumber: '4008881002', hours: '10:00-22:30', longitude: 112.9761, latitude: 28.1945, storeAddress: '长沙市天心区太平街主街1F-08号', avgCost: 15, cuisines: ['长沙小吃'], dishesCount: 12, story: '长沙臭豆腐金字招牌，外焦里嫩，闻起来臭吃起来香。', rating: 4.6, tags: ['长沙小吃', '排队王'], todayOrders: 830, todayRevenue: 12450, isHot: true },
              { id: 'org-taiping-a-f1-03', label: '太平老街-贾谊故居文创店', type: 'store', code: 'ST-T03', status: 'active', businessType: '零售购物', leaseStart: '2025-04-01', leaseEnd: '2027-03-31', manager: '孙丽', phone: '400-888-1003', createTime: '2025-04-01 14:00:00', dialNumber: '4008881003', hours: '09:00-21:00', longitude: 112.9764, latitude: 28.195, storeAddress: '长沙市天心区太平街主街1F-15号', avgCost: 45, cuisines: ['文创零售'], dishesCount: 80, story: '依托贾谊故居历史文化IP，主打湖湘文创伴手礼。', rating: 4.4, tags: ['文创', '伴手礼'], todayOrders: 210, todayRevenue: 9450 }
            ]
          }
        ]
      }
    ]
  }
]
