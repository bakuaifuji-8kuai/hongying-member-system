const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 8080;
const HOST = process.env.HOST || '0.0.0.0';
const SECRET = 'hongying-mock-secret-2024';

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// ============ /api/v1 -> /v1 路径重写（兼容前端 baseURL）============
app.use((req, res, next) => {
  if (req.url.startsWith('/api/v1/')) {
    req.url = req.url.replace('/api/v1/', '/v1/');
  } else if (req.url === '/api/v1') {
    req.url = '/v1';
  }
  next();
});

// ============ Response wrapper middleware ============
app.use((req, res, next) => {
  const originalJson = res.json.bind(res);
  res.json = (body) => {
    // If it's already a standard envelope {code: number, message, data}, return as-is.
    // Use typeof number to avoid false-positive on items that carry a `code` STRING field
    // (e.g. member-level 'code', system-role 'code').
    if (body && typeof body === 'object' && typeof body.code === 'number' && 'message' in body) {
      return originalJson(body);
    }
    // Paginated array → {code, message, data: {list, total, page, pageSize}}
    if (Array.isArray(body) && req._pagination) {
      const { page, pageSize } = req._pagination;
      const total = body.length;
      const start = (page - 1) * pageSize;
      const list = body.slice(start, start + pageSize);
      return originalJson({ code: 200, message: 'success', data: { list, total, page, pageSize } });
    }
    // Plain object/array → wrap
    return originalJson({ code: 200, message: 'success', data: body });
  };
  next();
});

// ============ Auth ============
const USERS = {
  admin: { id: 1, username: 'admin', password: 'admin', name: '超级管理员', role: 'admin' }
};

app.post('/v1/auth/login', (req, res) => {
  const { username, password } = req.body || {};
  const u = USERS[username];
  if (!u || u.password !== password) {
    return res.status(401).json({ code: 401, message: '用户名或密码错误', data: null });
  }
  const token = jwt.sign({ sub: u.username, userId: u.id }, SECRET, { expiresIn: '12h' });
  res.json({
    code: 200, message: 'success',
    data: { token, tokenType: 'Bearer', expiresIn: 43200, userInfo: { id: u.id, username: u.username, name: u.name, role: u.role } }
  });
});

app.get('/v1/auth/userinfo', auth, (req, res) => {
  const u = USERS[req.user.sub];
  res.json({ id: u.id, username: u.username, name: u.name, role: u.role, permissions: ['*'] });
});

app.post('/v1/auth/logout', (req, res) => {
  res.json({ code: 200, message: 'success', data: null });
});

function auth(req, res, next) {
  // 古玩城摊位演示接口免登录（商家助手端演示用，仅 /v1/booth/*）
  if (req.path.startsWith("/v1/booth/")) {
    req.user = { sub: "booth-demo", userId: 0, role: "merchant" };
    return next();
  }
  // 会员投诉演示接口免登录（会员/商户/后台三端演示，仅 /v1/complaint/*）
  if (req.path.startsWith("/v1/complaint/")) {
    req.user = { sub: "complaint-demo", userId: 0, role: "demo" };
    return next();
  }
  // 店铺经营报表演示接口免登录（演示数据，无敏感信息；前端页面刷新前旧代码不带token也能出数）
  if (req.path.startsWith("/v1/store/report/")) {
    req.user = { sub: "report-demo", userId: 0, role: "admin" };
    return next();
  }
  const h = req.headers.authorization || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : null;
  if (!token) return res.status(401).json({ code: 401, message: "未登录", data: null });
  // 演示模式：mock_admin_token 直接放行
  if (token === "mock_admin_token") {
    req.user = { sub: "admin", userId: 1, role: "admin" };
    return next();
  }
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch (e) {
    return res.status(401).json({ code: 401, message: "token无效", data: null });
  }
}
// ============ Pagination parser ============
app.use((req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const pageSize = parseInt(req.query.pageSize) || 10;
  req._pagination = { page, pageSize };
  next();
});

// ============ Generic in-memory data store ============
// Each module: { fields, data, autoIncrement }
const modules = {};

// ============ 文件持久化（Node 环境无 localStorage，用 JSON 文件兜底）============
const DATA_FILE = path.join(__dirname, 'mock-data.json');

function saveAllModules() {
  try {
    const snapshot = {};
    for (const [name, m] of Object.entries(modules)) {
      snapshot[name] = { fields: m.fields, data: m.data, nextId: m.nextId };
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(snapshot, null, 2), 'utf8');
  } catch (e) {
    console.warn('[mock-server] saveAllModules 失败:', e.message);
  }
}

function loadAllModules() {
  try {
    if (!fs.existsSync(DATA_FILE)) return null;
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch { return null; }
}

// 启动时尝试加载持久化数据
const savedSnapshot = loadAllModules();

function defineModule(name, fields, seedData = []) {
  let data, nextId;
  if (savedSnapshot && savedSnapshot[name]) {
    // 从持久化文件恢复（admin 上次编辑过的数据）
    data = savedSnapshot[name].data || [];
    nextId = savedSnapshot[name].nextId || data.length + 1;
  } else {
    data = seedData.map((item, idx) => ({ id: idx + 1, ...item }));
    nextId = data.length + 1;
  }
  modules[name] = { fields, data, nextId };
}

function getModule(name) { return modules[name]; }

// ============ Generic CRUD factory ============
function crudRouter(moduleName) {
  const router = express.Router();
  router.use(auth);

  // List
  router.get('/', (req, res) => {
    const m = getModule(moduleName);
    if (!m) return res.status(404).json({ code: 404, message: '模块不存在', data: null });
    let list = [...m.data];
    // Simple filter: any query param matching a field name
    for (const [k, v] of Object.entries(req.query)) {
      if (['page', 'pageSize'].includes(k)) continue;
      list = list.filter(item => String(item[k] ?? '').toLowerCase().includes(String(v).toLowerCase()));
    }
    // Simple sort by id desc
    list.sort((a, b) => b.id - a.id);
    res.json(list);
  });

  // Get one
  router.get('/:id', (req, res) => {
    const m = getModule(moduleName);
    const item = m.data.find(x => x.id === parseInt(req.params.id));
    if (!item) return res.status(404).json({ code: 404, message: '不存在', data: null });
    res.json(item);
  });

  // Create
  router.post('/', (req, res) => {
    const m = getModule(moduleName);
    const now = new Date().toISOString().slice(0, 19).replace('T', ' ');
    const newItem = { id: m.nextId++, ...req.body, createdAt: now, updatedAt: now };
    m.data.push(newItem);
    saveAllModules();
    res.json(newItem);
  });

  // Update
  router.put('/:id', (req, res) => {
    const m = getModule(moduleName);
    const idx = m.data.findIndex(x => x.id === parseInt(req.params.id));
    if (idx === -1) return res.status(404).json({ code: 404, message: '不存在', data: null });
    const now = new Date().toISOString().slice(0, 19).replace('T', ' ');
    m.data[idx] = { ...m.data[idx], ...req.body, id: m.data[idx].id, updatedAt: now };
    saveAllModules();
    res.json(m.data[idx]);
  });

  // Delete
  router.delete('/:id', (req, res) => {
    const m = getModule(moduleName);
    const idx = m.data.findIndex(x => x.id === parseInt(req.params.id));
    if (idx === -1) return res.status(404).json({ code: 404, message: '不存在', data: null });
    const [removed] = m.data.splice(idx, 1);
    saveAllModules();
    res.json({ success: true, removed });
  });

  // Batch delete
  router.post('/batch-delete', (req, res) => {
    const m = getModule(moduleName);
    const ids = req.body.ids || [];
    m.data = m.data.filter(x => !ids.includes(x.id));
    saveAllModules();
    res.json({ success: true, count: ids.length });
  });

  // Toggle status
  router.post('/:id/toggle-status', (req, res) => {
    const m = getModule(moduleName);
    const item = m.data.find(x => x.id === parseInt(req.params.id));
    if (!item) return res.status(404).json({ code: 404, message: '不存在', data: null });
    item.status = item.status === 'enabled' ? 'disabled' : 'enabled';
    item.updatedAt = new Date().toISOString().slice(0, 19).replace('T', ' ');
    saveAllModules();
    res.json(item);
  });

  return router;
}

// ============ Module definitions with seed data ============

// 会员数字化
defineModule('member/level', ['name', 'code', 'minPoints', 'discount', 'status', 'themeColor'], [
  { name: '普通会员', code: 'NORMAL', minPoints: 0, discount: 1.0, status: 'enabled', themeColor: '#A88A4F' },
  { name: '银卡会员', code: 'SILVER', minPoints: 1000, discount: 0.95, status: 'enabled', themeColor: '#C0B8A4' },
  { name: '金卡会员', code: 'GOLD', minPoints: 5000, discount: 0.9, status: 'enabled', themeColor: '#C9A86A' },
  { name: '钻石会员', code: 'DIAMOND', minPoints: 20000, discount: 0.85, status: 'enabled', themeColor: '#E0C896' }
]);

defineModule('member/list', ['name', 'wechatName', 'phone', 'cardNo', 'gender', 'birthday', 'age', 'address', 'occupation', 'hobby', 'email', 'level', 'points', 'status', 'becomeTime', 'cardTime', 'firstLoginTime', 'guide', 'tags', 'remark', 'registerSource', 'mailProvince', 'mailCity', 'mailDistrict', 'mailDetail'], [
  { name: '林小红', wechatName: '小红🌸', phone: '13900139001', cardNo: 'LW00001', gender: '女', birthday: '1990-05-15', age: 34, address: '深圳市南山区', occupation: '金融', hobby: '健身、电影', email: 'linxh@example.com', level: '钻石会员', points: 6200, status: 'enabled', becomeTime: '2026-01-15 10:25:30', cardTime: '2026-01-20 09:30:00', firstLoginTime: '2026-01-10 14:20:15', guide: '张伟', tags: '高价值,活跃,VIP', remark: '重要VIP客户', registerSource: '洋湖水街旗舰店', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { name: '陈志强', wechatName: '陈先生', phone: '13900139002', cardNo: 'LW00002', gender: '男', birthday: '1985-08-20', age: 39, address: '深圳市福田区', occupation: 'IT', hobby: '数码、阅读', email: 'chenzq@example.com', level: '金卡会员', points: 4500, status: 'enabled', becomeTime: '2026-02-18 15:18:45', cardTime: '2026-02-20 10:15:00', firstLoginTime: '2026-02-15 16:40:22', guide: '李娜', tags: '活跃', remark: '', registerSource: '奥特莱斯', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { name: '黄丽萍', wechatName: '萍萍', phone: '13900139003', cardNo: 'LW00003', gender: '女', birthday: '1992-03-10', age: 33, address: '深圳市罗湖区', occupation: '教师', hobby: '旅游、美食', email: 'huanglp@example.com', level: '银卡会员', points: 1500, status: 'enabled', becomeTime: '2026-03-22 11:30:22', cardTime: '2026-03-25 09:45:00', firstLoginTime: '2026-03-20 13:10:30', guide: '张伟', tags: '新会员', remark: '', registerSource: '天心阁古玩城', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { name: '王晓明', wechatName: '小明', phone: '13900139004', cardNo: 'LW00004', gender: '男', birthday: '1988-11-25', age: 37, address: '深圳市宝安区', occupation: '制造业', hobby: '运动', email: 'wangxm@example.com', level: '普通会员', points: 200, status: 'disabled', becomeTime: '2026-04-05 14:25:18', cardTime: '', firstLoginTime: '2026-04-05 18:30:45', guide: '王芳', tags: '沉睡', remark: '长期未消费', registerSource: '南郊生活广场', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { name: '赵敏', wechatName: '敏敏特穆尔', phone: '13900139005', cardNo: 'LW00005', gender: '女', birthday: '1995-02-14', age: 30, address: '深圳市龙岗区', occupation: '设计', hobby: '摄影、咖啡', email: 'zhaomin@example.com', level: '金卡会员', points: 3800, status: 'enabled', becomeTime: '2026-04-19 16:45:18', cardTime: '2026-04-22 11:20:00', firstLoginTime: '2026-04-18 09:15:10', guide: '刘强', tags: '高价值,活跃', remark: '', registerSource: '洋湖水街旗舰店', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { name: '周建华', wechatName: '建华', phone: '13900139006', cardNo: 'LW00006', gender: '男', birthday: '1980-07-08', age: 44, address: '深圳市龙华区', occupation: '管理', hobby: '高尔夫', email: 'zhoujh@example.com', level: '钻石会员', points: 8900, status: 'enabled', becomeTime: '2026-05-08 09:30:12', cardTime: '2026-05-10 15:00:00', firstLoginTime: '2026-05-05 14:25:33', guide: '李娜', tags: 'VIP,高价值', remark: '', registerSource: '奥特莱斯', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { name: '吴美玲', wechatName: '美玲', phone: '13900139007', cardNo: 'LW00007', gender: '女', birthday: '1993-09-18', age: 32, address: '深圳市光明区', occupation: '医疗', hobby: '瑜伽', email: 'wuml@example.com', level: '银卡会员', points: 1200, status: 'enabled', becomeTime: '2026-05-20 13:20:33', cardTime: '2026-05-25 10:30:00', firstLoginTime: '2026-05-18 11:45:22', guide: '陈静', tags: '活跃,新会员', remark: '', registerSource: '天心阁古玩城', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { name: '郑文斌', wechatName: '文斌', phone: '13900139008', cardNo: 'LW00008', gender: '男', birthday: '1990-12-03', age: 35, address: '深圳市坪山区', occupation: '物流', hobby: '游戏', email: 'zhengwb@example.com', level: '普通会员', points: 350, status: 'enabled', becomeTime: '2026-06-01 15:45:08', cardTime: '', firstLoginTime: '2026-06-01 20:10:15', guide: '王芳', tags: '新会员', remark: '', registerSource: '南郊生活广场', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { name: '孙丽', wechatName: '丽丽', phone: '13900139009', cardNo: 'LW00009', gender: '女', birthday: '1987-04-22', age: 38, address: '深圳市大鹏区', occupation: '零售', hobby: '烘焙', email: 'sunli@example.com', level: '金卡会员', points: 5200, status: 'enabled', becomeTime: '2026-06-12 10:15:22', cardTime: '2026-06-15 09:20:00', firstLoginTime: '2026-06-10 16:30:40', guide: '刘强', tags: '活跃,高价值', remark: '', registerSource: '洋湖水街旗舰店', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { name: '冯刚', wechatName: '刚哥', phone: '13900139010', cardNo: 'LW00010', gender: '男', birthday: '1978-10-12', age: 46, address: '深圳市南山区', occupation: '建筑', hobby: '钓鱼', email: 'fenggang@example.com', level: '钻石会员', points: 9800, status: 'enabled', becomeTime: '2026-06-25 14:50:45', cardTime: '2026-06-28 11:15:00', firstLoginTime: '2026-06-20 08:45:12', guide: '张伟', tags: 'VIP,高价值,活跃', remark: '', registerSource: '奥特莱斯', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { name: '林雪', wechatName: '小雪', phone: '13900139011', cardNo: 'LW00011', gender: '女', birthday: '1996-12-08', age: 28, address: '深圳市福田区', occupation: '学生', hobby: '音乐', email: 'linxue@example.com', level: '银卡会员', points: 800, status: 'enabled', becomeTime: '2026-07-10 09:20:30', cardTime: '2026-07-12 14:30:00', firstLoginTime: '2026-07-08 19:15:45', guide: '陈静', tags: '新会员', remark: '', registerSource: '天心阁古玩城', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' },
  { name: '刘海峰', wechatName: '海峰', phone: '13900139012', cardNo: 'LW00012', gender: '男', birthday: '1991-05-22', age: 34, address: '深圳市罗湖区', occupation: '销售', hobby: '篮球', email: 'liuhf@example.com', level: '普通会员', points: 150, status: 'enabled', becomeTime: '2026-07-20 16:40:22', cardTime: '', firstLoginTime: '2026-07-19 21:25:10', guide: '李娜', tags: '', remark: '', registerSource: '南郊生活广场', mailProvince: '广东省', mailCity: '深圳市', mailDistrict: '南山区', mailDetail: '科技园南区深南大道9966号威盛科技大厦15楼' }
]);

defineModule('member/tags', ['name', 'category', 'rule', 'count', 'status'], [
  { name: '高消费客户', category: '消费', rule: '年消费>10000', count: 128, status: 'enabled' },
  { name: '流失预警', category: '活跃', rule: '90天未到店', count: 56, status: 'enabled' }
]);

// 会员等级配置
defineModule('member/vip-levels', ['levelName', 'levelCode', 'levelNo', 'upgradeMode', 'growthThreshold', 'upgradeCondition', 'benefitIds', 'giftItems', 'themeColor', 'description', 'sort'], [
  { levelName: '普通会员', levelCode: 'LEVEL_01', levelNo: 1, upgradeMode: 'condition', growthThreshold: 0, upgradeCondition: '注册即获得', benefitIds: ['BEN003', 'BEN005'], giftItems: [{ benefitCode: 'BEN009', count: 50 }], themeColor: '#94a3b8', description: '注册即成为普通会员', sort: 1 },
  { levelName: '银卡会员', levelCode: 'LEVEL_02', levelNo: 2, upgradeMode: 'growth', growthThreshold: 500, upgradeCondition: '', benefitIds: ['BEN001', 'BEN003', 'BEN005', 'BEN007'], giftItems: [{ benefitCode: 'BEN009', count: 100 }, { benefitCode: 'BEN010', count: 1 }], themeColor: '#94a3b8', description: '消费累计500成长值自动升级', sort: 2 },
  { levelName: '金卡会员', levelCode: 'LEVEL_03', levelNo: 3, upgradeMode: 'growth', growthThreshold: 5000, upgradeCondition: '', benefitIds: ['BEN001', 'BEN002', 'BEN003', 'BEN006', 'BEN007'], giftItems: [{ benefitCode: 'BEN009', count: 300 }, { benefitCode: 'BEN010', count: 1 }], themeColor: '#f59e0b', description: '消费累计5000成长值自动升级', sort: 3 },
  { levelName: '钻石会员', levelCode: 'LEVEL_04', levelNo: 4, upgradeMode: 'growth', growthThreshold: 15000, upgradeCondition: '', benefitIds: ['BEN001', 'BEN002', 'BEN003', 'BEN006', 'BEN007', 'BEN008'], giftItems: [{ benefitCode: 'BEN009', count: 800 }, { benefitCode: 'BEN010', count: 1 }], themeColor: '#6366f1', description: '消费累计15000成长值自动升级', sort: 4 },
  { levelName: '黑卡会员', levelCode: 'LEVEL_05', levelNo: 5, upgradeMode: 'growth', growthThreshold: 50000, upgradeCondition: '', benefitIds: ['BEN001', 'BEN002', 'BEN003', 'BEN004', 'BEN006', 'BEN007', 'BEN008'], giftItems: [{ benefitCode: 'BEN009', count: 2000 }, { benefitCode: 'BEN010', count: 1 }, { benefitCode: 'BEN011', count: 1 }], themeColor: '#1e293b', description: '消费累计50000成长值自动升级，含机场贵宾厅', sort: 5 },
]);

// 会员权益
defineModule('member/benefits', ['code', 'type', 'name', 'icon', 'value', 'rule', 'status'], [
  { code: 'BEN001', type: '折扣', name: '会员专享9.5折', icon: 'Discount', value: '9.5折', rule: '银卡及以上会员消费享9.5折', status: 1 },
  { code: 'BEN002', type: '折扣', name: '金卡8.8折特权', icon: 'Discount', value: '8.8折', rule: '金卡及以上会员百货消费享8.8折', status: 1 },
  { code: 'BEN003', type: '积分', name: '生日双倍积分', icon: 'Star', value: '2倍积分', rule: '生日当月消费积分翻倍', status: 1 },
  { code: 'BEN004', type: '积分', name: '黑卡5倍积分', icon: 'Star', value: '5倍积分', rule: '黑卡会员全场消费5倍积分', status: 1 },
  { code: 'BEN005', type: '优惠券', name: '新会员注册礼包券', icon: 'Ticket', value: '20元', rule: '新会员注册赠送20元无门槛券', status: 1 },
  { code: 'BEN006', type: '优惠券', name: '金卡月度专享券', icon: 'Ticket', value: '50元', rule: '金卡及以上每月可领50元券', status: 1 },
  { code: 'BEN007', type: '服务', name: '免费停车', icon: 'Van', value: '2-24小时', rule: '银卡2小时/金卡4小时/钻石及黑卡全天', status: 1 },
  { code: 'BEN008', type: '服务', name: '机场贵宾厅', icon: 'Service', value: '6次/年', rule: '黑卡会员每年可使用6次', status: 1 },
  { code: 'BEN009', type: '积分', name: '升级积分奖励', icon: 'Star', value: '50-2000积分', rule: '升级自动发放', status: 1 },
  { code: 'BEN010', type: '优惠券', name: '升级专属优惠券', icon: 'Ticket', value: '20-500元', rule: '升级自动发放', status: 1 },
  { code: 'BEN011', type: '礼品', name: '升级实物礼品', icon: 'Gift', value: '定制礼品', rule: '黑卡升级赠送', status: 1 },
]);

// 积分中心
defineModule('points/rules', ['name', 'type', 'points', 'condition', 'status'], [
  { name: '消费送积分', type: 'consume', points: 1, condition: '每消费1元送1积分', status: 'enabled' },
  { name: '签到积分', type: 'signin', points: 5, condition: '每日签到送5积分', status: 'enabled' },
  { name: '生日双倍', type: 'birthday', points: 2, condition: '生日当天积分翻倍', status: 'enabled' }
]);

defineModule('points/goods', ['name', 'points', 'stock', 'image', 'status'], [
  { name: '星巴克咖啡券', points: 500, stock: 100, image: '', status: 'enabled' },
  { name: '电影票2张', points: 1500, stock: 50, image: '', status: 'enabled' },
  { name: '100元无门槛券', points: 1000, stock: 80, image: '', status: 'enabled' }
]);

defineModule('points/logs', ['time', 'cardNo', 'name', 'phone', 'type', 'amount', 'source', 'remark', 'operator', 'member', 'points', 'balance'], [
  { time: '2026-07-23 14:25:30', cardNo: 'TH00001', name: '林小红', phone: '13900139001', type: '获取', amount: '128', source: '消费获取', remark: '百货消费¥128获得积分', operator: '系统', member: '林小红', points: 128, balance: 6200 },
  { time: '2026-07-23 11:18:45', cardNo: 'TH00005', name: '赵敏', phone: '13900139005', type: '消耗', amount: '500', source: '抵现消耗', remark: '结账时积分抵扣5元', operator: '系统', member: '赵敏', points: -500, balance: 1000 },
  { time: '2026-07-22 16:30:22', cardNo: 'TH00002', name: '陈志强', phone: '13900139002', type: '获取', amount: '60', source: '签到获取', remark: '每日签到连续7天奖励', operator: '系统', member: '陈志强', points: 60, balance: 1560 },
  { time: '2026-07-22 14:25:18', cardNo: 'TH00010', name: '冯刚', phone: '13900139010', type: '消耗', amount: '800', source: '兑换消耗', remark: '兑换实物礼品-泓盈定制雨伞', operator: '系统', member: '冯刚', points: -800, balance: 200 },
  { time: '2026-07-21 18:45:18', cardNo: 'TH00003', name: '黄丽萍', phone: '13900139003', type: '获取', amount: '256', source: '活动获取', remark: '会员日双倍积分活动', operator: '系统', member: '黄丽萍', points: 256, balance: 3000 },
  { time: '2026-07-21 10:15:22', cardNo: 'TH00006', name: '周建华', phone: '13900139006', type: '获取', amount: '380', source: '消费获取', remark: '百货消费¥380获得积分', operator: '系统', member: '周建华', points: 380, balance: 4500 },
  { time: '2026-07-20 15:50:45', cardNo: 'TH00009', name: '孙丽', phone: '13900139009', type: '消耗', amount: '120', source: '抵现消耗', remark: '结账时积分抵扣1.2元', operator: '系统', member: '孙丽', points: -120, balance: 880 },
  { time: '2026-07-20 09:30:12', cardNo: 'TH00001', name: '林小红', phone: '13900139001', type: '获取', amount: '200', source: '活动获取', remark: '生日月双倍积分', operator: '系统', member: '林小红', points: 200, balance: 6400 },
  { time: '2026-07-19 13:20:33', cardNo: 'TH00007', name: '吴美玲', phone: '13900139007', type: '消耗', amount: '300', source: '兑换消耗', remark: '兑换优惠券-20元百货券', operator: '系统', member: '吴美玲', points: -300, balance: 700 },
  { time: '2026-07-19 11:30:22', cardNo: 'TH00004', name: '王晓明', phone: '13900139004', type: '获取', amount: '36', source: '消费获取', remark: '超市消费¥36获得积分', operator: '系统', member: '王晓明', points: 36, balance: 936 },
  { time: '2026-07-18 16:45:08', cardNo: 'TH00008', name: '郑文斌', phone: '13900139008', type: '消耗', amount: '50', source: '过期清零', remark: '2025年度积分过期清零', operator: '系统', member: '郑文斌', points: -50, balance: 0 },
  { time: '2026-07-18 10:25:30', cardNo: 'TH00002', name: '陈志强', phone: '13900139002', type: '获取', amount: '88', source: '消费获取', remark: '餐饮消费¥88获得积分', operator: '系统', member: '陈志强', points: 88, balance: 1648 }
]);

// 礼券中心 / 批量发券（保留 name/type/value/minSpend/quantity/claimed 供 dashboard 聚合使用）
defineModule('coupon/templates', ['activityName', 'activityCode', 'activityType', 'sendType', 'totalCount', 'targetType', 'couponName', 'notifyType', 'creator', 'name', 'type', 'value', 'minSpend', 'quantity', 'claimed', 'status'], [
  { activityName: '618大促发券活动', activityCode: 'PC202606001', activityType: '活动发券', sendType: '发布后立即发券', totalCount: 5000, targetType: '指定客户群组', couponName: '满200减50商品券', notifyType: '短信通知', creator: 'admin', name: '满200减50商品券', type: 'fullcut', value: 50, minSpend: 200, quantity: 5000, claimed: 320, status: '已结束' },
  { activityName: '新会员欢迎礼', activityCode: 'PC202607001', activityType: '活动发券', sendType: '发布后立即发券', totalCount: 2000, targetType: '指定会员等级', couponName: '新人礼包券', notifyType: '不通知', creator: '张三', name: '新人礼包券', type: 'cash', value: 10, minSpend: 0, quantity: 2000, claimed: 1200, status: '执行中' },
  { activityName: '客诉补偿专用券', activityCode: 'PC202607002', activityType: '客诉补偿', sendType: '发布后立即发券', totalCount: 500, targetType: '指定客户', couponName: '50元无门槛券', notifyType: '短信通知', creator: '李四', name: '50元无门槛券', type: 'cash', value: 50, minSpend: 0, quantity: 500, claimed: 80, status: '已执行' },
  { activityName: '周年庆专属福利', activityCode: 'PC202607003', activityType: '活动发券', sendType: '定时发券', totalCount: 3000, targetType: '指定用户', couponName: '满300减100商品券', notifyType: '短信通知', creator: 'admin', name: '满300减100商品券', type: 'fullcut', value: 100, minSpend: 300, quantity: 3000, claimed: 0, status: '待执行' },
  { activityName: '中秋节日礼遇', activityCode: 'PC202607004', activityType: '活动发券', sendType: '定时发券', totalCount: 8000, targetType: '指定会员等级', couponName: '满200减30商品券', notifyType: '不通知', creator: '王五', name: '满200减30商品券', type: 'fullcut', value: 30, minSpend: 200, quantity: 8000, claimed: 0, status: '待发布' },
  { activityName: '金卡会员专属', activityCode: 'PC202607005', activityType: '活动发券', sendType: '发布后立即发券', totalCount: 1000, targetType: '指定客户群组', couponName: '会员专享9.5折券', notifyType: '短信通知', creator: 'admin', name: '会员专享9.5折券', type: 'discount', value: 95, minSpend: 0, quantity: 1000, claimed: 0, status: '待发布' },
  { activityName: '超市满减活动', activityCode: 'PC202607006', activityType: '活动发券', sendType: '发布后立即发券', totalCount: 2500, targetType: '指定用户', couponName: '满100减10超市券', notifyType: '不通知', creator: '张三', name: '满100减10超市券', type: 'fullcut', value: 10, minSpend: 100, quantity: 2500, claimed: 150, status: '执行中' },
  { activityName: '客诉安抚券', activityCode: 'PC202607007', activityType: '客诉补偿', sendType: '发布后立即发券', totalCount: 200, targetType: '指定客户', couponName: '20元无门槛券', notifyType: '短信通知', creator: '李四', name: '20元无门槛券', type: 'cash', value: 20, minSpend: 0, quantity: 200, claimed: 60, status: '已执行' }
]);

defineModule('coupon/batches', ['name', 'template', 'count', 'claimed', 'status'], [
  { name: '618活动券批次', template: '满200减30', count: 500, claimed: 120, status: 'enabled' }
]);

// 智慧停车
defineModule('parking/records', ['plate', 'member', 'inTime', 'outTime', 'duration', 'fee', 'points'], [
  { plate: '京A12345', member: '张三', inTime: '2024-06-01 10:00', outTime: '2024-06-01 12:00', duration: 120, fee: 20, points: 20 }
]);

defineModule('parking/benefit', ['name', 'level', 'freeHours', 'pointsRate', 'status'], [
  { name: '金卡会员停车权益', level: 'GOLD', freeHours: 2, pointsRate: 1, status: 'enabled' }
]);

defineModule('marketing/campaigns', ['name', 'type', 'startTime', 'endTime', 'status', 'budget', 'usedBudget', 'groupbuyRules'], [
  { id: 1, name: '618大促', type: 'promotion', startTime: '2024-06-18', endTime: '2024-06-20', status: 'enabled', budget: 50000, usedBudget: 0 },
  { id: 2, name: '会员日', type: 'memberday', startTime: '2024-06-20', endTime: '2024-06-20', status: 'enabled', budget: 20000, usedBudget: 0 },
  { id: 3, name: '三人拼团活动', type: 'groupbuy', startTime: '2024-07-15', endTime: '2024-07-30', status: 'enabled', budget: 10000, usedBudget: 3500, groupbuyRules: [{ payAmount: 50, deductAmount: 100 }, { payAmount: 200, deductAmount: 450 }] }
]);

defineModule('marketing/coupons', ['name', 'campaign', 'template', 'count', 'claimed'], [
  { name: '618主券', campaign: '618大促', template: '满200减30', count: 500, claimed: 120 }
]);

defineModule('marketing/groupbuy', ['name', 'payAmount', 'deductAmount', 'minCount', 'joined', 'status'], [
  { name: '海底捞双人套餐', payAmount: 50, deductAmount: 100, minCount: 3, joined: 8, status: 'enabled' }
]);

defineModule('marketing/seckill', ['name', 'price', 'originalPrice', 'stock', 'sold', 'startTime', 'status'], [
  { name: '1元秒杀可乐', price: 1, originalPrice: 5, stock: 100, sold: 100, startTime: '2024-06-18 10:00', status: 'enabled' }
]);

// 服务中心
defineModule('service/orders', ['orderNo', 'member', 'service', 'amount', 'status', 'time'], [
  { orderNo: 'S20240601001', member: '张三', service: '干洗服务', amount: 50, status: 'finished', time: '2024-06-01 10:00' }
]);

// 营销触达
defineModule('message/templates', ['name', 'channel', 'type', 'content', 'status'], [
  { name: '生日祝福', channel: 'sms', type: 'birthday', content: '亲爱的会员，生日快乐！', status: 'enabled' },
  { name: '优惠券到账', channel: 'wechat', type: 'coupon', content: '您的优惠券已到账，请查收', status: 'enabled' }
]);

defineModule('message/campaigns', ['name', 'template', 'channel', 'audience', 'sent', 'read', 'status'], [
  { name: '618预热推送', template: '优惠券到账', channel: 'wechat', audience: 5000, sent: 5000, read: 2100, status: 'finished' }
]);

// 电子钱包
defineModule('wallet/accounts', ['mobile', 'memberCardNo', 'walletStatus', 'payStatus', 'cardNo', 'balance', 'totalRecharge', 'totalConsume', 'points', 'openTime', 'member', 'status'], [
  { mobile: '138****8001', memberCardNo: 'VIP20260001', walletStatus: '已开通', payStatus: '已开通', cardNo: 'GC202607230001', balance: '¥2,580.00', totalRecharge: '¥5,000.00', totalConsume: '¥2,420.00', points: 2580, openTime: '2026-07-23 10:25:30', member: '林小红', status: 'enabled' },
  { mobile: '139****8002', memberCardNo: 'VIP20260002', walletStatus: '已开通', payStatus: '未开通', cardNo: 'GC202607220002', balance: '¥1,200.00', totalRecharge: '¥2,000.00', totalConsume: '¥800.00', points: 1200, openTime: '2026-07-22 15:18:45', member: '陈志强', status: 'enabled' },
  { mobile: '137****8003', memberCardNo: 'VIP20260003', walletStatus: '已开通', payStatus: '已开通', cardNo: 'GC202607210003', balance: '¥560.00', totalRecharge: '¥1,000.00', totalConsume: '¥440.00', points: 560, openTime: '2026-07-21 11:30:22', member: '黄丽萍', status: 'enabled' },
  { mobile: '136****8004', memberCardNo: 'VIP20260004', walletStatus: '已冻结', payStatus: '未开通', cardNo: '—', balance: '¥0.00', totalRecharge: '¥0.00', totalConsume: '¥0.00', points: 0, openTime: '2026-07-20 14:25:18', member: '冯刚', status: 'disabled' },
  { mobile: '135****8005', memberCardNo: 'VIP20260005', walletStatus: '已开通', payStatus: '已开通', cardNo: 'GC202607190005', balance: '¥3,890.00', totalRecharge: '¥6,000.00', totalConsume: '¥2,110.00', points: 3890, openTime: '2026-07-19 16:45:18', member: '周建华', status: 'enabled' },
  { mobile: '134****8006', memberCardNo: 'VIP20260006', walletStatus: '已开通', payStatus: '已开通', cardNo: 'GC202607180006', balance: '¥780.00', totalRecharge: '¥1,500.00', totalConsume: '¥720.00', points: 780, openTime: '2026-07-18 09:30:12', member: '王晓明', status: 'enabled' },
  { mobile: '133****8007', memberCardNo: 'VIP20260007', walletStatus: '已开通', payStatus: '未开通', cardNo: 'GC202607170007', balance: '¥450.00', totalRecharge: '¥800.00', totalConsume: '¥350.00', points: 450, openTime: '2026-07-17 13:20:33', member: '吴美玲', status: 'enabled' },
  { mobile: '132****8008', memberCardNo: 'VIP20260008', walletStatus: '已开通', payStatus: '已开通', cardNo: 'GC202607160008', balance: '¥6,200.00', totalRecharge: '¥10,000.00', totalConsume: '¥3,800.00', points: 6200, openTime: '2026-07-16 15:45:08', member: '郑文斌', status: 'enabled' },
  { mobile: '131****8009', memberCardNo: 'VIP20260009', walletStatus: '已开通', payStatus: '已开通', cardNo: '—', balance: '¥320.00', totalRecharge: '¥500.00', totalConsume: '¥180.00', points: 320, openTime: '2026-07-15 10:15:22', member: '孙丽', status: 'enabled' },
  { mobile: '130****8010', memberCardNo: 'VIP20260010', walletStatus: '已开通', payStatus: '未开通', cardNo: 'GC202607140010', balance: '¥1,500.00', totalRecharge: '¥3,000.00', totalConsume: '¥1,500.00', points: 1500, openTime: '2026-07-14 09:25:30', member: '赵敏', status: 'enabled' }
]);

defineModule('wallet/transactions', ['member', 'type', 'amount', 'balance', 'remark', 'time'], [
  { member: '张三', type: 'recharge', amount: 500, balance: 500, remark: '充值', time: '2024-06-01 10:00' },
  { member: '张三', type: 'consume', amount: -50, balance: 450, remark: '干洗服务', time: '2024-06-01 11:00' }
]);

// 商户/店铺管理（保留 name/category/contact/phone 供 decoration 聚合接口使用）
defineModule('merchant/list', ['shopCode', 'name', 'shopName', 'storeName', 'category', 'shopType', 'businessScope', 'contact', 'phone', 'status'], [
  { shopCode: 'SH0001', name: '周大福珠宝专柜', shopName: '周大福珠宝专柜', storeName: '泓盈深圳宝安店', category: '品牌专柜', shopType: '品牌专柜', businessScope: '黄金珠宝、钻石饰品', contact: '王经理', phone: '13900139001', status: 'enabled' },
  { shopCode: 'SH0002', name: '星巴克咖啡', shopName: '星巴克咖啡', storeName: '泓盈深圳福田店', category: '餐饮', shopType: '餐饮美食', businessScope: '咖啡饮品、轻食', contact: '李经理', phone: '13900139002', status: 'enabled' },
  { shopCode: 'SH0003', name: '华为体验店', shopName: '华为体验店', storeName: '泓盈广州天河店', category: '数码', shopType: '数码家电', businessScope: '手机、平板、智能设备', contact: '张经理', phone: '13900139003', status: 'enabled' },
  { shopCode: 'SH0004', name: '优衣库', shopName: '优衣库', storeName: '泓盈广州番禺店', category: '服饰', shopType: '服饰鞋包', businessScope: '休闲服饰、童装', contact: '陈经理', phone: '13900139004', status: 'enabled' },
  { shopCode: 'SH0005', name: '屈臣氏', shopName: '屈臣氏', storeName: '泓盈东莞南城店', category: '生活配套', shopType: '生活配套', businessScope: '个人护理、美妆护肤', contact: '刘经理', phone: '13900139005', status: 'enabled' },
  { shopCode: 'SH0006', name: '必胜客餐厅', shopName: '必胜客餐厅', storeName: '泓盈佛山禅城店', category: '餐饮', shopType: '餐饮美食', businessScope: '西式快餐、披萨', contact: '赵经理', phone: '13900139006', status: 'disabled' },
  { shopCode: 'SH0007', name: '小米之家', shopName: '小米之家', storeName: '泓盈深圳南山店', category: '数码', shopType: '数码家电', businessScope: '手机、智能家居', contact: '孙经理', phone: '13900139007', status: 'enabled' },
  { shopCode: 'SH0008', name: '奈雪的茶', shopName: '奈雪的茶', storeName: '泓盈广州白云店', category: '餐饮', shopType: '餐饮美食', businessScope: '茶饮、烘焙', contact: '周经理', phone: '13900139008', status: 'enabled' },
  { shopCode: 'SH0009', name: '阿迪达斯', shopName: '阿迪达斯', storeName: '泓盈东莞东城店', category: '服饰', shopType: '服饰鞋包', businessScope: '运动服饰、鞋类', contact: '吴经理', phone: '13900139009', status: 'enabled' },
  { shopCode: 'SH0010', name: '名创优品', shopName: '名创优品', storeName: '泓盈深圳龙华店', category: '生活配套', shopType: '生活配套', businessScope: '家居用品、文具玩具', contact: '郑经理', phone: '13900139010', status: 'enabled' },
  { shopCode: 'SH0011', name: '海底捞', shopName: '海底捞火锅', storeName: '泓盈深圳宝安店', category: '餐饮', shopType: '餐饮美食', businessScope: '火锅、川菜', contact: '王经理', phone: '13900139011', status: 'enabled' },
  { shopCode: 'SH0012', name: '苹果授权店', shopName: '苹果授权经销商', storeName: '泓盈广州天河店', category: '数码', shopType: '数码家电', businessScope: 'iPhone、Mac、iPad', contact: '黄经理', phone: '13900139012', status: 'enabled' }
]);

// 在线商城
defineModule('shop/goods', ['name', 'category', 'price', 'stock', 'sales', 'status'], [
  { name: '纯棉T恤', category: '服装', price: 99, stock: 200, sales: 50, status: 'enabled' },
  { name: '蓝牙耳机', category: '数码', price: 299, stock: 100, sales: 30, status: 'enabled' }
]);

defineModule('shop/orders', ['orderNo', 'member', 'goods', 'amount', 'status', 'time'], [
  { orderNo: 'O20240601001', member: '张三', goods: '纯棉T恤', amount: 99, status: 'paid', time: '2024-06-01 10:00' }
]);

defineModule('shop/categories', ['name', 'sort', 'status'], [
  { name: '服装', sort: 1, status: 'enabled' },
  { name: '数码', sort: 2, status: 'enabled' }
]);

// 数据中心
defineModule('analytics/dashboards', ['name', 'type', 'config', 'status'], [
  { name: '会员增长看板', type: 'member', config: '{}', status: 'enabled' }
]);

// 配置中心
defineModule('config/shops', ['name', 'address', 'phone', 'status'], [
  { name: '总店', address: '北京市朝阳区', phone: '010-12345678', status: 'enabled' }
]);

defineModule('config/terminals', ['name', 'shop', 'type', 'status'], [
  { name: '收银机1', shop: '总店', type: 'cashier', status: 'enabled' }
]);

// 系统管理
defineModule('system/users', ['name', 'username', 'role', 'status'], [
  { name: '超级管理员', username: 'admin', role: 'admin', status: 'enabled' },
  { name: '运营小李', username: 'li', role: 'operator', status: 'enabled' }
]);

defineModule('system/roles', ['name', 'code', 'permissions', 'status'], [
  { name: '管理员', code: 'admin', permissions: '["*"]', status: 'enabled' },
  { name: '运营', code: 'operator', permissions: '["member:*","marketing:*"]', status: 'enabled' }
]);

// 核销中心
defineModule('verification/records', ['code', 'member', 'target', 'shop', 'status', 'time'], [
  { code: 'HX20240001', member: '张三', target: '满200减30', shop: '总店', status: 'verified', time: '2024-06-01 12:00' },
  { code: 'HX20240002', member: '李四', target: '星巴克咖啡券', shop: '总店', status: 'unused', time: '' }
]);

defineModule('verification/staff', ['name', 'shop', 'count', 'status'], [
  { name: '收银员A', shop: '总店', count: 128, status: 'enabled' }
]);

// 渠道核销管理
defineModule('channel/configs', ['channel', 'channelName', 'appId', 'appSecret', 'accessToken', 'tokenExpireTime', 'callbackUrl', 'spiCallbackUrl', 'serverWhitelist', 'depositAmount', 'qualificationStatus', 'accountType', 'poiStatus', 'poiAuditReason', 'annualReviewDate', 'noteMountPermission', 'independentSwitch', 'status', 'createdAt'], [
  { id: 1, channel: 'douyin', channelName: '抖音来客', appId: 'dy_123456', appSecret: '******', accessToken: 'dy_token_abc', tokenExpireTime: '2024-12-31 23:59:59', callbackUrl: 'https://api.hongying.com/v1/channel/douyin/callback', spiCallbackUrl: 'https://api.hongying.com/v1/channel/douyin/spi', serverWhitelist: '192.168.1.100', depositAmount: 10000, qualificationStatus: 'approved', accountType: '', poiStatus: '', poiAuditReason: '', annualReviewDate: '', noteMountPermission: false, independentSwitch: true, status: 'enabled', createdAt: '2024-07-01 10:00:00' },
  { id: 2, channel: 'meituan', channelName: '美团开放平台', appId: 'mt_654321', appSecret: '******', accessToken: 'mt_token_xyz', tokenExpireTime: '2024-12-31 23:59:59', callbackUrl: 'https://api.hongying.com/v1/channel/meituan/callback', spiCallbackUrl: 'https://api.hongying.com/v1/channel/meituan/spi', serverWhitelist: '', depositAmount: 0, qualificationStatus: 'approved', accountType: '', poiStatus: '', poiAuditReason: '', annualReviewDate: '', noteMountPermission: false, independentSwitch: true, status: 'enabled', createdAt: '2024-07-01 10:00:00' },
  { id: 3, channel: 'xiaohongshu', channelName: '小红书企业号', appId: 'xhs_789012', appSecret: '******', accessToken: 'xhs_token_123', tokenExpireTime: '2024-12-31 23:59:59', callbackUrl: 'https://api.hongying.com/v1/channel/xiaohongshu/callback', spiCallbackUrl: 'https://api.hongying.com/v1/channel/xiaohongshu/spi', serverWhitelist: '', depositAmount: 0, qualificationStatus: 'approved', accountType: 'enterprise', poiStatus: 'approved', poiAuditReason: '', annualReviewDate: '2025-07-01', noteMountPermission: true, independentSwitch: true, status: 'enabled', createdAt: '2024-07-01 10:00:00' }
]);

defineModule('merchant/contracts', ['merchantId', 'merchantName', 'contractNo', 'contractType', 'channelType', 'status', 'signDate', 'startDate', 'endDate', 'discountCostRatio', 'platformFeeRatio', 'settlementMethod', 'settlementCycle', 'bankName', 'bankAccount', 'accountName', 'contactPerson', 'contactPhone', 'remark', 'createdBy'], [
  { id: 1, merchantId: 1, merchantName: '星巴克', contractNo: 'HT-20240701-001-DM', contractType: 'channelCouponVerify', channelType: 'all', status: 'authorized', signDate: '2024-07-01', startDate: '2024-07-01', endDate: '2025-06-30', discountCostRatio: 50, platformFeeRatio: 100, settlementMethod: 'rentDeduct', settlementCycle: 'monthly', bankName: '', bankAccount: '', accountName: '', contactPerson: '李经理', contactPhone: '13800138001', remark: '', createdBy: '管理员' },
  { id: 2, merchantId: 2, merchantName: '海底捞', contractNo: 'HT-20240701-002-DM', contractType: 'channelCouponVerify', channelType: 'all', status: 'signed', signDate: '2024-07-05', startDate: '2024-07-05', endDate: '2025-07-04', discountCostRatio: 40, platformFeeRatio: 100, settlementMethod: 'bankTransfer', settlementCycle: 'monthly', bankName: '工商银行', bankAccount: '622202********1234', accountName: '海底捞餐饮有限公司', contactPerson: '王经理', contactPhone: '13900139001', remark: '', createdBy: '管理员' }
]);

defineModule('merchant/authorizations', ['merchantId', 'merchantName', 'channel', 'authorizationType', 'platformShopId', 'platformShopName', 'authorizationStatus', 'authorizationUrl', 'authorizationCode', 'shopAccessToken', 'authorizedPermissions', 'failureReason', 'contractId', 'createdAt'], [
  { id: 1, merchantId: 1, merchantName: '星巴克', channel: 'douyin', authorizationType: 'serviceProvider', platformShopId: 'poi_123', platformShopName: '星巴克(洋湖水街店)', authorizationStatus: 'completed', authorizationUrl: '', authorizationCode: '', shopAccessToken: '', authorizedPermissions: '团购核销、门店查询、对账查询', failureReason: '', contractId: 1, createdAt: '2024-07-02 10:00:00' },
  { id: 2, merchantId: 1, merchantName: '星巴克', channel: 'meituan', authorizationType: 'oauth', platformShopId: 'mt_456', platformShopName: '星巴克(洋湖水街店)', authorizationStatus: 'completed', authorizationUrl: '', authorizationCode: '', shopAccessToken: 'mt_shop_token_abc', authorizedPermissions: '团购核销、门店查询、对账查询', failureReason: '', contractId: 1, createdAt: '2024-07-03 10:00:00' },
  { id: 3, merchantId: 2, merchantName: '海底捞', channel: 'douyin', authorizationType: 'serviceProvider', platformShopId: 'poi_789', platformShopName: '海底捞(洋湖水街店)', authorizationStatus: 'pending', authorizationUrl: 'https://open.douyin.com/oauth/authorize?client_key=dy_123456&redirect_uri=...', authorizationCode: '', shopAccessToken: '', authorizedPermissions: '', failureReason: '', contractId: 2, createdAt: '2024-07-06 10:00:00' },
  { id: 4, merchantId: 1, merchantName: '星巴克', channel: 'xiaohongshu', authorizationType: 'oauth', platformShopId: 'xhs_poi_001', platformShopName: '星巴克(洋湖水街店)', authorizationStatus: 'completed', authorizationUrl: '', authorizationCode: '', shopAccessToken: 'xhs_shop_token_001', authorizedPermissions: '团购核销、门店查询、笔记挂载', failureReason: '', contractId: 1, createdAt: '2024-07-04 10:00:00' }
]);

defineModule('channel/templates', ['channel', 'platformTemplateId', 'templateName', 'couponType', 'faceValue', 'minConsume', 'discountRate', 'totalStock', 'soldCount', 'validStartTime', 'validEndTime', 'applicableShops', 'merchantCostRatio', 'platformFeeRatio', 'status', 'syncTime'], [
  { id: 1, channel: 'douyin', platformTemplateId: 'dy_temp_001', templateName: '50元代金券', couponType: 'voucher', faceValue: 50, minConsume: 100, discountRate: 0, totalStock: 1000, soldCount: 356, validStartTime: '2024-07-01 00:00:00', validEndTime: '2024-12-31 23:59:59', applicableShops: '["poi_123", "poi_789"]', merchantCostRatio: 50, platformFeeRatio: 10, status: 'synced', syncTime: '2024-07-01 10:00:00' },
  { id: 2, channel: 'meituan', platformTemplateId: 'mt_temp_001', templateName: '8折优惠券', couponType: 'couponPercent', faceValue: 0, minConsume: 200, discountRate: 0.8, totalStock: 500, soldCount: 189, validStartTime: '2024-07-01 00:00:00', validEndTime: '2024-12-31 23:59:59', applicableShops: '["mt_456"]', merchantCostRatio: 40, platformFeeRatio: 8, status: 'synced', syncTime: '2024-07-01 10:00:00' },
  { id: 3, channel: 'douyin', platformTemplateId: '', templateName: '双人套餐团购券', couponType: 'groupbuy', faceValue: 199, minConsume: 0, discountRate: 0, totalStock: 200, soldCount: 0, validStartTime: '2024-08-01 00:00:00', validEndTime: '2024-12-31 23:59:59', applicableShops: '["poi_789"]', merchantCostRatio: 60, platformFeeRatio: 10, status: 'pending', syncTime: '' },
  { id: 4, channel: 'xiaohongshu', platformTemplateId: 'xhs_temp_001', templateName: '30元满减券', couponType: 'couponDiscount', faceValue: 30, minConsume: 100, discountRate: 0, totalStock: 800, soldCount: 120, validStartTime: '2024-07-01 00:00:00', validEndTime: '2024-12-31 23:59:59', applicableShops: '["xhs_poi_001"]', merchantCostRatio: 45, platformFeeRatio: 5, status: 'synced', syncTime: '2024-07-01 10:00:00' }
]);

defineModule('channel/redemptions', ['channel', 'channelRedemptionId', 'couponCode', 'platformTemplateId', 'merchantId', 'merchantName', 'shopId', 'shopName', 'platformShopId', 'operator', 'redemptionTime', 'originalAmount', 'discountAmount', 'remainingAmount', 'status', 'revokeStatus', 'revokeReason', 'revokeTime', 'revokeOperator', 'revokeFailureReason', 'deviceId', 'notes'], [
  { id: 1, channel: 'douyin', channelRedemptionId: 'dy_red_001', couponCode: 'DY202407100001', platformTemplateId: 'dy_temp_001', merchantId: 1, merchantName: '星巴克', shopId: 1, shopName: '总店', platformShopId: 'poi_123', operator: '收银员A', redemptionTime: '2024-07-10 14:30:00', originalAmount: 150, discountAmount: 50, remainingAmount: 100, status: 'verified', revokeStatus: 'none', revokeReason: '', revokeTime: '', revokeOperator: '', revokeFailureReason: '', deviceId: 'pad_001', notes: '' },
  { id: 2, channel: 'meituan', channelRedemptionId: 'mt_red_001', couponCode: 'MT202407100001', platformTemplateId: 'mt_temp_001', merchantId: 1, merchantName: '星巴克', shopId: 1, shopName: '总店', platformShopId: 'mt_456', operator: '收银员A', redemptionTime: '2024-07-10 15:45:00', originalAmount: 250, discountAmount: 50, remainingAmount: 200, status: 'verified', revokeStatus: 'none', revokeReason: '', revokeTime: '', revokeOperator: '', revokeFailureReason: '', deviceId: 'pad_001', notes: '' },
  { id: 3, channel: 'douyin', channelRedemptionId: 'dy_red_002', couponCode: 'DY202407100002', platformTemplateId: 'dy_temp_001', merchantId: 2, merchantName: '海底捞', shopId: 2, shopName: '分店', platformShopId: 'poi_789', operator: '收银员B', redemptionTime: '2024-07-10 18:00:00', originalAmount: 300, discountAmount: 50, remainingAmount: 250, status: 'revoked', revokeStatus: 'succeeded', revokeReason: 'refund', revokeTime: '2024-07-10 18:30:00', revokeOperator: '店长', revokeFailureReason: '', deviceId: 'pad_002', notes: '顾客退款' }
]);

defineModule('channel/reconciliation/daily', ['date', 'channel', 'platformVerifyCount', 'platformVerifyAmount', 'shopVerifyCount', 'shopVerifyAmount', 'matchedCount', 'unmatchedCount', 'unmatchedDetails', 'status', 'operator', 'reconcileTime', 'remark'], [
  { id: 1, date: '2024-07-09', channel: 'all', platformVerifyCount: 50, platformVerifyAmount: 5000, shopVerifyCount: 48, shopVerifyAmount: 4900, matchedCount: 48, unmatchedCount: 2, unmatchedDetails: '[{"couponCode":"DY202407090015","reason":"中台有核销银豹无订单"},{"couponCode":"DY202407090028","reason":"银豹有备注中台无核销"}]', status: 'unmatched', operator: '运营A', reconcileTime: '2024-07-10 09:00:00', remark: '待门店确认' },
  { id: 2, date: '2024-07-08', channel: 'all', platformVerifyCount: 35, platformVerifyAmount: 3500, shopVerifyCount: 35, shopVerifyAmount: 3500, matchedCount: 35, unmatchedCount: 0, unmatchedDetails: '[]', status: 'matched', operator: '运营A', reconcileTime: '2024-07-09 09:00:00', remark: '' }
]);

defineModule('channel/settlement/monthly', ['merchantId', 'merchantName', 'channel', 'settlementMonth', 'totalDiscountAmount', 'merchantCostAmount', 'platformFeeAmount', 'daRenCommissionAmount', 'settlementAmount', 'settlementMethod', 'status', 'settlementTime', 'operator', 'documents', 'remark'], [
  { id: 1, merchantId: 1, merchantName: '星巴克', channel: 'all', settlementMonth: '2024-06', totalDiscountAmount: 10000, merchantCostAmount: 5000, platformFeeAmount: 800, daRenCommissionAmount: 500, settlementAmount: 3700, settlementMethod: 'rentDeduct', status: 'completed', settlementTime: '2024-07-05 10:00:00', operator: '财务A', documents: '["抖音结算账单.pdf", "美团结算账单.pdf", "中台核销台账.xlsx", "结算单.pdf"]', remark: '' },
  { id: 2, merchantId: 2, merchantName: '海底捞', channel: 'all', settlementMonth: '2024-06', totalDiscountAmount: 8000, merchantCostAmount: 3200, platformFeeAmount: 640, daRenCommissionAmount: 400, settlementAmount: 3760, settlementMethod: 'bankTransfer', status: 'processing', settlementTime: '', operator: '财务A', documents: '', remark: '待打款' }
]);

defineModule('coupon/code-pool', ['code', 'templateId', 'templateName', 'batchId', 'status', 'issueTime', 'issueChannel', 'issueOrderId', 'verifyTime', 'verifyShopId', 'revokeTime'], [
  { id: 1, code: 'HW20240710000001AB', templateId: 1, templateName: '50元代金券', batchId: 1, status: 'available', issueTime: '', issueChannel: '', issueOrderId: '', verifyTime: '', verifyShopId: '', revokeTime: '' },
  { id: 2, code: 'HW20240710000002CD', templateId: 1, templateName: '50元代金券', batchId: 1, status: 'issued', issueTime: '2024-07-10 14:00:00', issueChannel: 'douyin', issueOrderId: 'dy_order_001', verifyTime: '', verifyShopId: '', revokeTime: '' },
  { id: 3, code: 'HW20240710000003EF', templateId: 2, templateName: '8折优惠券', batchId: 2, status: 'verified', issueTime: '2024-07-10 15:00:00', issueChannel: 'meituan', issueOrderId: 'mt_order_001', verifyTime: '2024-07-10 15:30:00', verifyShopId: 1, revokeTime: '' },
  { id: 4, code: 'HW20240710000004GH', templateId: 1, templateName: '50元代金券', batchId: 1, status: 'revoked', issueTime: '2024-07-09 18:00:00', issueChannel: 'douyin', issueOrderId: 'dy_order_002', verifyTime: '2024-07-09 18:30:00', verifyShopId: 2, revokeTime: '2024-07-09 19:00:00' },
  { id: 5, code: 'HW20240710000005IJ', templateId: 3, templateName: '双人套餐团购券', batchId: 3, status: 'available', issueTime: '', issueChannel: '', issueOrderId: '', verifyTime: '', verifyShopId: '', revokeTime: '' }
]);

defineModule('channel/order-sync', ['channel', 'channelOrderId', 'channelCouponCode', 'internalCouponCode', 'templateId', 'memberId', 'memberName', 'phone', 'openid', 'amount', 'payTime', 'syncStatus', 'syncTime', 'failureReason', 'wechatCardSync'], [
  { id: 1, channel: 'douyin', channelOrderId: 'dy_order_001', channelCouponCode: 'DY1234567890', internalCouponCode: 'HW20240710000002CD', templateId: 1, memberId: 1, memberName: '张三', phone: '13800138001', openid: 'dy_openid_001', amount: 49.9, payTime: '2024-07-10 14:00:00', syncStatus: 'succeeded', syncTime: '2024-07-10 14:01:00', failureReason: '', wechatCardSync: true },
  { id: 2, channel: 'meituan', channelOrderId: 'mt_order_001', channelCouponCode: 'MT9876543210', internalCouponCode: 'HW20240710000003EF', templateId: 2, memberId: 2, memberName: '李四', phone: '13900139002', openid: 'mt_openid_001', amount: 88, payTime: '2024-07-10 15:00:00', syncStatus: 'succeeded', syncTime: '2024-07-10 15:01:00', failureReason: '', wechatCardSync: true },
  { id: 3, channel: 'xiaohongshu', channelOrderId: 'xhs_order_001', channelCouponCode: 'XHS1122334455', internalCouponCode: 'HW20240710000006KL', templateId: 1, memberId: 0, memberName: '', phone: '13700137003', openid: 'xhs_openid_001', amount: 49.9, payTime: '2024-07-10 16:00:00', syncStatus: 'processing', syncTime: '', failureReason: '', wechatCardSync: false }
]);

defineModule('member/oneid', ['memberId', 'phone', 'douyinOpenid', 'xiaohongshuOpenid', 'meituanOpenid', 'wechatOpenid', 'createdAt'], [
  { id: 1, memberId: 1, phone: '13800138001', douyinOpenid: 'dy_openid_001', xiaohongshuOpenid: '', meituanOpenid: '', wechatOpenid: 'wx_openid_001', createdAt: '2024-06-01 10:00:00' },
  { id: 2, memberId: 2, phone: '13900139002', douyinOpenid: '', xiaohongshuOpenid: '', meituanOpenid: 'mt_openid_001', wechatOpenid: 'wx_openid_002', createdAt: '2024-06-05 10:00:00' },
  { id: 3, memberId: 3, phone: '13700137003', douyinOpenid: '', xiaohongshuOpenid: 'xhs_openid_001', meituanOpenid: '', wechatOpenid: '', createdAt: '2024-07-10 16:00:00' }
]);

defineModule('member/join-scenes', ['name', 'channel', 'triggerType', 'priority', 'enabled'], [
  { id: 1, name: '抖音进页入会', channel: 'douyin', triggerType: 'enterPage', priority: 10, enabled: true },
  { id: 2, name: '购券完成入会', channel: 'all', triggerType: 'afterPurchase', priority: 1, enabled: true },
  { id: 3, name: '美团活动前置入会', channel: 'meituan', triggerType: 'beforeActivity', priority: 5, enabled: true },
  { id: 4, name: '小红书下单前置入会', channel: 'xiaohongshu', triggerType: 'beforeOrder', priority: 3, enabled: true }
]);

defineModule('verification/terminals', ['name', 'deviceId', 'type', 'shopId', 'shopName', 'status', 'lastSyncTime', 'offlineRecords'], [
  { id: 1, name: '总店核销平板1', deviceId: 'pad_001', type: 'tablet', shopId: 1, shopName: '总店', status: 'online', lastSyncTime: '2024-07-10 17:00:00', offlineRecords: 0 },
  { id: 2, name: '总店核销平板2', deviceId: 'pad_002', type: 'tablet', shopId: 1, shopName: '总店', status: 'online', lastSyncTime: '2024-07-10 17:00:00', offlineRecords: 0 },
  { id: 3, name: '分店核销平板', deviceId: 'pad_003', type: 'tablet', shopId: 2, shopName: '分店', status: 'offline', lastSyncTime: '2024-07-10 15:30:00', offlineRecords: 3 },
  { id: 4, name: '星巴克商户助手', deviceId: 'mp_001', type: 'miniProgram', shopId: 1, shopName: '总店', status: 'online', lastSyncTime: '2024-07-10 17:00:00', offlineRecords: 0 }
]);

defineModule('route/short-url', ['shortCode', 'originalUrl', 'channel', 'campaignId', 'campaignName', 'activityId', 'noteId', 'videoId', '达人Id', '达人Name', 'utmSource', 'utmMedium', 'utmCampaign', 'utmContent', 'clickCount', 'conversionCount'], [
  { id: 1, shortCode: 'abc123', originalUrl: 'https://hongying.com/activity/summer-sale', channel: 'douyin', campaignId: 1, campaignName: '夏日促销活动', activityId: 1, noteId: '', videoId: 'dy_video_001', 达人Id: 'dy_达人_001', 达人Name: '美食达人小王', utmSource: 'douyin', utmMedium: 'video', utmCampaign: 'summer-sale', utmContent: 'video-ad', clickCount: 1500, conversionCount: 120 },
  { id: 2, shortCode: 'def456', originalUrl: 'https://hongying.com/coupon/50-off', channel: 'xiaohongshu', campaignId: 1, campaignName: '夏日促销活动', activityId: 1, noteId: 'xhs_note_001', videoId: '', 达人Id: 'xhs_达人_001', 达人Name: '探店达人小美', utmSource: 'xiaohongshu', utmMedium: 'note', utmCampaign: 'summer-sale', utmContent: 'note-ad', clickCount: 800, conversionCount: 65 },
  { id: 3, shortCode: 'ghi789', originalUrl: 'https://hongying.com/shop/hot-pot', channel: 'meituan', campaignId: 2, campaignName: '火锅节活动', activityId: 2, noteId: '', videoId: '', 达人Id: '', 达人Name: '', utmSource: 'meituan', utmMedium: 'activity', utmCampaign: 'hot-pot-festival', utmContent: 'activity-page', clickCount: 2000, conversionCount: 180 }
]);

defineModule('analytics/bi', ['name', 'type', 'period', 'startDate', 'endDate', 'channels', 'generatedAt', 'status'], [
  { id: 1, name: '7月渠道总览', type: 'overview', period: 'month', startDate: '2024-07-01', endDate: '2024-07-31', channels: '["douyin", "xiaohongshu", "meituan"]', generatedAt: '2024-07-10 09:00:00', status: 'generated' },
  { id: 2, name: '7月会员注册分析', type: 'member', period: 'month', startDate: '2024-07-01', endDate: '2024-07-31', channels: '["douyin", "xiaohongshu", "meituan"]', generatedAt: '2024-07-10 09:30:00', status: 'generated' },
  { id: 3, name: '7月交易核销分析', type: 'transaction', period: 'month', startDate: '2024-07-01', endDate: '2024-07-31', channels: '["douyin", "xiaohongshu", "meituan"]', generatedAt: '2024-07-10 10:00:00', status: 'generated' },
  { id: 4, name: 'Q3投放营销复盘', type: 'marketing', period: 'quarter', startDate: '2024-07-01', endDate: '2024-09-30', channels: '["douyin", "xiaohongshu"]', generatedAt: '', status: 'generating' }
]);

// 公域运营
defineModule('public-domain/ads', ['name', 'channel', 'budget', 'leads', 'status'], [
  { name: '618抖音投放', channel: 'douyin', budget: 20000, leads: 1500, status: 'enabled' }
]);

// 物品租借
defineModule('rental/items', ['name', 'deposit', 'rent', 'stock', 'status'], [
  { name: '雨伞', deposit: 20, rent: 0, stock: 50, status: 'enabled' },
  { name: '充电宝', deposit: 50, rent: 2, stock: 30, status: 'enabled' }
]);

defineModule('rental/records', ['item', 'member', 'outTime', 'returnTime', 'status'], [
  { item: '雨伞', member: '张三', outTime: '2024-06-01 10:00', returnTime: '2024-06-01 18:00', status: 'returned' }
]);

// 数据中心
defineModule('analytics/reports', ['name', 'type', 'period', 'status'], [
  { name: '月度会员增长报表', type: 'member', period: 'monthly', status: 'enabled' },
  { name: '周销售报表', type: 'sales', period: 'weekly', status: 'enabled' }
]);

// ===== 会员数字化（补充）=====
defineModule('member/profiles', ['member', 'tags', 'consumeTag', 'brandTag', 'pointsTag', 'lastActive'], [
  { member: '张三', tags: '高消费客户,活跃会员', consumeTag: '偏好餐饮、数码', brandTag: '星巴克、海底捞', pointsTag: '高频兑换', lastActive: '2024-06-05' },
  { member: '李四', tags: '流失预警', consumeTag: '偏好美妆', brandTag: '九木杂物社', pointsTag: '低频兑换', lastActive: '2024-05-01' }
]);

defineModule('member/tag-relations', ['member', 'tag', 'source', 'time'], [
  { member: '张三', tag: '高消费客户', source: 'auto', time: '2024-06-01' },
  { member: '李四', tag: '流失预警', source: 'auto', time: '2024-06-02' }
]);

// ===== 积分中心（补充）=====
defineModule('points/mall-orders', ['orderNo', 'member', 'goods', 'points', 'delivery', 'status'], [
  { orderNo: 'PM20240601001', member: '张三', goods: '星巴克咖啡券', points: 500, delivery: 'self', status: 'done' },
  { orderNo: 'PM20240601002', member: '李四', goods: '电影票2张', points: 1500, delivery: 'express', status: 'pending' }
]);

// ===== 智慧停车（补充）=====
defineModule('parking/lots', ['name', 'project', 'totalSpaces', 'availableSpaces', 'status'], [
  { name: '洋湖水街中心停车场', project: '洋湖水街中心', totalSpaces: 1800, availableSpaces: 320, status: 'enabled' },
  { name: '天心阁古玩城停车场', project: '天心阁古玩城', totalSpaces: 400, availableSpaces: 80, status: 'enabled' }
]);

defineModule('parking/rules', ['name', 'freeMinutes', 'pricePerHour', 'capAmount', 'status'], [
  { name: '标准计费', freeMinutes: 15, pricePerHour: 5, capAmount: 50, status: 'enabled' },
  { name: '会员优惠计费', freeMinutes: 30, pricePerHour: 4, capAmount: 40, status: 'enabled' }
]);

// ===== 商户营销（补充）=====
defineModule('merchant/verification', ['merchant', 'type', 'count', 'amount', 'date'], [
  { merchant: '海底捞', type: 'coupon', count: 128, amount: 3840, date: '2024-06-01' },
  { merchant: '星巴克', type: 'points', count: 56, amount: 2800, date: '2024-06-01' }
]);

defineModule('merchant/coupon-issue', ['merchant', 'template', 'member', 'count', 'time'], [
  { merchant: '海底捞', template: '满200减30', member: '张三', count: 1, time: '2024-06-01 10:00' }
]);

// ===== 数据中心（补充）=====
defineModule('analytics/overview', ['name', 'value', 'mom', 'period'], [
  { name: '会员总数', value: 12580, mom: '+5.2%', period: '本月' },
  { name: '今日订单', value: 326, mom: '+12.0%', period: '今日' },
  { name: '今日销售额', value: 25800, mom: '+8.5%', period: '今日' },
  { name: '积分发放', value: 156000, mom: '+3.1%', period: '本月' }
]);

// ===== 在线商城（补充）=====
defineModule('shop/home-config', ['name', 'pageType', 'components', 'sort', 'status'], [
  { name: '618商城首页', pageType: 'home', components: '{"banner":["618大促banner"],"categories":["服装","数码","美妆"],"groups":["秒杀","拼团","推荐"]}', sort: 1, status: 'enabled' }
]);

defineModule('shop/bottom-menu', ['name', 'icon', 'link', 'sort', 'status'], [
  { name: '首页', icon: 'home', link: '/pages/home', sort: 1, status: 'enabled' },
  { name: '分类', icon: 'category', link: '/pages/category', sort: 2, status: 'enabled' },
  { name: '购物车', icon: 'cart', link: '/pages/cart', sort: 3, status: 'enabled' },
  { name: '我的', icon: 'user', link: '/pages/member', sort: 4, status: 'enabled' }
]);

defineModule('shop/brands', ['name', 'logo', 'category', 'phone', 'status'], [
  { name: '星巴克', logo: '', category: '餐饮', phone: '400-1234-5678', status: 'enabled' },
  { name: 'Nike', logo: '', category: '运动', phone: '400-8765-4321', status: 'enabled' }
]);

defineModule('shop/returns', ['returnNo', 'orderNo', 'member', 'amount', 'status', 'time'], [
  { returnNo: 'R20240601001', orderNo: 'O20240601001', member: '张三', amount: 99, status: 'pending', time: '2024-06-02 10:00' }
]);

// ===== 营销中心（补充）=====
defineModule('activity/signups', ['name', 'signupTime', 'member', 'count', 'status'], [
  { name: '亲子DIY活动', signupTime: '2024-06-01 09:00', member: '张三', count: 2, status: 'pending' }
]);

defineModule('activity/checkin', ['name', 'rewardType', 'rewardValue', 'period', 'status'], [
  { name: '每日签到', rewardType: 'points', rewardValue: '5', period: 'daily', status: 'enabled' },
  { name: '周末签到送券', rewardType: 'coupon', rewardValue: '停车券1小时', period: 'weekly', status: 'enabled' }
]);

defineModule('marketing/referral', ['name', 'referrerReward', 'inviteeReward', 'status'], [
  { name: '邀请好友得积分', referrerReward: '100积分', inviteeReward: '50积分+新人券', status: 'enabled' }
]);

defineModule('marketing/new-member', ['name', 'rewards', 'validDays', 'status'], [
  { name: '新人礼包', rewards: '停车券1小时+100积分+10元代金券', validDays: 30, status: 'enabled' }
]);

defineModule('marketing/help-coupon', ['name', 'template', 'needHelp', 'helped', 'status'], [
  { name: '邀请3人得奶茶券', template: '奶茶免单券', needHelp: 3, helped: 2, status: 'enabled' }
]);

defineModule('marketing/word-coupon', ['name', 'word', 'template', 'claimed', 'status'], [
  { name: '618社群口令券', word: 'HONGYING618', template: '满100减20', claimed: 89, status: 'enabled' }
]);

defineModule('marketing/games', ['name', 'type', 'rewards', 'plays', 'status'], [
  { name: '618大转盘', type: 'wheel', rewards: '积分/停车券/代金券', plays: 1250, status: 'enabled' }
]);

defineModule('marketing/surveys', ['title', 'participants', 'reward', 'status'], [
  { title: '会员满意度调查', participants: 320, reward: '20积分', status: 'enabled' }
]);

defineModule('marketing/votes', ['title', 'options', 'totalVotes', 'status'], [
  { title: '最受欢迎餐饮品牌', options: '["海底捞","费大厨","星巴克"]', totalVotes: 580, status: 'enabled' }
]);

defineModule('marketing/countdown', ['name', 'goods', 'price', 'originalPrice', 'startTime', 'endTime', 'status'], [
  { name: '限时购-AirPods', goods: '蓝牙耳机', price: 199, originalPrice: 299, startTime: '2024-06-18 10:00', endTime: '2024-06-18 12:00', status: 'enabled' }
]);

defineModule('marketing/pre-sale', ['goods', 'deposit', 'finalPayment', 'preTime', 'deliveryTime', 'status'], [
  { goods: '新款T恤', deposit: 20, finalPayment: 79, preTime: '2024-06-01~2024-06-10', deliveryTime: '2024-06-15', status: 'enabled' }
]);

defineModule('marketing/bargain', ['name', 'goods', 'originalPrice', 'floorPrice', 'started', 'status'], [
  { name: '砍价免费喝奶茶', goods: '奶茶', originalPrice: 18, floorPrice: 0, started: 45, status: 'enabled' }
]);

defineModule('marketing/lucky-draw', ['name', 'prize', 'participants', 'drawTime', 'status'], [
  { name: '众筹抽iPhone', prize: 'iPhone15', participants: 1280, drawTime: '2024-06-20 20:00', status: 'enabled' }
]);

defineModule('marketing/blind-box', ['name', 'price', 'prizes', 'opened', 'status'], [
  { name: '618惊喜盲盒', price: 9.9, prizes: '咖啡券/代金券/积分', opened: 320, status: 'enabled' }
]);

defineModule('marketing/count-cards', ['name', 'times', 'price', 'merchants', 'status'], [
  { name: '餐饮5次卡', times: 5, price: 199, merchants: '海底捞,费大厨', status: 'enabled' }
]);

defineModule('marketing/checkin-coupon', ['name', 'location', 'template', 'claimed', 'status'], [
  { name: '到店打卡领券', location: '商场L1中庭', template: '满50减10', claimed: 156, status: 'enabled' }
]);

defineModule('marketing/douyin-coupon', ['name', 'douyinCode', 'reward', 'exchanged', 'status'], [
  { name: '抖音99元双人餐', douyinCode: 'DY20240001', reward: '海底捞双人套餐', exchanged: 78, status: 'enabled' }
]);

// ===== 装修管理 =====
defineModule('decoration/pages', ['name', 'type', 'pageType', 'components', 'status', 'publishedAt', 'previewToken'], [
  { name: '商城首页', type: '商城装修', pageType: 'mall', components: '[]', status: 'published', publishedAt: '2026-09-10 10:00', previewToken: 'preview_mall_001' },
  { name: '积分商城首页', type: '积分商城', pageType: 'pointMall', components: '[]', status: 'published', publishedAt: '2026-09-10 10:05', previewToken: 'preview_pm_001' },
  { name: '会员页', type: '会员页', pageType: 'member', components: '[]', status: 'published', publishedAt: '2026-09-10 10:10', previewToken: 'preview_mem_001' }
]);

defineModule('decoration/versions', ['pageId', 'version', 'components', 'createdAt', 'operator'], [
  { pageId: 1, version: 'v1.0', components: '[]', createdAt: '2024-06-01 10:00', operator: 'admin' }
]);

defineModule('decoration/templates', ['name', 'pageType', 'components', 'description'], [
  { name: '商城首页模板', pageType: 'home', components: '[{"type":"banner","config":{"items":[]}},{"type":"navGrid","config":{"items":[]}},{"type":"goodsList","config":{}}]', description: '适合商城首页的标准布局模板' }
]);

defineModule('decoration/services', ['name', 'icon', 'link', 'sort', 'status'], [
  { name: '停车缴费', icon: 'parking', link: '/pages/parking', sort: 1, status: 'enabled' },
  { name: '快速积分', icon: 'points', link: '/pages/points', sort: 2, status: 'enabled' },
  { name: '会员码', icon: 'code', link: '/pages/code', sort: 3, status: 'enabled' },
  { name: '会员权益', icon: 'member', link: '/pages/member', sort: 4, status: 'enabled' },
  { name: '联系客服', icon: 'service', link: '/pages/service', sort: 5, status: 'enabled' },
  { name: '积分商城', icon: 'mall', link: '/pages/point-mall', sort: 6, status: 'enabled' },
  { name: '优惠券', icon: 'ticket', link: '/pages/coupons', sort: 7, status: 'enabled' },
  { name: '活动报名', icon: 'activity', link: '/pages/activity-signup', sort: 8, status: 'enabled' },
  { name: '宠物服务', icon: 'pet', link: '/pages/pet', sort: 9, status: 'enabled' }
]);

defineModule('decoration/icons', ['name', 'icon', 'category'], [
  { name: '停车', icon: '🚗', category: 'service' },
  { name: '积分', icon: '⭐', category: 'service' },
  { name: '码', icon: '🔢', category: 'service' },
  { name: '会员', icon: '👤', category: 'service' },
  { name: '客服', icon: '💬', category: 'service' },
  { name: '寻车', icon: '🔍', category: 'service' },
  { name: '打车', icon: '🚕', category: 'service' },
  { name: '充电', icon: '⚡', category: 'service' },
  { name: '宠物', icon: '🐾', category: 'service' },
  { name: '全部', icon: '☰', category: 'service' }
]);

// ===== 千人千面 =====
defineModule('decoration/audience', ['name', 'conditions', 'description'], [
  { name: '金卡会员', conditions: '{"level":["GOLD","DIAMOND"]}', description: '金卡及以上会员' },
  { name: '新用户', conditions: '{"daysSinceRegister":[0,30]}', description: '注册30天内的新用户' },
  { name: '高消费人群', conditions: '{"totalConsume":[10000,"inf"]}', description: '累计消费1万以上' }
]);

defineModule('decoration/personalization', ['pageId', 'audienceId', 'components', 'status'], [
  { pageId: 1, audienceId: 1, components: '[{"type":"banner","config":{"items":[{"image":"","link":"","title":"金卡专享"}]}}]', status: 'enabled' }
]);

// ===== 数据聚合 =====
defineModule('decoration/events', ['name', 'type', 'date', 'location', 'image', 'status'], [
  { name: 'For kids亲子运动会', type: 'activity', date: '2024-07-05', location: 'A区1-3门外广场', image: '', status: 'enabled' },
  { name: '新店开业-魏斯理', type: 'opening', date: '2024-07-01', location: 'L1层', image: '', status: 'enabled' },
  { name: '新店入驻-金粒门', type: 'opening', date: '2024-07-15', location: 'B2层', image: '', status: 'enabled' }
]);

defineModule('decoration/floors', ['name', 'code', 'sort', 'status'], [
  { name: '全部楼层', code: 'ALL', sort: 0, status: 'enabled' },
  { name: '1F', code: '1F', sort: 1, status: 'enabled' },
  { name: '2F', code: '2F', sort: 2, status: 'enabled' },
  { name: '3F', code: '3F', sort: 3, status: 'enabled' },
  { name: '4F', code: '4F', sort: 4, status: 'enabled' },
  { name: '5F', code: '5F', sort: 5, status: 'enabled' },
  { name: 'B1', code: 'B1', sort: 6, status: 'enabled' }
]);

// ===== 系统管理（补充）=====
defineModule('system/logs', ['operator', 'module', 'action', 'ip', 'time'], [
  { operator: 'admin', module: '会员档案', action: '新增', ip: '192.168.1.10', time: '2024-06-01 09:00' },
  { operator: 'li', module: '营销活动', action: '编辑', ip: '192.168.1.11', time: '2024-06-01 10:30' }
]);

defineModule('system/menus', ['name', 'path', 'icon', 'parentId', 'sort', 'status'], [
  { name: '会员数字化', path: '/member', icon: 'user', parentId: 0, sort: 1, status: 'enabled' },
  { name: '会员档案', path: '/crud/member-list', icon: '', parentId: 1, sort: 1, status: 'enabled' }
]);

// AI小票
defineModule('ai/receipt-audit', ['member', 'amount', 'aiAmount', 'aiStatus', 'auditStatus', 'pointsIssued', 'merchant', 'receiptImage', 'submitTime', 'auditRemark'], [
  { member: '张三', amount: 258, aiAmount: 258, aiStatus: 'success', auditStatus: 'approved', pointsIssued: 258, merchant: '星巴克', submitTime: '2024-07-10' },
  { member: '李四', amount: 89, aiAmount: 89, aiStatus: 'success', auditStatus: 'pending', pointsIssued: 0, merchant: '海底捞', submitTime: '2024-07-11' },
  { member: '王五', amount: 1500, aiAmount: 0, aiStatus: 'failed', auditStatus: 'pending', pointsIssued: 0, merchant: '优衣库', submitTime: '2024-07-12' },
]);
defineModule('ai/receipt-rules', ['name', 'pointsPerYuan', 'maxPoints', 'dailyLimit', 'applicableMerchant', 'minAmount', 'status'], [
  { name: '全场通用规则', pointsPerYuan: 1, maxPoints: 500, dailyLimit: 3, applicableMerchant: '', minAmount: 10, status: 'enabled' },
  { name: '餐饮专属规则', pointsPerYuan: 2, maxPoints: 300, dailyLimit: 5, applicableMerchant: '海底捞', minAmount: 50, status: 'enabled' },
]);

// 广告推广
defineModule('ad/config', ['name', 'type', 'position', 'imageUrl', 'linkUrl', 'startTime', 'endTime', 'sort', 'targetGroup', 'status'], [
  { name: '暑期大促Banner', type: 'banner', position: 'home', imageUrl: '/ads/summer-banner.jpg', linkUrl: '/activity/summer', startTime: '2024-07-01', endTime: '2024-08-31', sort: 1, targetGroup: 'all', status: 'enabled' },
  { name: '新会员弹窗', type: 'popup', position: 'home', imageUrl: '/ads/new-member.jpg', linkUrl: '/coupon/new-member', startTime: '2024-07-01', endTime: '2024-12-31', sort: 1, targetGroup: 'new', status: 'enabled' },
  { name: '启动页广告', type: 'splash', position: 'home', imageUrl: '/ads/splash-brand.jpg', linkUrl: '/brand', startTime: '2024-07-01', endTime: '2024-07-31', sort: 1, targetGroup: 'all', status: 'enabled' },
]);
defineModule('ad/precise', ['name', 'adId', 'targetGroup', 'tags', 'impressions', 'clicks', 'startTime', 'endTime', 'status'], [
  { name: '高消费会员定向投放', adId: '暑期大促Banner', targetGroup: 'custom', tags: '高消费,金卡会员', impressions: 5280, clicks: 432, startTime: '2024-07-01', endTime: '2024-08-31', status: 'enabled' },
  { name: '沉睡会员唤醒投放', adId: '新会员弹窗', targetGroup: 'inactive', tags: '', impressions: 3200, clicks: 156, startTime: '2024-07-01', endTime: '2024-08-31', status: 'enabled' },
]);

// 客服管理
defineModule('cs/knowledge', ['category', 'question', 'answer', 'keywords', 'sort', 'status'], [
  { category: 'member', question: '如何注册会员？', answer: '进入小程序点击"我的"即可快速注册成为会员', keywords: '注册,会员,加入', sort: 1, status: 'enabled' },
  { category: 'points', question: '积分怎么获取？', answer: '消费积分、签到积分、活动积分等多种方式', keywords: '积分,获取,赚取', sort: 2, status: 'enabled' },
  { category: 'parking', question: '停车费怎么交？', answer: '小程序"智慧停车"模块可直接缴费', keywords: '停车,缴费,停车费', sort: 3, status: 'enabled' },
]);
defineModule('cs/auto-reply', ['name', 'keyword', 'replyContent', 'matchType', 'priority', 'status'], [
  { name: '营业时间回复', keyword: '营业时间', replyContent: '商场营业时间为10:00-22:00，欢迎光临！', matchType: 'fuzzy', priority: 1, status: 'enabled' },
  { name: 'WiFi回复', keyword: 'WiFi|wifi|无线网', replyContent: '商场免费WiFi：HW-Mall，密码：88888888', matchType: 'regex', priority: 2, status: 'enabled' },
]);
defineModule('cs/ai-training', ['name', 'corpusCount', 'modelVersion', 'trainingParams', 'status', 'accuracy', 'updateTime'], [
  { name: '商业体行业语料训练', corpusCount: 5200, modelVersion: 'v3.2', trainingParams: '{"epochs": 50, "lr": 0.001}', status: 'completed', accuracy: 87.5, updateTime: '2024-07-01' },
  { name: '停车场景语料补充', corpusCount: 800, modelVersion: 'v3.3', trainingParams: '{"epochs": 30, "lr": 0.002}', status: 'pending', accuracy: 0, updateTime: '' },
]);
defineModule('cs/staff', ['name', 'staffNo', 'workTime', 'maxSessions', 'transferRule', 'skillTags', 'onlineStatus', 'status'], [
  { name: '王小美', staffNo: 'CS001', workTime: '09:00-18:00', maxSessions: 8, transferRule: 'idle', skillTags: '会员,积分', onlineStatus: 'online', status: 'enabled' },
  { name: '李大强', staffNo: 'CS002', workTime: '14:00-22:00', maxSessions: 6, transferRule: 'skill', skillTags: '停车,优惠券', onlineStatus: 'offline', status: 'enabled' },
]);

// 搜索管理
defineModule('search/hotwords', ['word', 'searchCount', 'type', 'sort', 'status'], [
  { word: '停车缴费', searchCount: 12580, type: 'auto', sort: 1, status: 'enabled' },
  { word: '积分兑换', searchCount: 8920, type: 'auto', sort: 2, status: 'enabled' },
  { word: '优惠券', searchCount: 6540, type: 'auto', sort: 3, status: 'enabled' },
  { word: '海底捞', searchCount: 4320, type: 'auto', sort: 4, status: 'enabled' },
  { word: '暑期活动', searchCount: 0, type: 'manual', sort: 5, status: 'enabled' },
]);
defineModule('search/scope', ['moduleName', 'searchFields', 'weight', 'status'], [
  { moduleName: 'merchant', searchFields: 'name,category,brand', weight: 10, status: 'enabled' },
  { moduleName: 'goods', searchFields: 'name,category,brand,description', weight: 8, status: 'enabled' },
  { moduleName: 'activity', searchFields: 'name,type,description', weight: 6, status: 'enabled' },
  { moduleName: 'coupon', searchFields: 'name,type,description', weight: 5, status: 'enabled' },
  { moduleName: 'brand', searchFields: 'name,category', weight: 4, status: 'enabled' },
]);

// 停车券管理
defineModule('parking/coupons', ['name', 'type', 'value', 'issueType', 'exchangePoints', 'parkingLot', 'validDays', 'totalQuota', 'usedQuota', 'status'], [
  { name: '1小时停车券', type: 'time', value: 1, issueType: 'auto', exchangePoints: 0, parkingLot: 'B1停车场', validDays: 30, totalQuota: 1000, usedQuota: 356, status: 'enabled' },
  { name: '2小时停车券', type: 'time', value: 2, issueType: 'exchange', exchangePoints: 200, parkingLot: 'B1停车场', validDays: 30, totalQuota: 500, usedQuota: 128, status: 'enabled' },
  { name: '5元停车抵扣券', type: 'amount', value: 5, issueType: 'manual', exchangePoints: 0, parkingLot: 'B2停车场', validDays: 7, totalQuota: 2000, usedQuota: 890, status: 'enabled' },
  { name: 'VIP全免停车券', type: 'free', value: 0, issueType: 'auto', exchangePoints: 0, parkingLot: 'B1停车场', validDays: 1, totalQuota: 100, usedQuota: 23, status: 'enabled' },
]);

// 公域运营增强
defineModule('channel/douyin-member', ['syncType', 'douyinOpenid', 'member', 'syncStatus', 'syncTime', 'remark'], [
  { syncType: 'register', douyinOpenid: 'dy_user_001', member: '张三', syncStatus: 'success', syncTime: '2024-07-10', remark: '抖音引流注册' },
  { syncType: 'verify', douyinOpenid: 'dy_user_002', member: '李四', syncStatus: 'success', syncTime: '2024-07-11', remark: '核销自动积分+50' },
  { syncType: 'info', douyinOpenid: 'dy_user_003', member: '王五', syncStatus: 'pending', syncTime: '', remark: '信息同步待处理' },
]);
defineModule('channel/meituan-config', ['name', 'appId', 'appSecret', 'callbackUrl', 'merchantCount', 'status'], [
  { name: '美团团购配置', appId: 'mt_app_1a2b3c', appSecret: '***', callbackUrl: 'https://api.example.com/meituan/callback', merchantCount: 12, status: 'enabled' },
]);
defineModule('channel/meituan-verify', ['couponCode', 'merchant', 'verifyType', 'verifyStatus', 'benefitIssued', 'verifyTime', 'remark'], [
  { couponCode: 'MT20240710001', merchant: '星巴克', verifyType: 'verify', verifyStatus: 'success', benefitIssued: 'yes', verifyTime: '2024-07-10', remark: '核销后自动发放50积分' },
  { couponCode: 'MT20240710002', merchant: '海底捞', verifyType: 'verify', verifyStatus: 'revoked', benefitIssued: 'no', verifyTime: '2024-07-11', remark: '用户退款已撤销' },
]);
defineModule('channel/meituan-orders', ['meituanOrderNo', 'merchant', 'goodsName', 'amount', 'syncStatus', 'orderStatus', 'syncTime'], [
  { meituanOrderNo: 'MT_ORD_001', merchant: '星巴克', goodsName: '大杯拿铁', amount: 38, syncStatus: 'synced', orderStatus: 'used', syncTime: '2024-07-10' },
  { meituanOrderNo: 'MT_ORD_002', merchant: '海底捞', goodsName: '4人套餐', amount: 298, syncStatus: 'synced', orderStatus: 'paid', syncTime: '2024-07-11' },
  { meituanOrderNo: 'MT_ORD_003', merchant: '优衣库', goodsName: '夏装满减', amount: 0, syncStatus: 'failed', orderStatus: 'unpaid', syncTime: '' },
]);

// ===== 第二阶段 - 多商业体架构 =====
defineModule('system/projects', ['name', 'code', 'type', 'dataIsolated', 'description', 'status'], [
  { name: '洋湖水街', code: 'HY-MALL', type: 'mall', dataIsolated: 'yes', description: '总部商业广场项目', status: 'enabled' },
  { name: '童心MALL', code: 'HY-OUTLET', type: 'outlet', dataIsolated: 'yes', description: '奥特莱斯项目', status: 'enabled' },
  { name: '贺龙生活广场', code: 'HY-MIXED', type: 'mixed', dataIsolated: 'yes', description: '城市综合体项目', status: 'disabled' },
]);
defineModule('points/cross-project', ['member', 'mainProject', 'mergeProject', 'mergePoints', 'status', 'mergeTime'], [
  { member: '张三', mainProject: '洋湖水街', mergeProject: '童心MALL', mergePoints: 500, status: 'merged', mergeTime: '2024-07-01' },
  { member: '李四', mainProject: '洋湖水街', mergeProject: '贺龙生活广场', mergePoints: 200, status: 'pending', mergeTime: '' },
]);
defineModule('analytics/cross-project', ['projectA', 'projectB', 'dimension', 'period', 'createTime'], [
  { projectA: '洋湖水街', projectB: '童心MALL', dimension: 'member', period: '30d', createTime: '2024-07-10' },
]);

// 商户导览增强
defineModule('merchant/locations', ['merchant', 'floor', 'positionNo', 'navMap', 'status'], [
  { merchant: '星巴克', floor: '1F', positionNo: '1F-A01', navMap: '/maps/1f.svg', status: 'enabled' },
  { merchant: '海底捞', floor: '3F', positionNo: '3F-B05', navMap: '/maps/3f.svg', status: 'enabled' },
  { merchant: '优衣库', floor: '2F', positionNo: '2F-A03', navMap: '/maps/2f.svg', status: 'enabled' },
]);
defineModule('merchant/floor-maps', ['floor', 'mapUrl', 'markedShops', 'description', 'status'], [
  { floor: '1F', mapUrl: '/maps/1f.svg', markedShops: 15, description: '一楼为精品零售区', status: 'enabled' },
  { floor: '2F', mapUrl: '/maps/2f.svg', markedShops: 12, description: '二楼为服装区', status: 'enabled' },
  { floor: '3F', mapUrl: '/maps/3f.svg', markedShops: 10, description: '三楼为餐饮区', status: 'enabled' },
]);
defineModule('merchant/food-config', ['merchant', 'cuisineType', 'recommendDishes', 'avgCost', 'promo', 'status'], [
  { merchant: '海底捞', cuisineType: 'hotpot', recommendDishes: '番茄锅底,虾滑,毛肚', avgCost: 120, promo: '午市8折', status: 'enabled' },
  { merchant: '星巴克', cuisineType: 'other', recommendDishes: '拿铁,星冰乐', avgCost: 40, promo: '', status: 'enabled' },
]);

// 积分消费比例配置
defineModule('points/consumption-ratio', ['name', 'scene', 'pointsPerYuan', 'maxDeductRate', 'minPoints', 'status'], [
  { name: '商场消费抵扣', scene: 'mall', pointsPerYuan: 10, maxDeductRate: 30, minPoints: 100, status: 'enabled' },
  { name: '停车缴费抵扣', scene: 'parking', pointsPerYuan: 10, maxDeductRate: 100, minPoints: 10, status: 'enabled' },
]);

// 商家信息/通知管理
defineModule('merchant/info', ['name', 'industry', 'contractExpiry', 'contact', 'dataSource', 'status'], [
  { name: '星巴克', industry: 'food', contractExpiry: '2025-12-31', contact: '0755-88880001', dataSource: 'liebao', status: 'enabled' },
  { name: '海底捞', industry: 'food', contractExpiry: '2025-06-30', contact: '0755-88880002', dataSource: 'liebao', status: 'enabled' },
  { name: '优衣库', industry: 'clothing', contractExpiry: '2026-03-31', contact: '0755-88880003', dataSource: 'manual', status: 'enabled' },
]);
defineModule('merchant/contracts-mgmt', ['merchant', 'contractNo', 'type', 'startDate', 'endDate', 'remindDays', 'remark'], [
  { merchant: '星巴克', contractNo: 'CT-2024-001', type: 'lease', startDate: '2023-01-01', endDate: '2025-12-31', remindDays: 30, remark: '标准租赁合同' },
  { merchant: '海底捞', contractNo: 'CT-2024-002', type: 'lease', startDate: '2023-07-01', endDate: '2025-06-30', remindDays: 60, remark: '含推广条款' },
]);
defineModule('merchant/notify-template', ['name', 'type', 'channel', 'content', 'status'], [
  { name: '活动通知模板', type: 'activity', channel: 'applet,sms', content: '尊敬的{商家名}，{活动名}即将开始，请做好准备。', status: 'enabled' },
  { name: '系统通知模板', type: 'system', channel: 'applet', content: '系统将于{日期}进行维护，预计影响{时长}。', status: 'enabled' },
]);
defineModule('merchant/notify-logs', ['merchant', 'type', 'channel', 'content', 'sendStatus', 'sendTime'], [
  { merchant: '星巴克', type: 'activity', channel: '小程序消息', content: '暑期促销活动即将开始', sendStatus: 'success', sendTime: '2024-07-01' },
  { merchant: '海底捞', type: 'system', channel: '短信', content: '系统维护通知', sendStatus: 'success', sendTime: '2024-07-05' },
]);

// 小程序装修增强
defineModule('content/decoration-preview', ['pageName', 'previewType', 'decorationId', 'createTime'], [
  { pageName: '首页装修V2', previewType: 'qr', decorationId: 'DEC_001', createTime: '2024-07-10' },
]);
defineModule('content/decoration-templates', ['name', 'pageType', 'switchCondition', 'switchRule', 'status'], [
  { name: '夏日主题模板', pageType: 'home', switchCondition: 'time', switchRule: '7月1日-8月31日', status: 'enabled' },
  { name: '默认模板', pageType: 'home', switchCondition: 'manual', switchRule: '', status: 'disabled' },
]);
defineModule('content/decoration-history', ['pageName', 'version', 'operator', 'publishTime', 'status', 'snapshot'], [
  { pageName: '首页', version: 'v2.3', operator: 'admin', publishTime: '2024-07-10', status: 'current', snapshot: '{}' },
  { pageName: '首页', version: 'v2.2', operator: 'admin', publishTime: '2024-06-15', status: 'archived', snapshot: '{}' },
]);
defineModule('content/decoration-qrcode', ['pageName', 'qrcodeUrl', 'pageLink', 'scene', 'createTime'], [
  { pageName: '首页', qrcodeUrl: '/qrcode/home.png', pageLink: 'pages/index/index', scene: 'from=poster', createTime: '2024-07-10' },
  { pageName: '积分商城', qrcodeUrl: '/qrcode/points.png', pageLink: 'pages/points/index', scene: 'from=share', createTime: '2024-07-10' },
]);
defineModule('points/mall-decoration', ['sectionName', 'sectionType', 'sort', 'displayCount', 'status'], [
  { sectionName: '为您推荐', sectionType: 'recommend', sort: 1, displayCount: 6, status: 'enabled' },
  { sectionName: '热门兑换', sectionType: 'hot', sort: 2, displayCount: 8, status: 'enabled' },
  { sectionName: '浏览轨迹', sectionType: 'history', sort: 3, displayCount: 4, status: 'enabled' },
]);

// 核销增强
defineModule('verification/export', ['name', 'scope', 'merchant', 'startDate', 'endDate', 'verifyType', 'fileFormat', 'recordCount', 'status', 'createTime'], [
  { name: '7月核销报表', scope: 'time', merchant: '', startDate: '2024-07-01', endDate: '2024-07-31', verifyType: '', fileFormat: 'excel', recordCount: 1520, status: 'completed', createTime: '2024-08-01' },
  { name: '星巴克核销明细', scope: 'merchant', merchant: '星巴克', startDate: '', endDate: '', verifyType: 'coupon', fileFormat: 'excel', recordCount: 356, status: 'completed', createTime: '2024-07-15' },
]);
defineModule('verification/points-audit', ['merchant', 'verifyType', 'points', 'member', 'auditStatus', 'verifyTime', 'auditRemark'], [
  { merchant: '星巴克', verifyType: 'coupon', points: 50, member: '张三', auditStatus: 'approved', verifyTime: '2024-07-10', auditRemark: '正常核销' },
  { merchant: '海底捞', verifyType: 'coupon', points: 200, member: '李四', auditStatus: 'pending', verifyTime: '2024-07-12', auditRemark: '' },
  { merchant: '优衣库', verifyType: 'goods', points: 500, member: '王五', auditStatus: 'rejected', verifyTime: '2024-07-11', auditRemark: '异常核销，积分退回' },
]);

// 系统安全
defineModule('security/network', ['name', 'type', 'level', 'rule', 'whiteList', 'status'], [
  { name: 'Web应用防火墙', type: 'firewall', level: 'high', rule: '仅允许HTTPS访问', whiteList: '10.0.0.0/8', status: 'enabled' },
  { name: 'DDoS基础防护', type: 'ddos', level: 'medium', rule: '单IP限流1000QPS', whiteList: '', status: 'enabled' },
  { name: 'IPS入侵防御', type: 'ips', level: 'high', rule: '拦截已知攻击特征', whiteList: '', status: 'enabled' },
]);
defineModule('security/data', ['name', 'type', 'description', 'encryptAlgorithm', 'backupCycle', 'status'], [
  { name: '传输加密策略', type: 'encrypt', description: '全站HTTPS/TLS1.3加密', encryptAlgorithm: '', backupCycle: '', status: 'enabled' },
  { name: '敏感数据加密存储', type: 'storage', description: '手机号、身份证等AES-256加密', encryptAlgorithm: 'aes256', backupCycle: '', status: 'enabled' },
  { name: '数据脱敏规则', type: 'desensitize', description: '手机号中间4位脱敏', encryptAlgorithm: '', backupCycle: '', status: 'enabled' },
  { name: '每日自动备份', type: 'backup', description: '每日凌晨2:00自动备份数据库', encryptAlgorithm: '', backupCycle: 'daily', status: 'enabled' },
]);
defineModule('security/app', ['name', 'type', 'rule', 'blockCount', 'status'], [
  { name: 'WAF防火墙', type: 'waf', rule: '拦截SQL注入、XSS等常见攻击', blockCount: 1520, status: 'enabled' },
  { name: 'SQL注入防护', type: 'sqli', rule: '参数化查询+关键字过滤', blockCount: 856, status: 'enabled' },
  { name: 'XSS防护', type: 'xss', rule: '输出编码+Content-Security-Policy', blockCount: 320, status: 'enabled' },
]);
defineModule('security/api', ['name', 'type', 'authType', 'rateLimit', 'tokenExpire', 'status'], [
  { name: 'API鉴权策略', type: 'auth', authType: 'jwt', rateLimit: 0, tokenExpire: 60, status: 'enabled' },
  { name: '接口限流策略', type: 'rate', authType: '', rateLimit: 500, tokenExpire: 0, status: 'enabled' },
  { name: '签名验证', type: 'sign', authType: '', rateLimit: 0, tokenExpire: 0, status: 'enabled' },
]);
defineModule('security/applet', ['name', 'type', 'description', 'status'], [
  { name: '代码加固策略', type: 'code', description: '小程序代码混淆加固', status: 'enabled' },
  { name: '接口防篡改', type: 'tamper', description: '接口请求签名验证', status: 'enabled' },
  { name: '防反编译', type: 'decompile', description: '代码混淆+关键逻辑加密', status: 'enabled' },
  { name: '防抓包', type: 'capture', description: 'SSL Pinning+证书校验', status: 'enabled' },
]);
defineModule('security/compliance', ['name', 'type', 'description', 'checkResult', 'status'], [
  { name: '隐私政策管理', type: 'privacy', description: '用户隐私政策展示与同意管理', checkResult: 'pass', status: 'enabled' },
  { name: '数据收集范围', type: 'collect', description: '仅收集必要个人信息', checkResult: 'pass', status: 'enabled' },
  { name: '用户数据导出', type: 'export', description: '支持用户申请导出个人数据', checkResult: 'pending', status: 'disabled' },
  { name: '用户数据删除', type: 'delete', description: '支持用户申请删除个人数据', checkResult: 'pending', status: 'disabled' },
]);
defineModule('security/audit', ['type', 'content', 'level', 'operator', 'ip', 'time'], [
  { type: 'operation', content: '管理员修改了系统配置', level: 'info', operator: 'admin', ip: '10.0.1.100', time: '2024-07-10' },
  { type: 'login', content: '异常登录：IP来自境外', level: 'warning', operator: 'unknown', ip: '203.0.113.1', time: '2024-07-11' },
  { type: 'event', content: 'SQL注入攻击被拦截', level: 'critical', operator: 'system', ip: '198.51.100.1', time: '2024-07-12' },
]);

// ===== C端小程序模块 =====
defineModule('capp/home', ['title', 'banner', 'notice', 'status'], []);
defineModule('capp/member-register', ['phone', 'code', 'inviteCode', 'status'], []);
defineModule('capp/member-profile', ['member', 'level', 'points', 'status'], []);
defineModule('capp/search', ['keyword', 'type', 'result', 'status'], []);
defineModule('capp/message', ['title', 'content', 'type', 'status', 'time'], []);
defineModule('capp/points-query', ['member', 'points', 'balance', 'status'], []);
defineModule('capp/shop-list', ['name', 'category', 'floor', 'status'], []);
defineModule('capp/shop-detail', ['name', 'category', 'floor', 'phone', 'status'], []);
defineModule('capp/restaurant-guide', ['name', 'cuisine', 'floor', 'avgCost', 'status'], []);
defineModule('capp/shop-navigation', ['from', 'to', 'route', 'status'], []);
defineModule('capp/banner-ad', ['title', 'image', 'link', 'sort', 'status'], []);
defineModule('capp/popup-ad', ['title', 'image', 'link', 'showCount', 'status'], []);
defineModule('capp/splash-ad', ['title', 'image', 'link', 'duration', 'status'], []);
defineModule('capp/personalized-ad', ['title', 'targetGroup', 'image', 'link', 'status'], []);
defineModule('capp/new-member-gift', ['member', 'giftName', 'claimed', 'status'], []);
defineModule('capp/referral', ['referrer', 'invitee', 'reward', 'status'], []);
defineModule('capp/help-coupon', ['member', 'couponName', 'needHelp', 'helped', 'status'], []);
defineModule('capp/checkin', ['member', 'points', 'continuous', 'time', 'status'], []);
defineModule('capp/game', ['name', 'type', 'reward', 'status'], []);
defineModule('capp/survey', ['title', 'questions', 'reward', 'status'], []);
defineModule('capp/vote', ['title', 'options', 'voted', 'status'], []);
defineModule('capp/activity-signup', ['activity', 'member', 'time', 'status'], []);
defineModule('capp/coupon-display', ['name', 'type', 'value', 'status'], []);
defineModule('capp/coupon-claim', ['coupon', 'member', 'time', 'status'], []);
defineModule('capp/coupon-package', ['name', 'coupons', 'price', 'status'], []);
defineModule('capp/group-buy', ['name', 'price', 'minCount', 'joined', 'status'], []);
defineModule('capp/count-card', ['name', 'times', 'price', 'validity', 'status'], []);
defineModule('capp/points-mall-home', ['title', 'banner', 'categories', 'status'], []);
defineModule('capp/points-goods', ['name', 'points', 'originalPrice', 'stock', 'image', 'category', 'giftType', 'status'], [
  { name: '星巴克咖啡券', points: 500, originalPrice: 35, stock: 100, image: '', category: '餐饮美食', giftType: 'coupon', status: 'enabled' },
  { name: '电影票2张', points: 1500, originalPrice: 80, stock: 50, image: '', category: '电影演出', giftType: 'physical', status: 'enabled' },
  { name: '100元无门槛券', points: 1000, originalPrice: 100, stock: 80, image: '', category: '生活服务', giftType: 'coupon', status: 'enabled' },
  { name: '海底捞代金券', points: 800, originalPrice: 50, stock: 60, image: '', category: '餐饮美食', giftType: 'coupon', status: 'enabled' },
  { name: '蓝牙耳机', points: 5000, originalPrice: 299, stock: 20, image: '', category: '数码电器', giftType: 'physical', status: 'enabled' },
  { name: '停车券3小时', points: 300, originalPrice: 15, stock: 200, image: '', category: '生活服务', giftType: 'parking', status: 'enabled' },
]);
defineModule('capp/points-order', ['orderNo', 'member', 'goods', 'points', 'status'], []);
defineModule('capp/mall-home', ['title', 'banner', 'categories', 'status'], []);
defineModule('capp/goods-category', ['name', 'sort', 'status'], []);
defineModule('capp/goods-detail', ['name', 'price', 'stock', 'status'], []);
defineModule('capp/order-manage', ['orderNo', 'member', 'amount', 'status'], []);
defineModule('capp/order-refund', ['orderNo', 'member', 'amount', 'reason', 'status'], []);
defineModule('capp/mall-marketing', ['name', 'type', 'startTime', 'endTime', 'status'], []);
defineModule('capp/photo-points', ['member', 'image', 'points', 'status'], []);
defineModule('capp/ai-points', ['member', 'type', 'points', 'status'], []);
defineModule('capp/pay-points', ['member', 'amount', 'points', 'status'], []);
defineModule('capp/parking-pay', ['plate', 'fee', 'duration', 'status'], []);
defineModule('capp/parking-combo', ['name', 'price', 'hours', 'status'], []);
defineModule('capp/parking-stack', ['plate', 'inTime', 'outTime', 'status'], []);
defineModule('capp/parking-senseless', ['plate', 'fee', 'status'], []);
defineModule('capp/parking-no-plate', ['ticket', 'fee', 'status'], []);
defineModule('capp/parking-exchange', ['member', 'hours', 'points', 'status'], []);
defineModule('capp/online-service', ['member', 'type', 'content', 'status'], []);
defineModule('capp/ai-service', ['member', 'question', 'answer', 'status'], []);
defineModule('capp/rental', ['item', 'member', 'outTime', 'status'], []);
defineModule('capp/rental-deposit', ['member', 'item', 'deposit', 'status'], []);
defineModule('capp/douyin-exchange', ['member', 'code', 'reward', 'status'], []);

// ===== 商家小程序模块 =====
defineModule('bapp/coupon-issue', ['coupon', 'member', 'count', 'time', 'status'], []);
defineModule('bapp/coupon-batch', ['name', 'count', 'issued', 'status'], [
  { id: 1, name: '满200减30', count: 500, issued: 328, status: 1 },
  { id: 2, name: '新人立减10', count: 1000, issued: 856, status: 1 },
  { id: 3, name: '停车券1小时', count: 200, issued: 200, status: 0 },
]);
defineModule('bapp/coupon-verify', ['code', 'memberName', 'time', 'status'], [
  { id: 1, code: 'V20240615001', memberName: '张三', time: '2024-06-15 12:30', status: 1 },
  { id: 2, code: 'V20240615002', memberName: '李四', time: '2024-06-15 11:20', status: 1 },
  { id: 3, code: 'V20240614003', memberName: '王五', time: '2024-06-14 18:00', status: 1 },
]);
defineModule('bapp/parking-issue', ['plate', 'hours', 'reason', 'status'], [
  { id: 1, plate: '粤B12345', hours: 2, reason: '消费满100', status: 1 },
  { id: 2, plate: '粤A88888', hours: 1, reason: '会员权益', status: 1 },
  { id: 3, plate: '京N66666', hours: 4, reason: 'VIP客户', status: 1 },
]);
defineModule('bapp/order-verify', ['orderNo', 'memberName', 'time', 'status'], [
  { id: 1, orderNo: 'O20240615001', memberName: '张三', time: '2024-06-15 12:00', status: 1 },
  { id: 2, orderNo: 'O20240615002', memberName: '李四', time: '2024-06-15 13:30', status: 1 },
]);
defineModule('bapp/group-verify', ['code', 'memberName', 'time', 'status'], [
  { id: 1, code: 'G20240615001', memberName: '王五', time: '2024-06-15 10:00', status: 1 },
  { id: 2, code: 'G20240614002', memberName: '赵六', time: '2024-06-14 15:00', status: 1 },
]);
defineModule('bapp/activity-verify', ['activity', 'memberName', 'time', 'status'], [
  { id: 1, activity: '暑期亲子活动', memberName: '张三', time: '2024-06-15 09:00', status: 1 },
  { id: 2, activity: '美食节品鉴', memberName: '李四', time: '2024-06-14 14:00', status: 1 },
]);
defineModule('bapp/points-ledger', ['memberName', 'points', 'type', 'time', 'status'], [
  { id: 1, memberName: '张三', points: 30, type: '消费', time: '2024-06-15 12:30', status: 1 },
  { id: 2, memberName: '李四', points: 10, type: '签到', time: '2024-06-15 08:00', status: 1 },
  { id: 3, memberName: '王五', points: -50, type: '兑换', time: '2024-06-14 16:00', status: 1 },
  { id: 4, memberName: '赵六', points: 100, type: '活动', time: '2024-06-14 10:00', status: 1 },
]);
defineModule('bapp/verify-stats', ['date', 'count', 'amount', 'status'], [
  { id: 1, date: '2024-06-15', count: 28, amount: 2450, status: 1 },
  { id: 2, date: '2024-06-14', count: 35, amount: 3120, status: 1 },
  { id: 3, date: '2024-06-13', count: 22, amount: 1860, status: 1 },
  { id: 4, date: '2024-06-12', count: 18, amount: 1540, status: 1 },
  { id: 5, date: '2024-06-11', count: 30, amount: 2680, status: 1 },
  { id: 6, date: '2024-06-10', count: 25, amount: 2100, status: 1 },
  { id: 7, date: '2024-06-09', count: 40, amount: 3560, status: 1 },
]);
defineModule('bapp/sales-stats', ['date', 'revenue', 'orders', 'status'], [
  { id: 1, date: '2024-06-15', revenue: 12500, orders: 48, status: 1 },
  { id: 2, date: '2024-06-14', revenue: 15800, orders: 62, status: 1 },
  { id: 3, date: '2024-06-13', revenue: 9200, orders: 35, status: 1 },
  { id: 4, date: '2024-06-12', revenue: 7800, orders: 28, status: 1 },
  { id: 5, date: '2024-06-11', revenue: 13600, orders: 55, status: 1 },
  { id: 6, date: '2024-06-10', revenue: 11200, orders: 42, status: 1 },
  { id: 7, date: '2024-06-09', revenue: 18900, orders: 75, status: 1 },
]);
defineModule('bapp/shop-info', ['name', 'phone', 'address', 'status'], [
  { id: 1, name: '海底捞火锅', phone: '0755-12345678', address: '深圳市南山区科技园1号', status: 1 },
]);
defineModule('bapp/shop-notice', ['title', 'content', 'time', 'status'], [
  { id: 1, title: '端午节营业时间调整', content: '6月10日-12日营业时间调整为10:00-22:00', time: '2024-06-08', status: 1 },
  { id: 2, title: '新品上市', content: '夏季限定冰品系列上线，会员享8折', time: '2024-06-05', status: 1 },
  { id: 3, title: '会员日活动', content: '每周三会员日，双倍积分', time: '2024-06-01', status: 0 },
]);

// 商户权限配置（后台控制商家是否有发券等功能，默认不能发券只能核销）
defineModule('merchant/permissions', ['shopId', 'merchantName', 'category', 'canIssueCoupon', 'canIssueParking', 'canManageShop', 'canViewStats', 'canViewPoints', 'canOrderVerify', 'canGroupVerify', 'canActivityVerify', 'status'], [
  { shopId: 1, merchantName: '海底捞', category: '餐饮', canIssueCoupon: false, canIssueParking: false, canManageShop: true, canViewStats: true, canViewPoints: true, canOrderVerify: true, canGroupVerify: true, canActivityVerify: true, status: 'enabled' },
  { shopId: 2, merchantName: '星巴克', category: '餐饮', canIssueCoupon: false, canIssueParking: false, canManageShop: true, canViewStats: true, canViewPoints: true, canOrderVerify: true, canGroupVerify: true, canActivityVerify: true, status: 'enabled' },
  { shopId: 3, merchantName: '优衣库', category: '服饰', canIssueCoupon: false, canIssueParking: false, canManageShop: true, canViewStats: true, canViewPoints: false, canOrderVerify: true, canGroupVerify: false, canActivityVerify: false, status: 'enabled' },
  { shopId: 4, merchantName: '华为体验店', category: '数码', canIssueCoupon: true, canIssueParking: true, canManageShop: true, canViewStats: true, canViewPoints: true, canOrderVerify: true, canGroupVerify: true, canActivityVerify: true, status: 'enabled' },
]);

// ===================== 集团结算与积分清算体系 =====================
// 模块1：经营主体档案管理
// 1.1 主体信息维护
defineModule('settlement/entities', ['entityCode', 'entityName', 'creditCode', 'connectCode', 'invoiceTitle', 'invoiceTaxNo', 'invoiceBank', 'invoiceBankAccount', 'invoiceAddress', 'invoicePhone', 'apiKey', 'apiSecret', 'contactName', 'contactPhone', 'contactEmail', 'status', 'createdAt'], [
  { entityCode: 'ENT001', entityName: '泓盈智慧零售（深圳）集团有限公司', creditCode: '91440300MA5F001', connectCode: 'LW-GROUP-001', invoiceTitle: '泓盈智慧零售（深圳）集团有限公司', invoiceTaxNo: '91440300MA5F001', invoiceBank: '招商银行深圳分行', invoiceBankAccount: '7559 1000 0001 2345', invoiceAddress: '深圳市南山区科技园', invoicePhone: '0755-88880001', apiKey: 'apikey_001_group', apiSecret: '********', contactName: '王总', contactPhone: '13800000001', contactEmail: 'wang@liwei.com', status: 'enabled', createdAt: '2025-01-01 09:00:00' },
  { entityCode: 'ENT002', entityName: '泓盈百货（广州）有限公司', creditCode: '91440100MA5F002', connectCode: 'LW-GZ-002', invoiceTitle: '泓盈百货（广州）有限公司', invoiceTaxNo: '91440100MA5F002', invoiceBank: '招商银行广州分行', invoiceBankAccount: '7559 2000 0002 3456', invoiceAddress: '广州市天河区珠江新城', invoicePhone: '020-88880002', apiKey: 'apikey_002_gz', apiSecret: '********', contactName: '李总', contactPhone: '13800000002', contactEmail: 'li@liwei.com', status: 'enabled', createdAt: '2025-03-15 10:00:00' },
  { entityCode: 'ENT003', entityName: '泓盈购物中心（东莞）有限公司', creditCode: '91441900MA5F003', connectCode: 'LW-DG-003', invoiceTitle: '泓盈购物中心（东莞）有限公司', invoiceTaxNo: '91441900MA5F003', invoiceBank: '招商银行东莞分行', invoiceBankAccount: '7559 3000 0003 4567', invoiceAddress: '东莞市南城区CBD', invoicePhone: '0769-88880003', apiKey: 'apikey_003_dg', apiSecret: '********', contactName: '张总', contactPhone: '13800000003', contactEmail: 'zhang@liwei.com', status: 'enabled', createdAt: '2025-06-20 09:30:00' },
  { entityCode: 'ENT004', entityName: '泓盈餐饮（佛山）有限公司', creditCode: '91440600MA5F004', connectCode: 'LW-FS-004', invoiceTitle: '泓盈餐饮（佛山）有限公司', invoiceTaxNo: '91440600MA5F004', invoiceBank: '招商银行佛山分行', invoiceBankAccount: '7559 4000 0004 5678', invoiceAddress: '佛山市禅城区祖庙路', invoicePhone: '0757-88880004', apiKey: 'apikey_004_fs', apiSecret: '********', contactName: '赵总', contactPhone: '13800000004', contactEmail: 'zhao@liwei.com', status: 'enabled', createdAt: '2025-09-10 14:20:00' },
  { entityCode: 'ENT005', entityName: '泓盈数码（深圳）有限公司', creditCode: '91440300MA5F005', connectCode: 'LW-SZ-SM-005', invoiceTitle: '泓盈数码（深圳）有限公司', invoiceTaxNo: '91440300MA5F005', invoiceBank: '招商银行深圳分行', invoiceBankAccount: '7559 5000 0005 6789', invoiceAddress: '深圳市福田区华强北', invoicePhone: '0755-88880005', apiKey: 'apikey_005_sm', apiSecret: '********', contactName: '孙总', contactPhone: '13800000005', contactEmail: 'sun@liwei.com', status: 'disabled', createdAt: '2025-12-01 11:00:00' },
]);
// 1.2 结算准入开关配置
defineModule('settlement/entity-switches', ['entityCode', 'entityName', 'canCrossEntityPoints', 'canCrossEntityCash', 'effectTime', 'auditTrail', 'operator', 'updatedAt'], [
  { entityCode: 'ENT001', entityName: '泓盈智慧零售（深圳）集团有限公司', canCrossEntityPoints: true, canCrossEntityCash: true, effectTime: '2026-01-01 00:00:00', auditTrail: '初始配置', operator: 'admin', updatedAt: '2026-01-01 00:00:00' },
  { entityCode: 'ENT002', entityName: '泓盈百货（广州）有限公司', canCrossEntityPoints: true, canCrossEntityCash: true, effectTime: '2026-01-01 00:00:00', auditTrail: '初始配置', operator: 'admin', updatedAt: '2026-01-01 00:00:00' },
  { entityCode: 'ENT003', entityName: '泓盈购物中心（东莞）有限公司', canCrossEntityPoints: true, canCrossEntityCash: false, effectTime: '2026-04-01 00:00:00', auditTrail: '现金结算开关关闭（自营财务独立）', operator: 'admin', updatedAt: '2026-03-25 15:00:00' },
  { entityCode: 'ENT004', entityName: '泓盈餐饮（佛山）有限公司', canCrossEntityPoints: false, canCrossEntityCash: false, effectTime: '2026-06-01 00:00:00', auditTrail: '餐饮板块暂不接入跨主体清算', operator: 'admin', updatedAt: '2026-05-20 10:00:00' },
  { entityCode: 'ENT005', entityName: '泓盈数码（深圳）有限公司', canCrossEntityPoints: false, canCrossEntityCash: false, effectTime: '2026-07-01 00:00:00', auditTrail: '主体停用自动关闭', operator: 'system', updatedAt: '2026-06-30 23:59:59' },
]);
// 1.3 子公司积分参数配置
defineModule('settlement/points-config', ['entityCode', 'entityName', 'baseRate', 'pointsMultiplier', 'validDays', 'operator', 'updatedAt'], [
  { entityCode: 'ENT001', entityName: '泓盈智慧零售（深圳）集团有限公司', baseRate: '1元=1积分(集团锁定)', pointsMultiplier: 1.0, validDays: 365, operator: 'admin', updatedAt: '2026-01-01 00:00:00' },
  { entityCode: 'ENT002', entityName: '泓盈百货（广州）有限公司', baseRate: '1元=1积分(集团锁定)', pointsMultiplier: 1.2, validDays: 365, operator: 'admin', updatedAt: '2026-01-15 14:30:00' },
  { entityCode: 'ENT003', entityName: '泓盈购物中心（东莞）有限公司', baseRate: '1元=1积分(集团锁定)', pointsMultiplier: 1.5, validDays: 730, operator: 'admin', updatedAt: '2026-04-01 10:00:00' },
  { entityCode: 'ENT004', entityName: '泓盈餐饮（佛山）有限公司', baseRate: '1元=1积分(集团锁定)', pointsMultiplier: 0.8, validDays: 180, operator: 'admin', updatedAt: '2026-06-01 09:00:00' },
]);
// 1.4 主体账号权限分配
defineModule('settlement/entity-users', ['entityCode', 'entityName', 'account', 'realName', 'phone', 'role', 'permissionScope', 'status', 'createdAt'], [
  { entityCode: 'ENT001', entityName: '泓盈智慧零售（深圳）集团有限公司', account: 'admin', realName: '集团管理员', phone: '13800000000', role: '集团管理员', permissionScope: '全部主体：全功能', status: 'enabled', createdAt: '2025-01-01 09:00:00' },
  { entityCode: 'ENT002', entityName: '泓盈百货（广州）有限公司', account: 'gz_finance', realName: '广州财务', phone: '13800000101', role: '子公司财务', permissionScope: 'ENT002:对账报表/业务流水只读', status: 'enabled', createdAt: '2026-02-10 10:00:00' },
  { entityCode: 'ENT002', entityName: '泓盈百货（广州）有限公司', account: 'gz_operator', realName: '广州运营', phone: '13800000102', role: '子公司运营', permissionScope: 'ENT002:业务流水只读', status: 'enabled', createdAt: '2026-02-10 10:05:00' },
  { entityCode: 'ENT003', entityName: '泓盈购物中心（东莞）有限公司', account: 'dg_finance', realName: '东莞财务', phone: '13800000201', role: '子公司财务', permissionScope: 'ENT003:对账报表/业务流水只读', status: 'enabled', createdAt: '2026-04-15 09:00:00' },
  { entityCode: 'ENT004', entityName: '泓盈餐饮（佛山）有限公司', account: 'fs_finance', realName: '佛山财务', phone: '13800000301', role: '子公司财务', permissionScope: 'ENT004:对账报表/业务流水只读', status: 'enabled', createdAt: '2026-06-15 09:30:00' },
]);
// 1.5 主体操作审计日志查询
defineModule('settlement/entity-audit-logs', ['entityCode', 'entityName', 'actionType', 'fieldName', 'beforeValue', 'afterValue', 'operator', 'opTime', 'reason'], [
  { entityCode: 'ENT003', entityName: '泓盈购物中心（东莞）有限公司', actionType: '修改准入开关', fieldName: 'canCrossEntityCash', beforeValue: 'true', afterValue: 'false', operator: 'admin', opTime: '2026-03-25 15:00:00', reason: '自营财务独立，不参与集团现金结算' },
  { entityCode: 'ENT004', entityName: '泓盈餐饮（佛山）有限公司', actionType: '修改准入开关', fieldName: 'canCrossEntityPoints', beforeValue: 'true', afterValue: 'false', operator: 'admin', opTime: '2026-05-20 10:00:00', reason: '餐饮板块暂不接入跨主体清算' },
  { entityCode: 'ENT002', entityName: '泓盈百货（广州）有限公司', actionType: '修改积分参数', fieldName: 'pointsMultiplier', beforeValue: '1.0', afterValue: '1.2', operator: 'admin', opTime: '2026-01-15 14:30:00', reason: '广州百货店庆月增加积分倍率' },
  { entityCode: 'ENT003', entityName: '泓盈购物中心（东莞）有限公司', actionType: '修改积分参数', fieldName: 'validDays', beforeValue: '365', afterValue: '730', operator: 'admin', opTime: '2026-04-01 10:00:00', reason: '东莞购物中心会员政策调整' },
  { entityCode: 'ENT005', entityName: '泓盈数码（深圳）有限公司', actionType: '停用主体', fieldName: 'status', beforeValue: 'enabled', afterValue: 'disabled', operator: 'admin', opTime: '2026-06-30 23:59:59', reason: '业务板块剥离' },
]);

// 模块2：积分结算中心
// 2.1 积分批次台账查询
defineModule('settlement/points-batches', ['batchNo', 'entityCode', 'entityName', 'issueTime', 'totalPoints', 'validEndTime', 'consumedPoints', 'remainingPoints', 'expiredPoints', 'settleTag', 'settleTagReason', 'createdAt'], [
  { batchNo: 'PB20260700001', entityCode: 'ENT001', entityName: '泓盈智慧零售（深圳）集团有限公司', issueTime: '2026-07-01 00:00:00', totalPoints: 50000, validEndTime: '2027-07-01 00:00:00', consumedPoints: 32500, remainingPoints: 17500, expiredPoints: 0, settleTag: '全域通兑积分（可清算）', settleTagReason: '发放时ENT001积分开关开启', createdAt: '2026-07-01 00:00:00' },
  { batchNo: 'PB20260700002', entityCode: 'ENT002', entityName: '泓盈百货（广州）有限公司', issueTime: '2026-07-05 09:30:00', totalPoints: 30000, validEndTime: '2027-07-05 09:30:00', consumedPoints: 18600, remainingPoints: 11400, expiredPoints: 0, settleTag: '全域通兑积分（可清算）', settleTagReason: '发放时ENT002积分开关开启', createdAt: '2026-07-05 09:30:00' },
  { batchNo: 'PB20260700003', entityCode: 'ENT003', entityName: '泓盈购物中心（东莞）有限公司', issueTime: '2026-07-10 11:00:00', totalPoints: 18000, validEndTime: '2028-07-10 11:00:00', consumedPoints: 5400, remainingPoints: 12600, expiredPoints: 0, settleTag: '全域通兑积分（可清算）', settleTagReason: '发放时ENT003积分开关开启', createdAt: '2026-07-10 11:00:00' },
  { batchNo: 'PB20260700004', entityCode: 'ENT004', entityName: '泓盈餐饮（佛山）有限公司', issueTime: '2026-07-12 14:15:00', totalPoints: 12000, validEndTime: '2026-12-09 14:15:00', consumedPoints: 2100, remainingPoints: 9900, expiredPoints: 0, settleTag: '仅限门店使用（不可清算）', settleTagReason: '发放时ENT004积分开关关闭', createdAt: '2026-07-12 14:15:00' },
  { batchNo: 'PB20260600009', entityCode: 'ENT005', entityName: '泓盈数码（深圳）有限公司', issueTime: '2026-06-01 10:00:00', totalPoints: 25000, validEndTime: '2027-06-01 10:00:00', consumedPoints: 12000, remainingPoints: 0, expiredPoints: 13000, settleTag: '仅限门店使用（不可清算）', settleTagReason: '发放时ENT005积分开关已关闭', createdAt: '2026-06-01 10:00:00' },
]);
// 2.2 积分消耗流水查询
defineModule('settlement/points-consume', ['consumeNo', 'memberName', 'memberPhone', 'consumeTime', 'consumeShop', 'consumeType', 'consumeAmount', 'sourceBatchNo', 'sourceEntityCode', 'sourceEntityName', 'sourceSettleTag', 'fifoOrder', 'interceptInfo', 'orderNo', 'createdAt'], [
  { consumeNo: 'PC20260723001', memberName: '林小红', memberPhone: '13900139001', consumeTime: '2026-07-23 14:30:00', consumeShop: 'ENT002-广州百货', consumeType: '跨业态兑换', consumeAmount: 500, sourceBatchNo: 'PB20260700001', sourceEntityCode: 'ENT001', sourceEntityName: '泓盈智慧零售（深圳）集团有限公司', sourceSettleTag: '全域通兑积分（可清算）', fifoOrder: 1, interceptInfo: '通过：可清算积分支持跨业态兑换', orderNo: 'M202607230001', createdAt: '2026-07-23 14:30:00' },
  { consumeNo: 'PC20260723002', memberName: '陈志强', memberPhone: '13900139002', consumeTime: '2026-07-23 16:15:00', consumeShop: 'ENT002-广州百货', consumeType: '百货抵现', consumeAmount: 300, sourceBatchNo: 'PB20260700002', sourceEntityCode: 'ENT002', sourceEntityName: '泓盈百货（广州）有限公司', sourceSettleTag: '全域通兑积分（可清算）', fifoOrder: 1, interceptInfo: '通过', orderNo: 'M202607230002', createdAt: '2026-07-23 16:15:00' },
  { consumeNo: 'PC20260722001', memberName: '冯刚', memberPhone: '13900139010', consumeTime: '2026-07-22 11:20:00', consumeShop: 'ENT001-深圳旗舰店', consumeType: '跨业态兑换（已拦截）', consumeAmount: 800, sourceBatchNo: 'PB20260700004', sourceEntityCode: 'ENT004', sourceEntityName: '泓盈餐饮（佛山）有限公司', sourceSettleTag: '仅限门店使用（不可清算）', fifoOrder: 1, interceptInfo: '拦截：不可清算积分仅限发放门店ENT004-佛山餐饮核销，本次消费门店ENT001不符', orderNo: '-', createdAt: '2026-07-22 11:20:00' },
  { consumeNo: 'PC20260721001', memberName: '黄丽萍', memberPhone: '13900139003', consumeTime: '2026-07-21 18:30:00', consumeShop: 'ENT003-东莞购物中心', consumeType: '购物中心消费抵现', consumeAmount: 200, sourceBatchNo: 'PB20260700003', sourceEntityCode: 'ENT003', sourceEntityName: '泓盈购物中心（东莞）有限公司', sourceSettleTag: '全域通兑积分（可清算）', fifoOrder: 1, interceptInfo: '通过', orderNo: 'M202607210003', createdAt: '2026-07-21 18:30:00' },
  { consumeNo: 'PC20260720001', memberName: '赵敏', memberPhone: '13900139005', consumeTime: '2026-07-20 13:40:00', consumeShop: 'ENT004-佛山餐饮', consumeType: '餐饮抵现', consumeAmount: 150, sourceBatchNo: 'PB20260700004', sourceEntityCode: 'ENT004', sourceEntityName: '泓盈餐饮（佛山）有限公司', sourceSettleTag: '仅限门店使用（不可清算）', fifoOrder: 1, interceptInfo: '通过：同门店核销', orderNo: 'M202607200004', createdAt: '2026-07-20 13:40:00' },
]);
// 2.3 积分过期台账查询
defineModule('settlement/points-expire', ['batchNo', 'entityCode', 'entityName', 'expireTime', 'expirePoints', 'costUnit', 'totalCost', 'settleTag', 'createdAt'], [
  { batchNo: 'PB20250600005', entityCode: 'ENT001', entityName: '泓盈智慧零售（深圳）集团有限公司', expireTime: '2026-06-01 00:00:00', expirePoints: 13000, costUnit: '0.01元/积分', totalCost: 130, settleTag: '全域通兑积分（可清算）', createdAt: '2026-06-01 00:00:00' },
  { batchNo: 'PB20250700008', entityCode: 'ENT002', entityName: '泓盈百货（广州）有限公司', expireTime: '2026-07-05 00:00:00', expirePoints: 2100, costUnit: '0.012元/积分', totalCost: 25.2, settleTag: '全域通兑积分（可清算）', createdAt: '2026-07-05 00:00:00' },
  { batchNo: 'PB20251200003', entityCode: 'ENT004', entityName: '泓盈餐饮（佛山）有限公司', expireTime: '2026-06-09 00:00:00', expirePoints: 5600, costUnit: '0.008元/积分', totalCost: 44.8, settleTag: '仅限门店使用（不可清算）', createdAt: '2026-06-09 00:00:00' },
  { batchNo: 'PB20260600009', entityCode: 'ENT005', entityName: '泓盈数码（深圳）有限公司', expireTime: '2026-07-01 00:00:00', expirePoints: 13000, costUnit: '0.01元/积分', totalCost: 130, settleTag: '仅限门店使用（不可清算）', createdAt: '2026-07-01 00:00:00' },
]);
// 2.4 积分清算单据管理
defineModule('settlement/points-bills', ['billNo', 'period', 'entityCount', 'settleablePoints', 'settleableCost', 'status', 'confirmTime', 'pushTime', 'generatedBy', 'generateType', 'sourceDetailCount', 'createdAt'], [
  { billNo: 'PTS20260601', period: '2026年06月', entityCount: 3, settleablePoints: 48600, settleableCost: 500.20, status: '推送现金结算中心', confirmTime: '2026-07-08 15:30:00', pushTime: '2026-07-08 16:00:00', generatedBy: 'system', generateType: '系统按周期自动生成', sourceDetailCount: 1520, createdAt: '2026-07-01 02:00:00' },
  { billNo: 'PTS20260715M', period: '2026年07月（中）', entityCount: 2, settleablePoints: 12500, settleableCost: 128.50, status: '子公司已确认', confirmTime: '2026-07-18 10:15:00', pushTime: '', generatedBy: 'admin', generateType: '手动生成', sourceDetailCount: 380, createdAt: '2026-07-16 09:20:00' },
  { billNo: 'PTS20260701P', period: '2026年07月', entityCount: 3, settleablePoints: 36800, settleableCost: 380.00, status: '待对账', confirmTime: '', pushTime: '', generatedBy: 'system', generateType: '系统按周期自动生成', sourceDetailCount: 890, createdAt: '2026-07-25 02:00:00' },
  { billNo: 'PTS20260501-V', period: '2026年05月（作废）', entityCount: 2, settleablePoints: 0, settleableCost: 0, status: '已作废', confirmTime: '', pushTime: '', generatedBy: 'system', generateType: '作废（未确认前撤销）', sourceDetailCount: 0, createdAt: '2026-06-01 02:00:00' },
]);
// 2.5 积分对账报表
defineModule('settlement/points-report', ['reportNo', 'entityCode', 'entityName', 'period', 'issuedPoints', 'settleableConsumePoints', 'pendingCost', 'settledCost', 'reportScope', 'createdAt'], [
  { reportNo: 'RPT-P-202606', entityCode: 'ALL', entityName: '【集团汇总】', period: '2026年06月', issuedPoints: 128000, settleableConsumePoints: 48600, pendingCost: 500.20, settledCost: 0, reportScope: '参与清算主体', createdAt: '2026-07-02 09:00:00' },
  { reportNo: 'RPT-P-202606-ENT001', entityCode: 'ENT001', entityName: '泓盈智慧零售（深圳）集团有限公司', period: '2026年06月', issuedPoints: 50000, settleableConsumePoints: 25600, pendingCost: 256.00, settledCost: 0, reportScope: 'ENT001自身', createdAt: '2026-07-02 09:00:05' },
  { reportNo: 'RPT-P-202606-ENT002', entityCode: 'ENT002', entityName: '泓盈百货（广州）有限公司', period: '2026年06月', issuedPoints: 30000, settleableConsumePoints: 15200, pendingCost: 182.40, settledCost: 0, reportScope: 'ENT002自身', createdAt: '2026-07-02 09:00:10' },
  { reportNo: 'RPT-P-202606-ENT003', entityCode: 'ENT003', entityName: '泓盈购物中心（东莞）有限公司', period: '2026年06月', issuedPoints: 48000, settleableConsumePoints: 7800, pendingCost: 61.80, settledCost: 0, reportScope: 'ENT003自身', createdAt: '2026-07-02 09:00:15' },
]);
// 2.6 积分人工调账管理
defineModule('settlement/points-adjust', ['adjustNo', 'entityCode', 'entityName', 'memberName', 'memberPhone', 'adjustType', 'adjustPoints', 'originalBatchNo', 'reason', 'approvalStatus', 'approver', 'approvalTime', 'operator', 'createdAt'], [
  { adjustNo: 'PA202607001', entityCode: 'ENT002', entityName: '泓盈百货（广州）有限公司', memberName: '林小红', memberPhone: '13900139001', adjustType: '补记积分', adjustPoints: 200, originalBatchNo: 'PB20260700001', reason: '系统漏记7月23日消费积分', approvalStatus: '已审批', approver: 'admin', approvalTime: '2026-07-24 10:20:00', operator: 'gz_finance', createdAt: '2026-07-24 09:30:00' },
  { adjustNo: 'PA202607002', entityCode: 'ENT003', entityName: '泓盈购物中心（东莞）有限公司', memberName: '黄丽萍', memberPhone: '13900139003', adjustType: '扣减积分', adjustPoints: -500, originalBatchNo: 'PB20260700003', reason: '退货退回对应积分', approvalStatus: '已审批', approver: 'admin', approvalTime: '2026-07-22 14:10:00', operator: 'dg_finance', createdAt: '2026-07-22 13:50:00' },
  { adjustNo: 'PA202607003', entityCode: 'ENT001', entityName: '泓盈智慧零售（深圳）集团有限公司', memberName: '陈志强', memberPhone: '13900139002', adjustType: '跨主体转移', adjustPoints: 800, originalBatchNo: 'PB20260700002→PB20260700001', reason: '原ENT002离职员工积分异动至集团池', approvalStatus: '待审批', approver: '', approvalTime: '', operator: 'admin', createdAt: '2026-07-25 16:00:00' },
]);

// 模块3：现金结算中心
// 3.1 结算账户总览
defineModule('settlement/cash-accounts', ['accountNo', 'accountType', 'entityCode', 'entityName', 'accountName', 'bankName', 'bankAccount', 'realTimeBalance', 'frozenAmount', 'availableBalance', 'sourceAggregatePay', 'sourceOffline', 'lastChangeTime'], [
  { accountNo: 'ACC-GROUP-001', accountType: '集团主结算账户', entityCode: 'ENT001', entityName: '泓盈智慧零售（深圳）集团有限公司', accountName: '泓盈智慧零售（深圳）集团有限公司-结算专户', bankName: '招商银行深圳分行', bankAccount: '7559 1000 0001 2345', realTimeBalance: 5860000.00, frozenAmount: 120000.00, availableBalance: 5740000.00, sourceAggregatePay: 3580000.00, sourceOffline: 2280000.00, lastChangeTime: '2026-07-25 23:59:00' },
  { accountNo: 'ACC-ENT-002', accountType: '子公司结算账户', entityCode: 'ENT002', entityName: '泓盈百货（广州）有限公司', accountName: '泓盈百货（广州）有限公司-结算专户', bankName: '招商银行广州分行', bankAccount: '7559 2000 0002 3456', realTimeBalance: 820000.00, frozenAmount: 50000.00, availableBalance: 770000.00, sourceAggregatePay: 420000.00, sourceOffline: 400000.00, lastChangeTime: '2026-07-25 23:58:00' },
  { accountNo: 'ACC-ENT-003', accountType: '子公司结算账户', entityCode: 'ENT003', entityName: '泓盈购物中心（东莞）有限公司', accountName: '泓盈购物中心（东莞）有限公司-结算专户', bankName: '招商银行东莞分行', bankAccount: '7559 3000 0003 4567', realTimeBalance: 560000.00, frozenAmount: 30000.00, availableBalance: 530000.00, sourceAggregatePay: 0, sourceOffline: 560000.00, lastChangeTime: '2026-07-25 23:57:00' },
  { accountNo: 'ACC-ENT-004', accountType: '子公司结算账户', entityCode: 'ENT004', entityName: '泓盈餐饮（佛山）有限公司', accountName: '泓盈餐饮（佛山）有限公司-结算专户', bankName: '招商银行佛山分行', bankAccount: '7559 4000 0004 5678', realTimeBalance: 320000.00, frozenAmount: 0, availableBalance: 320000.00, sourceAggregatePay: 0, sourceOffline: 320000.00, lastChangeTime: '2026-07-25 23:56:00' },
]);
// 3.2 账户资金流水查询
defineModule('settlement/cash-flows', ['flowNo', 'accountNo', 'entityCode', 'entityName', 'accountType', 'inOut', 'amount', 'balance', 'bizType', 'bizNo', 'settleChannel', 'settleChannelMark', 'remark', 'operator', 'createdAt'], [
  { flowNo: 'CF20260725001', accountNo: 'ACC-GROUP-001', entityCode: 'ENT001', entityName: '集团主账户', accountType: '集团主结算账户', inOut: '入', amount: 128000.00, balance: 5860000.00, bizType: '积分清算', bizNo: 'PTS20260601', settleChannel: '线上聚合支付', settleChannelMark: '线上自动结算', remark: '6月积分清算-子公司应付合计', operator: 'system', createdAt: '2026-07-25 09:30:00' },
  { flowNo: 'CF20260725002', accountNo: 'ACC-ENT-002', entityCode: 'ENT002', entityName: '泓盈百货（广州）有限公司', accountType: '子公司结算账户', inOut: '出', amount: 182400.00, balance: 820000.00, bizType: '积分清算', bizNo: 'PTS20260601', settleChannel: '线上聚合支付', settleChannelMark: '线上自动结算', remark: '6月积分清算-ENT002应付集团', operator: 'system', createdAt: '2026-07-25 09:35:00' },
  { flowNo: 'CF20260720001', accountNo: 'ACC-ENT-003', entityCode: 'ENT003', entityName: '泓盈购物中心（东莞）有限公司', accountType: '子公司结算账户', inOut: '入', amount: 380000.00, balance: 560000.00, bizType: '储值交易', bizNo: 'STV-202607-汇总', settleChannel: '线下银行转账', settleChannelMark: '线下手工打款', remark: '东莞购物中心储值业务汇总到账', operator: 'dg_finance', createdAt: '2026-07-20 15:20:00' },
  { flowNo: 'CF20260718001', accountNo: 'ACC-ENT-004', entityCode: 'ENT004', entityName: '泓盈餐饮（佛山）有限公司', accountType: '子公司结算账户', inOut: '入', amount: 80000.00, balance: 320000.00, bizType: '线下往来', bizNo: 'REM-20260718', settleChannel: '线下银行转账', settleChannelMark: '线下手工打款', remark: '佛山餐饮与集团往来款项', operator: 'fs_finance', createdAt: '2026-07-18 10:30:00' },
]);
// 3.3 资金应收应付台账查询
defineModule('settlement/cash-ledger', ['ledgerNo', 'fromEntityCode', 'fromEntityName', 'toEntityCode', 'toEntityName', 'sourceType', 'sourceBillNo', 'amount', 'paidAmount', 'status', 'dueDate', 'createdAt'], [
  { ledgerNo: 'LED-202606-PTS0601-A', fromEntityCode: 'ENT002', fromEntityName: '泓盈百货（广州）有限公司', toEntityCode: 'ENT001', toEntityName: '泓盈智慧零售（深圳）集团有限公司', sourceType: '积分清算业务', sourceBillNo: 'PTS20260601', amount: 182400.00, paidAmount: 182400.00, status: '已结清', dueDate: '2026-07-15', createdAt: '2026-07-08 16:00:00' },
  { ledgerNo: 'LED-202606-PTS0601-B', fromEntityCode: 'ENT003', fromEntityName: '泓盈购物中心（东莞）有限公司', toEntityCode: 'ENT001', toEntityName: '泓盈智慧零售（深圳）集团有限公司', sourceType: '积分清算业务', sourceBillNo: 'PTS20260601', amount: 61800.00, paidAmount: 30000.00, status: '部分结清', dueDate: '2026-07-15', createdAt: '2026-07-08 16:05:00' },
  { ledgerNo: 'LED-202607-STV01', fromEntityCode: 'ENT001', fromEntityName: '泓盈智慧零售（深圳）集团有限公司', toEntityCode: 'ENT003', toEntityName: '泓盈购物中心（东莞）有限公司', sourceType: '储值业务', sourceBillNo: 'STV-202607', amount: 280000.00, paidAmount: 0, status: '待收付', dueDate: '2026-08-05', createdAt: '2026-07-26 02:00:00' },
  { ledgerNo: 'LED-202607-PTS0701P', fromEntityCode: 'ENT002', fromEntityName: '泓盈百货（广州）有限公司', toEntityCode: 'ENT001', toEntityName: '泓盈智慧零售（深圳）集团有限公司', sourceType: '积分清算业务', sourceBillNo: 'PTS20260701P', amount: 280000.00, paidAmount: 0, status: '待收付', dueDate: '2026-08-10', createdAt: '2026-07-25 02:00:00' },
]);
// 3.4 储值业务结算台账
defineModule('settlement/stored-value', ['svNo', 'entityCode', 'entityName', 'memberName', 'memberPhone', 'svType', 'svAmount', 'principal', 'giftAmount', 'relatedStore', 'svTime', 'cashSettleEnabled', 'filteredReason', 'orderNo', 'createdAt'], [
  { svNo: 'SV20260723001', entityCode: 'ENT001', entityName: '泓盈智慧零售（深圳）集团有限公司', memberName: '林小红', memberPhone: '13900139001', svType: '储值消费', svAmount: 880.00, principal: 720.00, giftAmount: 160.00, relatedStore: '深圳旗舰店', svTime: '2026-07-23 15:00:00', cashSettleEnabled: true, filteredReason: '-', orderNo: 'SV202607230001', createdAt: '2026-07-23 15:00:00' },
  { svNo: 'SV20260722001', entityCode: 'ENT003', entityName: '泓盈购物中心（东莞）有限公司', memberName: '黄丽萍', memberPhone: '13900139003', svType: '储值消费', svAmount: 1280.00, principal: 1000.00, giftAmount: 280.00, relatedStore: '东莞购物中心', svTime: '2026-07-22 19:20:00', cashSettleEnabled: false, filteredReason: 'ENT003现金结算准入开关关闭，不参与集团现金结算', orderNo: 'SV202607220001', createdAt: '2026-07-22 19:20:00' },
  { svNo: 'SV20260720001', entityCode: 'ENT002', entityName: '泓盈百货（广州）有限公司', memberName: '陈志强', memberPhone: '13900139002', svType: '储值退款', svAmount: -500.00, principal: -400.00, giftAmount: -100.00, relatedStore: '广州百货', svTime: '2026-07-20 10:10:00', cashSettleEnabled: true, filteredReason: '-', orderNo: 'SV202607200001', createdAt: '2026-07-20 10:10:00' },
  { svNo: 'SV20260718001', entityCode: 'ENT004', entityName: '泓盈餐饮（佛山）有限公司', memberName: '赵敏', memberPhone: '13900139005', svType: '储值消费', svAmount: 320.00, principal: 300.00, giftAmount: 20.00, relatedStore: '佛山餐饮', svTime: '2026-07-18 12:40:00', cashSettleEnabled: false, filteredReason: 'ENT004现金结算准入开关关闭，不参与集团现金结算', orderNo: 'SV202607180001', createdAt: '2026-07-18 12:40:00' },
]);
// 3.5 线上聚合支付结算管理
defineModule('settlement/online-settle', ['paySettleNo', 'payChannel', 'relatedLedgerNo', 'relatedBillNo', 'fromAccount', 'toAccount', 'amount', 'status', 'channelOrderNo', 'channelVoucher', 'channelReturnTime', 'operator', 'createdAt'], [
  { paySettleNo: 'ONLINE-PAY-20260725001', payChannel: '聚合支付-招商一网通', relatedLedgerNo: 'LED-202606-PTS0601-A', relatedBillNo: 'PTS20260601', fromAccount: '泓盈百货（广州）有限公司结算专户', toAccount: '泓盈智慧零售（深圳）集团有限公司结算专户', amount: 182400.00, status: '成功（已同步结清）', channelOrderNo: 'CMB2026072500012345', channelVoucher: '银行电子回单CMB20260725-001.pdf', channelReturnTime: '2026-07-25 09:35:02', operator: 'system', createdAt: '2026-07-25 09:32:00' },
  { paySettleNo: 'ONLINE-PAY-20260725002', payChannel: '聚合支付-招商一网通', relatedLedgerNo: 'LED-202606-PTS0601-B', relatedBillNo: 'PTS20260601', fromAccount: '泓盈购物中心（东莞）有限公司结算专户', toAccount: '泓盈智慧零售（深圳）集团有限公司结算专户', amount: 30000.00, status: '成功（已同步结清）', channelOrderNo: 'CMB2026072500012346', channelVoucher: '银行电子回单CMB20260725-002.pdf', channelReturnTime: '2026-07-25 09:40:01', operator: 'system', createdAt: '2026-07-25 09:38:00' },
  { paySettleNo: 'ONLINE-PAY-20260726001', payChannel: '聚合支付-招商一网通', relatedLedgerNo: 'LED-202607-PTS0701P', relatedBillNo: 'PTS20260701P', fromAccount: '泓盈百货（广州）有限公司结算专户', toAccount: '泓盈智慧零售（深圳）集团有限公司结算专户', amount: 280000.00, status: '待触发清算', channelOrderNo: '', channelVoucher: '', channelReturnTime: '', operator: 'gz_finance', createdAt: '2026-07-26 09:00:00' },
]);
// 3.6 线下打款登记管理
defineModule('settlement/offline-remit', ['remitNo', 'relatedLedgerNo', 'relatedBillNo', 'remitAmount', 'remitDate', 'bankFlowNo', 'fromBank', 'fromAccount', 'toBank', 'toAccount', 'voucherFile', 'operator', 'updatedAt'], [
  { remitNo: 'OFFLINE-20260720001', relatedLedgerNo: 'LED-202606-PTS0601-B', relatedBillNo: 'PTS20260601', remitAmount: 30000.00, remitDate: '2026-07-20', bankFlowNo: 'DGCMB2026072000088', fromBank: '招商银行东莞分行', fromAccount: '7559 3000 0003 4567', toBank: '招商银行深圳分行', toAccount: '7559 1000 0001 2345', voucherFile: '招商银行对公回单_20260720_ENT003.pdf', operator: 'dg_finance', updatedAt: '2026-07-20 17:30:00' },
  { remitNo: 'OFFLINE-20260718001', relatedLedgerNo: '-', relatedBillNo: '-', remitAmount: 80000.00, remitDate: '2026-07-18', bankFlowNo: 'FSCMB2026071800122', fromBank: '招商银行佛山分行', fromAccount: '7559 4000 0004 5678', toBank: '招商银行深圳分行', toAccount: '7559 1000 0001 2345', voucherFile: '招商银行对公回单_20260718_ENT004.pdf', operator: 'fs_finance', updatedAt: '2026-07-18 11:20:00' },
]);
// 3.7 结算凭证管理
defineModule('settlement/vouchers', ['voucherNo', 'voucherType', 'relatedBillNo', 'relatedLedgerNo', 'amount', 'status', 'bizDetailAttach', 'onlineSettleAttach', 'offlineRemitAttach', 'createdAt'], [
  { voucherNo: 'VOU-PTS20260601', voucherType: '积分清算对账凭证', relatedBillNo: 'PTS20260601', relatedLedgerNo: 'LED-202606-PTS0601-A/LED-202606-PTS0601-B', amount: 500200.00, status: '可下载', bizDetailAttach: '积分溯源明细_1520条.xlsx', onlineSettleAttach: 'ONLINE-PAY-20260725001/002-电子回单.zip', offlineRemitAttach: 'OFFLINE-20260720001-银行回单.pdf', createdAt: '2026-07-25 10:00:00' },
  { voucherNo: 'VOU-STV202607-ENT002', voucherType: '储值业务对账凭证', relatedBillNo: 'STV-202607-ENT002', relatedLedgerNo: '-', amount: 860000.00, status: '可下载', bizDetailAttach: '储值业务明细_广州百货_7月.xlsx', onlineSettleAttach: '-', offlineRemitAttach: '月度线下汇总回单.pdf', createdAt: '2026-07-26 02:05:00' },
  { voucherNo: 'VOU-PTS20260715M', voucherType: '积分清算对账凭证', relatedBillNo: 'PTS20260715M', relatedLedgerNo: '-', amount: 128500.00, status: '待生成', bizDetailAttach: '-', onlineSettleAttach: '-', offlineRemitAttach: '-', createdAt: '2026-07-18 10:20:00' },
]);
// 3.8 开票信息管理
defineModule('settlement/invoices', ['invoiceApplyNo', 'entityCode', 'entityName', 'relatedBillNo', 'relatedLedgerNo', 'invoiceTitle', 'invoiceTaxNo', 'invoiceBank', 'invoiceBankAccount', 'invoiceAddress', 'invoicePhone', 'invoiceNo', 'invoiceAmount', 'invoiceDate', 'invoiceFile', 'status'], [
  { invoiceApplyNo: 'INV-20260701', entityCode: 'ENT002', entityName: '泓盈百货（广州）有限公司', relatedBillNo: 'PTS20260601', relatedLedgerNo: 'LED-202606-PTS0601-A', invoiceTitle: '泓盈百货（广州）有限公司', invoiceTaxNo: '91440100MA5F002', invoiceBank: '招商银行广州分行', invoiceBankAccount: '7559 2000 0002 3456', invoiceAddress: '广州市天河区珠江新城', invoicePhone: '020-88880002', invoiceNo: 'FP20260708001', invoiceAmount: 182400.00, invoiceDate: '2026-07-08', invoiceFile: '增值税专用发票_FP20260708001.pdf', status: '已开票' },
  { invoiceApplyNo: 'INV-20260702', entityCode: 'ENT003', entityName: '泓盈购物中心（东莞）有限公司', relatedBillNo: 'PTS20260601', relatedLedgerNo: 'LED-202606-PTS0601-B', invoiceTitle: '泓盈购物中心（东莞）有限公司', invoiceTaxNo: '91441900MA5F003', invoiceBank: '招商银行东莞分行', invoiceBankAccount: '7559 3000 0003 4567', invoiceAddress: '东莞市南城区CBD', invoicePhone: '0769-88880003', invoiceNo: '', invoiceAmount: 61800.00, invoiceDate: '', invoiceFile: '', status: '开票申请中' },
  { invoiceApplyNo: 'INV-20260703', entityCode: 'ENT001', entityName: '泓盈智慧零售（深圳）集团有限公司', relatedBillNo: 'STV-202607-ENT003', relatedLedgerNo: 'LED-202607-STV01', invoiceTitle: '泓盈购物中心（东莞）有限公司', invoiceTaxNo: '91441900MA5F003', invoiceBank: '招商银行东莞分行', invoiceBankAccount: '7559 3000 0003 4567', invoiceAddress: '东莞市南城区CBD', invoicePhone: '0769-88880003', invoiceNo: '', invoiceAmount: 280000.00, invoiceDate: '', invoiceFile: '', status: '待申请' },
]);
// 3.9 资金对账报表
defineModule('settlement/cash-report', ['reportNo', 'entityCode', 'entityName', 'period', 'totalAmount', 'onlineAggregateAmount', 'offlineRemitAmount', 'received', 'unreceived', 'reportScope', 'createdAt'], [
  { reportNo: 'RPT-C-202607', entityCode: 'ALL', entityName: '【集团汇总】', period: '2026年07月', totalAmount: 2680000.00, onlineAggregateAmount: 1580000.00, offlineRemitAmount: 1100000.00, received: 1980000.00, unreceived: 700000.00, reportScope: '全量主体', createdAt: '2026-07-26 02:10:00' },
  { reportNo: 'RPT-C-202607-ENT002', entityCode: 'ENT002', entityName: '泓盈百货（广州）有限公司', period: '2026年07月', totalAmount: 860000.00, onlineAggregateAmount: 860000.00, offlineRemitAmount: 0, received: 480000.00, unreceived: 380000.00, reportScope: 'ENT002与集团往来', createdAt: '2026-07-26 02:11:00' },
  { reportNo: 'RPT-C-202607-ENT003', entityCode: 'ENT003', entityName: '泓盈购物中心（东莞）有限公司', period: '2026年07月', totalAmount: 560000.00, onlineAggregateAmount: 0, offlineRemitAmount: 560000.00, received: 320000.00, unreceived: 240000.00, reportScope: 'ENT003与集团往来', createdAt: '2026-07-26 02:12:00' },
  { reportNo: 'RPT-C-202607-ENT004', entityCode: 'ENT004', entityName: '泓盈餐饮（佛山）有限公司', period: '2026年07月', totalAmount: 320000.00, onlineAggregateAmount: 0, offlineRemitAmount: 320000.00, received: 320000.00, unreceived: 0, reportScope: 'ENT004与集团往来', createdAt: '2026-07-26 02:13:00' },
]);
// 3.10 结算退款冲销管理
defineModule('settlement/refund-reverse', ['reverseNo', 'orderNo', 'bizType', 'entityCode', 'entityName', 'memberName', 'memberPhone', 'originalAmount', 'reverseAmount', 'returnPoints', 'reverseCost', 'status', 'triggerRefundFlow', 'refundSettleNo', 'operator', 'createdAt'], [
  { reverseNo: 'RVS20260722001', orderNo: 'M202607210003', bizType: '订单退款-积分抵扣', entityCode: 'ENT003', entityName: '泓盈购物中心（东莞）有限公司', memberName: '黄丽萍', memberPhone: '13900139003', originalAmount: 680.00, reverseAmount: 680.00, returnPoints: 200, reverseCost: 1.60, status: '冲销完成（积分已退回+资金已退回）', triggerRefundFlow: '是', refundSettleNo: 'ONLINE-REFUND-20260722001', operator: 'system', createdAt: '2026-07-22 14:30:00' },
  { reverseNo: 'RVS20260720001', orderNo: 'SV202607200001', bizType: '储值退款', entityCode: 'ENT002', entityName: '泓盈百货（广州）有限公司', memberName: '陈志强', memberPhone: '13900139002', originalAmount: 500.00, reverseAmount: 500.00, returnPoints: 0, reverseCost: 0, status: '冲销完成（资金已退回+原有成本分摊已冲抵）', triggerRefundFlow: '是', refundSettleNo: 'ONLINE-REFUND-20260720001', operator: 'system', createdAt: '2026-07-20 10:20:00' },
  { reverseNo: 'RVS20260718001', orderNo: 'M202607150009', bizType: '订单退款-全额退货', entityCode: 'ENT004', entityName: '泓盈餐饮（佛山）有限公司', memberName: '赵敏', memberPhone: '13900139005', originalAmount: 360.00, reverseAmount: 360.00, returnPoints: 150, reverseCost: 1.20, status: '冲销完成（线下手工退款已登记）', triggerRefundFlow: '否（线下手工）', refundSettleNo: '-', operator: 'fs_finance', createdAt: '2026-07-18 16:30:00' },
]);

// 模块5：公共后台支撑 - 全量操作日志查询
defineModule('settlement/all-audit-logs', ['moduleName', 'subModule', 'action', 'bizNo', 'operator', 'operatorRole', 'ip', 'opTime', 'detail'], [
  { moduleName: '经营主体档案管理', subModule: '主体信息维护', action: '新增子公司主体', bizNo: 'ENT005', operator: 'admin', operatorRole: '集团管理员', ip: '10.0.0.88', opTime: '2026-07-01 10:00:00', detail: '新增泓盈数码（深圳）有限公司，统一社会信用代码=91440300MA5F005' },
  { moduleName: '经营主体档案管理', subModule: '结算准入开关配置', action: '修改准入开关', bizNo: 'ENT003', operator: 'admin', operatorRole: '集团管理员', ip: '10.0.0.88', opTime: '2026-03-25 15:00:00', detail: 'canCrossEntityCash true → false' },
  { moduleName: '积分结算中心', subModule: '积分人工调账管理', action: '创建调账单', bizNo: 'PA202607001', operator: 'gz_finance', operatorRole: '子公司财务', ip: '10.0.1.12', opTime: '2026-07-24 09:30:00', detail: '补记林小红消费积分200' },
  { moduleName: '积分结算中心', subModule: '积分人工调账管理', action: '审批通过', bizNo: 'PA202607001', operator: 'admin', operatorRole: '集团管理员', ip: '10.0.0.88', opTime: '2026-07-24 10:20:00', detail: '调账审批通过，纳入后续清算' },
  { moduleName: '现金结算中心', subModule: '线上聚合支付结算管理', action: '发起线上自动结算', bizNo: 'ONLINE-PAY-20260725001', operator: 'system', operatorRole: '系统', ip: '127.0.0.1', opTime: '2026-07-25 09:32:00', detail: '关联清算单PTS20260601，金额=182400.00' },
  { moduleName: '现金结算中心', subModule: '线下打款登记管理', action: '登记线下打款', bizNo: 'OFFLINE-20260720001', operator: 'dg_finance', operatorRole: '子公司财务', ip: '10.0.2.20', opTime: '2026-07-20 17:30:00', detail: '银行流水号DGCMB2026072000088，已上传回单' },
  { moduleName: '现金结算中心', subModule: '开票信息管理', action: '登记发票', bizNo: 'INV-20260701', operator: 'admin', operatorRole: '集团管理员', ip: '10.0.0.88', opTime: '2026-07-08 18:00:00', detail: '发票号FP20260708001，金额182400.00，已上传电子发票' },
  { moduleName: '现金结算中心', subModule: '结算退款冲销管理', action: '触发资金退回', bizNo: 'RVS20260722001', operator: 'system', operatorRole: '系统', ip: '127.0.0.1', opTime: '2026-07-22 14:30:00', detail: '订单M202607210003全额退货，联动退回积分200+冲抵成本1.60元' },
]);

// ============ 天心阁古玩城 · 摊位租用业务 ============
// 链路：摊主档案 → 档期 → 摊位 → 租用订单 → 收款/退款记录
// 说明：以下 5 个模块仅定义数据，不注册通用 CRUD 路由；由下方专用接口提供商户端读写（免登录，便于演示）
const BOOTH_ZONES = ['A区古玩字画', 'B区文玩杂项', 'C区非遗手作'];
const BOOTH_OCCUPIED_STATUSES = ['待审核', '待缴费', '租用中', '退款中'];

function boothUnitSeed() {
  const list = [];
  // 初始已租摊位：与既有占用态订单对应（UA02/UB03 租用中、UC04 待缴费、UB06 待审核）
  const rentedIds = new Set(['UA02', 'UB03', 'UC04', 'UB06']);
  ['A', 'B', 'C'].forEach((prefix, zi) => {
    for (let i = 1; i <= 8; i++) {
      const no = String(i).padStart(2, '0');
      const id = `U${prefix}${no}`;
      list.push({
        id, code: `${prefix}${no}`, zone: BOOTH_ZONES[zi], area: 12,
        size: '3m×4m', position: `${BOOTH_ZONES[zi]}第${i}排`, enabled: true,
        rented: rentedIds.has(id),
      });
    }
  });
  return list;
}

defineModule('booth/tenants', ['tenantNo', 'tenantType', 'name', 'idCard', 'creditCode', 'category', 'contact', 'phone', 'bankName', 'bankAccount', 'materials', 'creditStatus', 'remark', 'createdAt'], [
  { id: 'T001', tenantNo: 'TZ2026001', tenantType: '公司', name: '沁芳斋文化传播有限公司', idCard: '', creditCode: '91430103MA4L1A2B3C', category: '古玩字画', contact: '王建国', phone: '13707310001', bankName: '中国银行长沙市天心支行', bankAccount: '6217 8500 0000 1001 001', materials: ['营业执照', '法人身份证'], creditStatus: '正常', remark: '', createdAt: '2026-03-12 09:20:00' },
  { id: 'T002', tenantNo: 'TZ2026002', tenantType: '个人', name: '文玩老李', idCard: '430103197505120011', creditCode: '', category: '文玩杂项', contact: '李茂林', phone: '13707310002', bankName: '长沙银行天心支行', bankAccount: '6230 6800 0000 2002 002', materials: ['身份证'], creditStatus: '正常', remark: '', createdAt: '2026-03-18 14:05:00' },
  { id: 'T003', tenantNo: 'TZ2026003', tenantType: '个体户', name: '湘绣坊', idCard: '', creditCode: '92430103MA4L3C4D5E', category: '非遗手作', contact: '周翠兰', phone: '13707310003', bankName: '农业银行长沙天心支行', bankAccount: '6228 4800 0000 3003 003', materials: ['营业执照', '非遗传承人证书'], creditStatus: '警告', remark: '2026-10 档期租金逾期 3 天缴纳', createdAt: '2026-04-02 10:40:00' },
  { id: 'T004', tenantNo: 'TZ2026004', tenantType: '公司', name: '藏雅轩艺术品有限公司', idCard: '', creditCode: '91430103MA4L4E6F7G', category: '古玩字画', contact: '赵启明', phone: '13707310004', bankName: '工商银行长沙天心支行', bankAccount: '6222 0200 0000 4004 004', materials: ['营业执照', '文物经营许可证'], creditStatus: '正常', remark: '', createdAt: '2026-04-16 16:10:00' },
  { id: 'T005', tenantNo: 'TZ2026005', tenantType: '个人', name: '石语斋', idCard: '430103198203080022', creditCode: '', category: '文玩杂项', contact: '孙德海', phone: '13707310005', bankName: '建设银行长沙天心支行', bankAccount: '6217 0000 0000 5005 005', materials: ['身份证'], creditStatus: '正常', remark: '', createdAt: '2026-05-08 11:30:00' },
  { id: 'T006', tenantNo: 'TZ2026006', tenantType: '个体户', name: '木雕阿斌', idCard: '', creditCode: '92430103MA4L6G8H9J', category: '非遗手作', contact: '陈文斌', phone: '13707310006', bankName: '长沙农商银行天心支行', bankAccount: '6230 9100 0000 6006 006', materials: ['营业执照'], creditStatus: '正常', remark: '', createdAt: '2026-06-11 09:05:00' },
  { id: 'T007', tenantNo: 'TZ2026007', tenantType: '公司', name: '雅集堂文化有限公司', idCard: '', creditCode: '91430103MA4L7K1L2M', category: '古玩字画', contact: '吴守义', phone: '13707310007', bankName: '中国银行长沙市天心支行', bankAccount: '6217 8500 0000 7007 007', materials: ['营业执照'], creditStatus: '黑名单', remark: '两次爽约未缴费，已列入黑名单', createdAt: '2026-06-25 15:45:00' },
  { id: 'T008', tenantNo: 'TZ2026008', tenantType: '个人', name: '老长沙旧物', idCard: '430103197911230033', creditCode: '', category: '文玩杂项', contact: '刘桂香', phone: '13707310008', bankName: '邮储银行长沙天心支行', bankAccount: '6217 9900 0000 8008 008', materials: ['身份证'], creditStatus: '正常', remark: '', createdAt: '2026-07-19 13:20:00' },
]);

defineModule('booth/sessions', ['code', 'name', 'startDate', 'endDate', 'applyDeadline', 'status', 'rentAmount', 'depositAmount', 'remark'], [
  { id: 'S001', code: 'DJ20261001', name: '十月古玩交流会', startDate: '2026-10-01', endDate: '2026-10-07', applyDeadline: '2026-09-25', status: '已结束', rentAmount: 600, depositAmount: 400, remark: '国庆档期，已结束' },
  { id: 'S002', code: 'DJ20261101', name: '十一月文玩集市', startDate: '2026-11-01', endDate: '2026-11-15', applyDeadline: '2026-10-28', status: '已截止', rentAmount: 800, depositAmount: 500, remark: '正在进行中' },
  { id: 'S003', code: 'DJ20261201', name: '十二月迎新年大集', startDate: '2026-12-01', endDate: '2026-12-10', applyDeadline: '2026-11-28', status: '报名中', rentAmount: 800, depositAmount: 500, remark: '当前报名档期' },
  { id: 'S004', code: 'DJ20270101', name: '元旦非遗手作专场', startDate: '2027-01-01', endDate: '2027-01-03', applyDeadline: '2026-12-28', status: '未开放', rentAmount: 900, depositAmount: 600, remark: '待开放报名' },
]);

defineModule('booth/units', ['code', 'zone', 'area', 'size', 'position', 'enabled', 'rented'], boothUnitSeed());

defineModule('booth/orders', ['orderNo', 'sessionId', 'sessionName', 'boothId', 'boothCode', 'tenantId', 'tenantName', 'category', 'contact', 'phone', 'startDate', 'endDate', 'rentAmount', 'depositAmount', 'discountAmount', 'receivable', 'paidAmount', 'payMethod', 'status', 'auditOpinion', 'auditTime', 'payTime', 'refundAmount', 'createdAt', 'remark'], [
  { id: 'O001', orderNo: 'BT20260920001', sessionId: 'S001', sessionName: '十月古玩交流会', boothId: 'UA01', boothCode: 'A01', tenantId: 'T001', tenantName: '沁芳斋文化传播有限公司', category: '古玩字画', contact: '王建国', phone: '13707310001', startDate: '2026-10-01', endDate: '2026-10-07', rentAmount: 600, depositAmount: 400, discountAmount: 0, receivable: 1000, paidAmount: 1000, payMethod: '线下转账', status: '已到期', auditOpinion: '资质齐全，同意出租', auditTime: '2026-09-21 10:12:00', payTime: '2026-09-22 09:30:00', refundAmount: 0, createdAt: '2026-09-20 09:10:00', remark: '' },
  { id: 'O002', orderNo: 'BT20260920002', sessionId: 'S001', sessionName: '十月古玩交流会', boothId: 'UC07', boothCode: 'C07', tenantId: 'T006', tenantName: '木雕阿斌', category: '非遗手作', contact: '陈文斌', phone: '13707310006', startDate: '2026-10-01', endDate: '2026-10-07', rentAmount: 600, depositAmount: 400, discountAmount: 0, receivable: 1000, paidAmount: 1000, payMethod: '线上支付', status: '已退款', auditOpinion: '同意出租', auditTime: '2026-09-21 10:20:00', payTime: '2026-09-21 11:05:00', refundAmount: 320, createdAt: '2026-09-20 09:40:00', remark: '档期第 3 天申请退租，扣违约金 80 元' },
  { id: 'O003', orderNo: 'BT20261026001', sessionId: 'S002', sessionName: '十一月文玩集市', boothId: 'UB03', boothCode: 'B03', tenantId: 'T002', tenantName: '文玩老李', category: '文玩杂项', contact: '李茂林', phone: '13707310002', startDate: '2026-11-01', endDate: '2026-11-15', rentAmount: 800, depositAmount: 500, discountAmount: 0, receivable: 1300, paidAmount: 1300, payMethod: '线上支付', status: '租用中', auditOpinion: '同意出租', auditTime: '2026-10-26 14:02:00', payTime: '2026-10-26 15:20:00', refundAmount: 0, createdAt: '2026-10-26 11:30:00', remark: '' },
  { id: 'O004', orderNo: 'BT20261026002', sessionId: 'S002', sessionName: '十一月文玩集市', boothId: 'UA02', boothCode: 'A02', tenantId: 'T004', tenantName: '藏雅轩艺术品有限公司', category: '古玩字画', contact: '赵启明', phone: '13707310004', startDate: '2026-11-01', endDate: '2026-11-15', rentAmount: 800, depositAmount: 500, discountAmount: 100, receivable: 1200, paidAmount: 1200, payMethod: '线下转账', status: '租用中', auditOpinion: '同意出租，给予 100 元老摊主优惠', auditTime: '2026-10-26 14:10:00', payTime: '2026-10-27 09:00:00', refundAmount: 0, createdAt: '2026-10-26 12:05:00', remark: '老摊主优惠 100 元' },
  { id: 'O005', orderNo: 'BT20261108001', sessionId: 'S003', sessionName: '十二月迎新年大集', boothId: 'UC04', boothCode: 'C04', tenantId: 'T008', tenantName: '老长沙旧物', category: '文玩杂项', contact: '刘桂香', phone: '13707310008', startDate: '2026-12-01', endDate: '2026-12-10', rentAmount: 800, depositAmount: 500, discountAmount: 0, receivable: 1300, paidAmount: 0, payMethod: '', status: '待缴费', auditOpinion: '审核通过，请按期缴费', auditTime: '2026-11-09 10:00:00', payTime: '', refundAmount: 0, createdAt: '2026-11-08 16:20:00', remark: '' },
  { id: 'O006', orderNo: 'BT20261110001', sessionId: 'S003', sessionName: '十二月迎新年大集', boothId: 'UB06', boothCode: 'B06', tenantId: 'T003', tenantName: '湘绣坊', category: '非遗手作', contact: '周翠兰', phone: '13707310003', startDate: '2026-12-01', endDate: '2026-12-10', rentAmount: 800, depositAmount: 500, discountAmount: 0, receivable: 1300, paidAmount: 0, payMethod: '', status: '待审核', auditOpinion: '', auditTime: '', payTime: '', refundAmount: 0, createdAt: '2026-11-10 15:40:00', remark: '商户端提交' },
  { id: 'O007', orderNo: 'BT20261109001', sessionId: 'S003', sessionName: '十二月迎新年大集', boothId: 'UA05', boothCode: 'A05', tenantId: 'T005', tenantName: '石语斋', category: '文玩杂项', contact: '孙德海', phone: '13707310005', startDate: '2026-12-01', endDate: '2026-12-10', rentAmount: 800, depositAmount: 500, discountAmount: 0, receivable: 1300, paidAmount: 0, payMethod: '', status: '已驳回', auditOpinion: '经营品类与 A 区古玩字画定位不符，请改选 B 区摊位', auditTime: '2026-11-09 17:30:00', payTime: '', refundAmount: 0, createdAt: '2026-11-09 15:10:00', remark: '' },
]);

// 摊位 rented 字段规范化：旧持久化数据无该字段时按占用态订单回填，保证锁定口径一致
const boothUnitsMod = getModule('booth/units');
const boothOrdersMod = getModule('booth/orders');
const boothActiveUnitIds = new Set((boothOrdersMod ? boothOrdersMod.data : [])
  .filter(o => BOOTH_OCCUPIED_STATUSES.includes(o.status)).map(o => o.boothId));
boothUnitsMod.data.forEach(u => { if (u.rented === undefined) u.rented = boothActiveUnitIds.has(u.id); });

defineModule('booth/receipts', ['receiptNo', 'orderNo', 'tenantName', 'type', 'amount', 'method', 'status', 'time', 'operator'], [
  { id: 'R001', receiptNo: 'SK20260922001', orderNo: 'BT20260920001', tenantName: '沁芳斋文化传播有限公司', type: '租金', amount: 600, method: '线下转账', status: '已到账', time: '2026-09-22 09:30:00', operator: '财务-周敏' },
  { id: 'R002', receiptNo: 'SK20260922002', orderNo: 'BT20260920001', tenantName: '沁芳斋文化传播有限公司', type: '押金', amount: 400, method: '线下转账', status: '已到账', time: '2026-09-22 09:30:00', operator: '财务-周敏' },
  { id: 'R003', receiptNo: 'SK20260921001', orderNo: 'BT20260920002', tenantName: '木雕阿斌', type: '租金', amount: 600, method: '线上支付', status: '已到账', time: '2026-09-21 11:05:00', operator: '系统' },
  { id: 'R004', receiptNo: 'SK20260921002', orderNo: 'BT20260920002', tenantName: '木雕阿斌', type: '押金', amount: 400, method: '线上支付', status: '已到账', time: '2026-09-21 11:05:00', operator: '系统' },
  { id: 'R005', receiptNo: 'TK20261003001', orderNo: 'BT20260920002', tenantName: '木雕阿斌', type: '退款', amount: 320, method: '线上支付', status: '已退款', time: '2026-10-03 10:15:00', operator: '财务-周敏' },
  { id: 'R006', receiptNo: 'SK20261026001', orderNo: 'BT20261026001', tenantName: '文玩老李', type: '租金', amount: 800, method: '线上支付', status: '已到账', time: '2026-10-26 15:20:00', operator: '系统' },
  { id: 'R007', receiptNo: 'SK20261026002', orderNo: 'BT20261026001', tenantName: '文玩老李', type: '押金', amount: 500, method: '线上支付', status: '已到账', time: '2026-10-26 15:20:00', operator: '系统' },
  { id: 'R008', receiptNo: 'SK20261027001', orderNo: 'BT20261026002', tenantName: '藏雅轩艺术品有限公司', type: '租金', amount: 700, method: '线下转账', status: '已到账', time: '2026-10-27 09:00:00', operator: '财务-周敏' },
  { id: 'R009', receiptNo: 'SK20261027002', orderNo: 'BT20261026002', tenantName: '藏雅轩艺术品有限公司', type: '押金', amount: 500, method: '线下转账', status: '已到账', time: '2026-10-27 09:00:00', operator: '财务-周敏' },
]);

// ============ Register CRUD routers ============
const moduleRoutes = [
  'member/level', 'member/list', 'member/tags', 'member/benefits', 'member/vip-levels', 'member/profiles', 'member/tag-relations',
  'points/rules', 'points/goods', 'points/logs', 'points/mall-orders',
  'coupon/templates', 'coupon/batches',
  'parking/records', 'parking/benefit', 'parking/lots', 'parking/rules',
  'marketing/campaigns', 'marketing/coupons', 'marketing/groupbuy', 'marketing/seckill',
  'marketing/referral', 'marketing/new-member', 'marketing/help-coupon', 'marketing/word-coupon',
  'marketing/games', 'marketing/surveys', 'marketing/votes', 'marketing/countdown',
  'marketing/pre-sale', 'marketing/bargain', 'marketing/lucky-draw', 'marketing/blind-box',
  'marketing/count-cards', 'marketing/checkin-coupon', 'marketing/douyin-coupon',
  'activity/signups', 'activity/checkin',
  'service/orders',
  'message/templates', 'message/campaigns',
  'wallet/accounts', 'wallet/transactions',
  'merchant/list', 'merchant/verification', 'merchant/coupon-issue',
  'shop/goods', 'shop/orders', 'shop/categories', 'shop/home-config', 'shop/bottom-menu', 'shop/brands', 'shop/returns',
  'analytics/dashboards', 'analytics/reports', 'analytics/overview',
  'config/shops', 'config/terminals',
  'system/users', 'system/roles', 'system/logs', 'system/menus',
  'verification/records', 'verification/staff', 'verification/terminals',
  'public-domain/ads',
  'rental/items', 'rental/records',
  'decoration/pages', 'decoration/versions', 'decoration/templates', 'decoration/services',
  'decoration/icons', 'decoration/audience', 'decoration/personalization',
  'decoration/events', 'decoration/floors',
  'channel/configs', 'channel/templates', 'channel/redemptions',
  'channel/reconciliation/daily', 'channel/settlement/monthly',
  'channel/order-sync',
  'merchant/contracts', 'merchant/authorizations',
  'coupon/code-pool',
  'member/oneid', 'member/join-scenes',
  'route/short-url',
  'analytics/bi',
  'ai/receipt-audit', 'ai/receipt-rules',
  'ad/config', 'ad/precise',
  'cs/knowledge', 'cs/auto-reply', 'cs/ai-training', 'cs/staff',
  'search/hotwords', 'search/scope',
  'parking/coupons',
  'channel/douyin-member', 'channel/meituan-config', 'channel/meituan-verify', 'channel/meituan-orders',
  'system/projects', 'points/cross-project', 'analytics/cross-project',
  'merchant/locations', 'merchant/floor-maps', 'merchant/food-config',
  'points/consumption-ratio',
  'merchant/info', 'merchant/contracts-mgmt', 'merchant/notify-template', 'merchant/notify-logs',
  'content/decoration-preview', 'content/decoration-templates', 'content/decoration-history', 'content/decoration-qrcode',
  'points/mall-decoration',
  'verification/export', 'verification/points-audit',
  'security/network', 'security/data', 'security/app', 'security/api', 'security/applet', 'security/compliance', 'security/audit',
  // ===== C端小程序路由 =====
  'capp/home', 'capp/member-register', 'capp/member-profile', 'capp/search', 'capp/message', 'capp/points-query',
  'capp/shop-list', 'capp/shop-detail', 'capp/restaurant-guide', 'capp/shop-navigation',
  'capp/banner-ad', 'capp/popup-ad', 'capp/splash-ad', 'capp/personalized-ad',
  'capp/new-member-gift', 'capp/referral', 'capp/help-coupon', 'capp/checkin', 'capp/game', 'capp/survey', 'capp/vote', 'capp/activity-signup',
  'capp/coupon-display', 'capp/coupon-claim', 'capp/coupon-package', 'capp/group-buy', 'capp/count-card',
  'capp/points-mall-home', 'capp/points-goods', 'capp/points-order',
  'capp/mall-home', 'capp/goods-category', 'capp/goods-detail', 'capp/order-manage', 'capp/order-refund', 'capp/mall-marketing',
  'capp/photo-points', 'capp/ai-points', 'capp/pay-points',
  'capp/parking-pay', 'capp/parking-combo', 'capp/parking-stack', 'capp/parking-senseless', 'capp/parking-no-plate', 'capp/parking-exchange',
  'capp/online-service', 'capp/ai-service',
  'capp/rental', 'capp/rental-deposit',
  'capp/douyin-exchange',
  // ===== 商家小程序路由 =====
  'bapp/coupon-issue', 'bapp/coupon-batch', 'bapp/coupon-verify', 'bapp/parking-issue',
  'bapp/order-verify', 'bapp/group-verify', 'bapp/activity-verify', 'bapp/points-ledger',
  'bapp/verify-stats', 'bapp/sales-stats', 'bapp/shop-info', 'bapp/shop-notice',
  'merchant/permissions',
  // ===== 集团结算与积分清算体系 =====
  'settlement/entities', 'settlement/entity-switches', 'settlement/points-config', 'settlement/entity-users', 'settlement/entity-audit-logs',
  'settlement/points-batches', 'settlement/points-consume', 'settlement/points-expire', 'settlement/points-bills', 'settlement/points-report', 'settlement/points-adjust',
  'settlement/cash-accounts', 'settlement/cash-flows', 'settlement/cash-ledger', 'settlement/stored-value', 'settlement/online-settle',
  'settlement/offline-remit', 'settlement/vouchers', 'settlement/invoices', 'settlement/cash-report', 'settlement/refund-reverse',
  'settlement/all-audit-logs',
];


// 中秋主题装修种子数据（演示用）
// ============ 龙湖风格装修种子数据 ============

const MID_AUTUMN_MALL_DECOR = {
  name: '中秋主题首页',
  components: [
    { uid: 's1', type: 'statusBar', props: { location: '洋湖水街', placeholder: '品牌/卡券' } },
    { uid: 'b1', type: 'bannerImage', props: { title: '会员专属福利', subtitle: '优惠券集合', bgColor: 'linear-gradient(135deg, #fde68a 0%, var(--gold-light,#E0C896) 50%, var(--gold-dark,#8A6E3E) 100%)' } },
    { uid: 'q1', type: 'quickGrid', props: { count: 10, items: [
      { name: '停车缴费', icon: 'ParkingCircle', linkValue: '/parking' },
      { name: '快速积分', icon: 'Zap', linkValue: '/quick-points' },
      { name: '会员码', icon: 'QrCode', linkValue: '/member-code' },
      { name: '会员权益', icon: 'Crown', linkValue: '/member-benefits' },
      { name: '联系客服', icon: 'Headphones', linkValue: '/help' },
      { name: '积分商城', icon: 'Gift', linkValue: '/point-mall' },
      { name: '优惠券', icon: 'Ticket', linkValue: '/coupons' },
      { name: '活动报名', icon: 'Calendar', linkValue: '/activity-signup' },
      { name: '门店导航', icon: 'MapPin', linkValue: '/shop-navigation' },
      { name: '全部服务', icon: 'Store', linkValue: '/all-services' }
    ] } },
    { uid: 'bc1', type: 'broadcast', props: { text: '🧧 中秋活动全线上新！领券/抢月饼/赢停车券', bgColor: 'linear-gradient(90deg,#fff8e1,#ffecb3)' } },
    { uid: 't1', type: 'title', props: { text: '9月活动预告', style: 'bold' } },
    { uid: 'ce1', type: 'calendarEvent', props: { title: '9月活动预告', items: [
      { name: '脑力趣味运动会', date: '2026-09-06', desc: 'A1馆-L2筑梦阶梯' },
      { name: '奇妙de色彩派对', date: '2026-09-12', desc: 'A2馆-L1中庭' },
      { name: '童书市集', date: '2026-09-19', desc: 'A2馆-L1中庭' },
      { name: '月满中秋茶话会', date: '2026-09-19', desc: 'A1馆-L2有风空间' }
    ] } },
    { uid: 't2', type: 'title', props: { text: '新店开业', style: 'bold' } },
    { uid: 'bc1', type: 'brandCard', props: { items: [
      { name: '魏斯理', subtitle: '新店开业', bgColor: 'linear-gradient(135deg,#1f2937,#374151)' },
      { name: '金粒门', subtitle: '新店开业', bgColor: 'linear-gradient(135deg,#ea580c,#dc2626)' }
    ] } },
    { uid: 't3', type: 'title', props: { text: '中秋好货', style: 'normal' } },
    { uid: 'g1', type: 'goods', props: { layout: 'scroll', count: 6 } },
    { uid: 't4', type: 'title', props: { text: '中秋专属券', style: 'normal' } },
    { uid: 'c1', type: 'coupon', props: { layout: 'slide', couponCount: 3 } }
  ]
};

const MID_AUTUMN_POINT_MALL_DECOR = {
  name: '中秋积分商城',
  components: [
    { uid: 'm1', type: 'bannerImage', props: { title: '中秋积分兑换季', subtitle: '月饼礼盒 680积分', bgColor: 'linear-gradient(135deg,#fde68a,var(--gold-dark,#8A6E3E))' } },
    { uid: 'm2', type: 'quickGrid', props: { count: 5, items: [
      { name: '积分兑换', icon: 'Gift', linkValue: '/mall' },
      { name: '限时兑换', icon: 'Timer', linkValue: '/flash' },
      { name: '积分专区', icon: 'Crown', linkValue: '/vip' },
      { name: '我的券包', icon: 'Ticket', linkValue: '/coupons' },
      { name: '更多', icon: 'Store', linkValue: '/all' }
    ] } },
    { uid: 'm3', type: 'title', props: { text: '中秋限定兑换', style: 'bold' } },
    { uid: 'm4', type: 'goods', props: { layout: 'grid2', count: 6 } },
    { uid: 'm5', type: 'title', props: { text: '中秋专属券', style: 'normal' } },
    { uid: 'm6', type: 'coupon', props: { layout: 'slide', couponCount: 3 } }
  ]
};

const MID_AUTUMN_MEMBER_DECOR = {
  name: '我的（会员驱动）',
  components: [
    { uid: 'me-card', type: 'memberCard', props: {} },
    { uid: 'me-bc', type: 'broadcast', props: { text: '🎑 中秋活动全线上新，最高省¥100' } },
    { uid: 'me-stats', type: 'memberStats', props: {} },
    { uid: 'me-benefits', type: 'memberBenefits', props: {} },
    { uid: 'me-title-mine', type: 'title', props: { text: '我的', style: 'normal' } },
    { uid: 'me-grid', type: 'mineGrid', props: { items: [
      { name: '我的订单', icon: 'Package', linkValue: '/orders' },
      { name: '我的收藏', icon: 'Star', linkValue: '/favorites' },
      { name: '账号设置', icon: 'Settings', linkValue: '/settings' },
      { name: '我的活动', icon: 'Calendar', linkValue: '/my-activities' },
      { name: '消息通知', icon: 'FileText', linkValue: '/inbox' }
    ] } },
    { uid: 'me-earn', type: 'earnSection', props: {} },
    { uid: 'me-menu', type: 'memberMenu', props: { items: [
      { label: '编辑资料', icon: 'Edit3', route: '/profile-edit' },
      { label: '领券中心', icon: 'Ticket', route: '/coupon-center' },
      { label: '每日签到', icon: 'CalendarCheck', route: '/checkin' },
      { label: '卡券包', icon: 'Wallet', route: '/coupons' },
      { label: '联系客服', icon: 'Headphones', route: '' },
      { label: '退出登录', icon: 'LogOut', route: '__logout__' }
    ] } }
  ]
};

// ============ 小程序装修页面模块（PC后台装修器发布 → mock-server持久化 → 小程序读取）============
// pageType: 'mall' | 'pointMall' | 'member' ...
// 多商业体：每类页面按 biz（商业体名）分桶存储，每桶一条已发布版本（latest）
// 兼容旧结构：启动时把 {components} 单页结构迁移为 { default: 单页 }
const DECOR_STORE = { mall: null, pointMall: null, member: null };

// 启动时从持久化文件恢复（如果有）
if (savedSnapshot && savedSnapshot.decor_pages) {
  try { Object.assign(DECOR_STORE, savedSnapshot.decor_pages || {}); } catch {}
}

// 旧单页结构 → biz 分桶结构迁移（旧数据归入 default 桶）
(function migrateDecorBuckets() {
  ['mall', 'pointMall', 'member'].forEach((k) => {
    const v = DECOR_STORE[k];
    if (!v || typeof v !== 'object') { DECOR_STORE[k] = {}; return; }
    if (Array.isArray(v.components)) { DECOR_STORE[k] = { default: v }; return; }
    // 已是分桶结构，清洗无效桶
    Object.keys(v).forEach((b) => {
      if (!v[b] || !Array.isArray(v[b].components)) delete v[b];
    });
  });
})();

// 如果没有持久化数据，注入中秋主题种子数据（演示用）
// member 组件全量重写过 → 强制覆盖旧快照
function seedMidAutumnDecorIfEmpty() {
  const hasMall = !!(DECOR_STORE.mall && (DECOR_STORE.mall.default?.components || Object.keys(DECOR_STORE.mall).length));
  const hasPointMall = !!(DECOR_STORE.pointMall && (DECOR_STORE.pointMall.default?.components || Object.keys(DECOR_STORE.pointMall).length));
  if (hasMall && hasPointMall) {
    // member 强制覆盖（组件结构已全量重写）
    DECOR_STORE.member = { default: MID_AUTUMN_MEMBER_DECOR }
    saveDecorToFile()
    console.log('[mock-server] 🔄 已强制刷新 member 装修种子数据（组件全量重构）')
    return
  }
  if (!hasMall) DECOR_STORE.mall = { default: MID_AUTUMN_MALL_DECOR }
  if (!hasPointMall) DECOR_STORE.pointMall = { default: MID_AUTUMN_POINT_MALL_DECOR }
  DECOR_STORE.member = { default: MID_AUTUMN_MEMBER_DECOR }
  saveDecorToFile()
  console.log('[mock-server] 🌕 已注入中秋主题装修种子数据（mall + pointMall + member）')
}
seedMidAutumnDecorIfEmpty()

// 持久化保存
function saveDecorToFile() {
  try {
    const snap = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8') || '{}');
    snap.decor_pages = DECOR_STORE;
    fs.writeFileSync(DATA_FILE, JSON.stringify(snap, null, 2), 'utf8');
  } catch (e) { /* ignore */ }
}

// 获取已发布装修页面（小程序用，无需鉴权）
// ?biz=商业体名 → 返回该商业体桶；不带 biz → 返回 default 桶（兼容旧调用）
app.get('/v1/decoration/render', (req, res) => {
  const { pageType = 'mall', biz } = req.query;
  const bucket = DECOR_STORE[pageType];
  if (biz) {
    const data = (bucket && !Array.isArray(bucket.components)) ? (bucket[biz] || null) : null;
    if (!data) return res.json({ code: 200, message: '暂无装修', data: null });
    return res.json({ code: 200, message: 'success', data });
  }
  const data = bucket ? (bucket.default || null) : null;
  if (!data) return res.json({ code: 200, message: '暂无装修', data: null });
  res.json({ code: 200, message: 'success', data });
});

// 发布装修页面（PC后台装修器调用，需鉴权）
// pageData.biz = 商业体名 → 写入对应桶；不带 biz → default 桶
app.post('/v1/decoration/publish', auth, (req, res) => {
  const { pageType = 'mall', pageData } = req.body || {};
  if (!pageData) return res.status(400).json({ code: 400, message: '缺少 pageData' });
  const biz = pageData.biz || 'default';
  if (!DECOR_STORE[pageType] || typeof DECOR_STORE[pageType] !== 'object' || Array.isArray(DECOR_STORE[pageType].components)) {
    DECOR_STORE[pageType] = {};
  }
  DECOR_STORE[pageType][biz] = { ...pageData, updatedAt: new Date().toISOString() };
  saveDecorToFile();
  res.json({ code: 200, message: '发布成功', data: DECOR_STORE[pageType][biz] });
});

// ============ C端小程序 自定义业务API ============
function miniAuth(req, res, next) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return res.status(401).json({ code: 401, message: '未登录', data: null });
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch (e) {
    return res.status(401).json({ code: 401, message: 'token无效', data: null });
  }
}

// C端登录
app.post('/v1/capp/login', (req, res) => {
  const { phone, code } = req.body || {};
  if (!phone) return res.status(400).json({ code: 400, message: '请输入手机号', data: null });
  const token = jwt.sign({ sub: phone, type: 'capp' }, SECRET, { expiresIn: '30d' });
  res.json({
    code: 200, message: 'success',
    data: {
      token, tokenType: 'Bearer', expiresIn: 2592000,
      userInfo: {
        id: 1, phone, name: '张三', avatar: '',
        level: 'GOLD', levelName: '金卡会员',
        points: 6200, balance: 500, growthValue: 6200,
        cardNo: 'VIP20240001'
      }
    }
  });
});

// C端首页数据
app.get('/v1/capp/home', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: {
      notices: ['新会员注册即送100金币', '618活动火热进行中', '金币商城上新好物'],
      banners: [
        { id: 1, image: '', title: '618大促', link: '/pages/promotion' },
        { id: 2, image: '', title: '金币翻倍', link: '/pages/points' },
        { id: 3, image: '', title: '新品上市', link: '/pages/new' }
      ],
      services: [
        { id: 1, name: '停车缴费', icon: 'parking', link: '/parking' },
        { id: 2, name: '快速金币', icon: 'coins', link: '/points' },
        { id: 3, name: '每日签到', icon: 'qrcode', link: '/checkin' },
        { id: 4, name: '领券中心', icon: 'crown', link: '/coupon-center' },
        { id: 5, name: '消息中心', icon: 'headphones', link: '/messages' },
        { id: 6, name: '门店导航', icon: 'search', link: '/shop-navigation' },
        { id: 7, name: '会员权益', icon: 'crown', link: '/member' },
        { id: 8, name: '活动报名', icon: 'zap', link: '/activity-signup' },
        { id: 9, name: '金币兑换', icon: 'gift', link: '/mall' },
        { id: 10, name: '餐饮导览', icon: 'utensils', link: '/restaurant' }
      ],
      events: [
        { date: '07.05', title: '亲子运动会', location: 'A区1-3门外广场' },
        { date: '07.07', title: '安全教育讲座', location: 'A区L2南风空间' },
        { date: '07.15', title: '夏日音乐节', location: 'B区中庭广场' },
        { date: '07.20', title: '会员专属日', location: '全馆参与' }
      ],
      merchants: [
        { title: '新店开业', subtitle: '魏斯理汉堡', tag: '开业', image: '' },
        { title: '新店入驻', subtitle: '金粒门餐饮', tag: '入驻', image: '' }
      ],
      categories: [
        { name: '餐饮美食', count: 36 },
        { name: '服饰鞋包', count: 27 },
        { name: '儿童成长', count: 15 },
        { name: '生活服务', count: 20 },
        { name: '数码电器', count: 13 }
      ],
      flashSale: {
        title: '限时秒杀', subtitle: '好物限时抢', endTime: '2026-07-25 10:00',
        goods: [
          { name: '星巴克拿铁', price: 15, originalPrice: 35, image: '' },
          { name: '海底捞代金券', price: 50, originalPrice: 100, image: '' },
          { name: '电影票2张', price: 29, originalPrice: 80, image: '' }
        ]
      }
    }
  });
});

// C端会员信息
app.get('/v1/capp/member', miniAuth, (req, res) => {
  const memberMod = getModule('member/list');
  const m = memberMod?.data?.[0] || {};
  // 优先使用 mock-data 里增强过的成长字段（levelCode/growthValue/nextLevelThreshold 等），
  // 若无则 fallback 到旧的 level/points 映射逻辑
  const levelMap = { '普通会员': 'LEVEL_01', '银卡会员': 'LEVEL_02', '金卡会员': 'LEVEL_03', '钻石会员': 'LEVEL_04', '黑卡会员': 'LEVEL_05' };
  const levelCode = m.levelCode || levelMap[m.level] || 'LEVEL_01';
  const growthValue = m.growthValue ?? m.currentGrowth ?? m.points ?? 0;
  const totalGrowth = m.totalGrowth ?? growthValue;
  const levelThemeColor = m.levelThemeColor || '#C9A86A';
  const nextLevelName = m.nextLevelName;
  const nextLevelThreshold = m.nextLevelThreshold;
  const progress = m.progress ?? 0;
  const levelExpireTime = m.levelExpireTime || null;

  const levelMapOld = { '普通会员': 'BASIC', '银卡会员': 'SILVER', '金卡会员': 'GOLD', '钻石会员': 'DIAMOND' };
  const levelOld = levelMapOld[m.level] || 'BASIC';

  // 从 vip-levels 表找 levelCode 对应的 benefitIds，再从 benefits 表组装结构化 benefits
  const levelsMod = getModule('member/vip-levels');
  const benefitsMod = getModule('member/benefits');
  const currentLevel = (levelsMod?.data || []).find(l => l.levelCode === levelCode);
  const benefitIds = currentLevel?.benefitIds || [];
  const structuredBenefits = (benefitsMod?.data || [])
    .filter(b => benefitIds.includes(b.code))
    .map(b => ({ code: b.code, name: b.name, type: b.type, icon: b.icon, value: b.value, rule: b.rule }));

  // 演示用：金卡会员模拟30天后到期降级到银卡，便于前端 banner 验证
  const demoExpire = levelOld === 'GOLD'
    ? new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString().slice(0, 10)
    : levelExpireTime;

  res.json({
    code: 200, message: 'success',
    data: {
      id: m.id || 1,
      name: m.name || '未登录',
      phone: m.phone ? m.phone.slice(0, 3) + '****' + m.phone.slice(7) : '',
      avatar: '',
      gender: m.gender || '',
      birthday: m.birthday || '',
      age: m.age || 0,
      registerSource: m.registerSource || '',
      guide: m.guide || '',
      mailProvince: m.mailProvince || '',
      mailCity: m.mailCity || '',
      mailDistrict: m.mailDistrict || '',
      mailDetail: m.mailDetail || '',
      level: levelOld,
      levelName: m.level || '普通会员',
      levelCode: levelCode,
      levelThemeColor: levelThemeColor,
      points: m.points || 0,
      balance: 0,
      growthValue: growthValue,
      totalGrowth: totalGrowth,
      cardNo: m.cardNo || '',
      couponCount: 3,
      orderCount: 5,
      totalSpent: 2000,
      benefits: structuredBenefits,
      nextLevel: nextLevelName ? '' : (m.level === '金卡会员' ? 'DIAMOND' : m.level === '银卡会员' ? 'GOLD' : m.level === '普通会员' ? 'SILVER' : 'DIAMOND'),
      nextLevelName: nextLevelName || (m.level === '金卡会员' ? '钻石会员' : m.level === '银卡会员' ? '金卡会员' : m.level === '普通会员' ? '银卡会员' : '钻石会员'),
      nextLevelThreshold: nextLevelThreshold || (m.level === '金卡会员' ? 15000 : m.level === '银卡会员' ? 5000 : m.level === '普通会员' ? 500 : 15000),
      nextLevelPoints: nextLevelThreshold || (m.level === '金卡会员' ? 15000 : m.level === '银卡会员' ? 5000 : m.level === '普通会员' ? 500 : 15000),
      progress: progress,
      levelExpireTime: demoExpire,
    }
  });
});

// ===== C端公开：会员等级配置 =====
app.get('/v1/capp/vip-levels', (req, res) => {
  const mod = getModule('member/vip-levels');
  const list = (mod?.data || []).slice().sort((a, b) => (a.sort || a.levelNo || 0) - (b.sort || b.levelNo || 0));
  res.json(list);
});

// ===== C端公开：会员权益列表 =====
app.get('/v1/capp/benefits', (req, res) => {
  const mod = getModule('member/benefits');
  const list = mod?.data || [];
  res.json(list);
});

// C端金币明细
app.get('/v1/capp/points', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: {
      total: 6200,
      todayEarn: 5,
      logs: [
        { id: 1, type: '消费', points: 100, balance: 6200, remark: '消费100元', time: '2024-06-15 10:30' },
        { id: 2, type: '签到', points: 5, balance: 6300, remark: '每日签到', time: '2024-06-15 08:00' },
        { id: 3, type: '消费', points: 50, balance: 6295, remark: '消费50元', time: '2024-06-14 15:20' },
        { id: 4, type: '奖励', points: 200, balance: 6345, remark: '活动奖励', time: '2024-06-13 12:00' },
        { id: 5, type: '消费', points: 80, balance: 6145, remark: '餐饮消费80元', time: '2024-06-12 18:30' },
        { id: 6, type: '签到', points: 5, balance: 6065, remark: '每日签到', time: '2024-06-12 08:00' }
      ]
    }
  });
});

// C端卡券（读 admin 管理端 defineModule 数据）
app.get('/v1/capp/coupons', miniAuth, (req, res) => {
  const result = [];
  // 1. 活动优惠券 —— 来自 marketing/coupons（admin 后台管理）
  const mktM = getModule('marketing/coupons');
  if (mktM) {
    mktM.data.forEach((c) => {
      result.push({
        id: 'mkt_' + c.id,
        name: c.name,
        type: c.template?.includes('停车') ? 'parking' : 'fullcut',
        value: c.count || 0,
        minSpend: 0,
        status: c.claimed >= c.count ? 'used' : 'unused',
        expireDate: '2026-12-31',
        source: 'marketing',
      });
    });
  }
  // 2. 停车券 —— 来自 parking/coupons
  const parkM = getModule('parking/coupons');
  if (parkM) {
    parkM.data.forEach((c) => {
      if (c.status !== 'enabled') return;
      result.push({
        id: 'pk_' + c.id,
        name: c.name,
        type: 'parking',
        value: c.value,
        minSpend: 0,
        status: c.usedQuota >= c.totalQuota ? 'used' : 'unused',
        expireDate: c.validDays ? new Date(Date.now() + c.validDays * 86400000).toISOString().slice(0, 10) : '2026-12-31',
        source: 'parking',
      });
    });
  }
  // 兜底：如果两个模块都没数据（比如首次启动 mock-data.json 空了），返回空数组让前端用本地 mock
  res.json({ code: 200, message: 'success', data: result });
});

// C端金币商城（读 admin 积分商品 defineModule）
app.get('/v1/capp/mall', miniAuth, (req, res) => {
  let goods = [];
  const pgM = getModule('capp/points-goods');
  if (pgM && pgM.data.length > 0) {
    // 从 defineModule 读取（admin 积分商品管理改动 → miniapp 同步可见）
    goods = pgM.data.map((g) => ({
      id: g.id,
      name: g.name,
      points: g.points || g.exchangePoints || 0,
      originalPrice: g.originalPrice || g.points * 0.1 || 0,
      stock: g.stock || 0,
      image: g.image || '',
      category: g.category || g.giftType === 'coupon' ? '优惠券' : (g.giftType === 'parking' ? '停车券' : '生活用品'),
      giftType: g.giftType || 'physical',
    }));
  } else {
    // 首次启动兜底数据
    goods = [
      { id: 1, name: '星巴克咖啡券', points: 500, originalPrice: 35, stock: 100, image: '', category: '餐饮美食', giftType: 'coupon' },
      { id: 2, name: '电影票2张', points: 1500, originalPrice: 80, stock: 50, image: '', category: '电影演出', giftType: 'physical' },
      { id: 3, name: '100元无门槛券', points: 1000, originalPrice: 100, stock: 80, image: '', category: '生活服务', giftType: 'coupon' },
      { id: 4, name: '海底捞代金券', points: 800, originalPrice: 50, stock: 60, image: '', category: '餐饮美食', giftType: 'coupon' },
      { id: 5, name: '蓝牙耳机', points: 5000, originalPrice: 299, stock: 20, image: '', category: '数码电器', giftType: 'physical' },
      { id: 6, name: '停车券3小时', points: 300, originalPrice: 15, stock: 200, image: '', category: '生活服务', giftType: 'parking' },
    ];
  }
  res.json({
    code: 200, message: 'success',
    data: {
      banners: [],
      categories: ['全部', '餐饮美食', '生活服务', '数码电器', '电影演出', '优惠券', '停车券'],
      goods,
    }
  });
});

// C端停车（停车券列表读 admin parking/coupons defineModule）
app.get('/v1/capp/parking', miniAuth, (req, res) => {
  let availableCoupons = [];
  const pkM = getModule('parking/coupons');
  if (pkM && pkM.data.length > 0) {
    availableCoupons = pkM.data
      .filter((c) => c.status === 'enabled')
      .map((c) => ({
        id: c.id,
        name: c.name,
        type: c.type,
        value: c.value,
        parkingLot: c.parkingLot,
        exchangePoints: c.exchangePoints || 0,
        canExchange: c.issueType === 'exchange',
        quotaLeft: c.totalQuota - c.usedQuota,
      }));
  } else {
    availableCoupons = [
      { id: 1, name: '1小时停车券', type: 'time', value: 1, parkingLot: 'B1停车场', exchangePoints: 0, canExchange: false, quotaLeft: 644 },
      { id: 2, name: '2小时停车券', type: 'time', value: 2, parkingLot: 'B1停车场', exchangePoints: 200, canExchange: true, quotaLeft: 372 },
      { id: 3, name: '5元停车抵扣券', type: 'amount', value: 5, parkingLot: 'B2停车场', exchangePoints: 0, canExchange: false, quotaLeft: 1110 },
      { id: 4, name: 'VIP全免停车券', type: 'free', value: 0, parkingLot: 'B1停车场', exchangePoints: 0, canExchange: false, quotaLeft: 77 },
    ];
  }
  res.json({
    code: 200, message: 'success',
    data: {
      current: {
        plate: '京A12345', inTime: '2026-06-15 10:00', duration: '2小时30分',
        fee: 20, discount: 5, finalFee: 15
      },
      records: [
        { id: 1, plate: '京A12345', inTime: '2026-06-01 10:00', outTime: '2026-06-01 12:00', duration: '2小时', fee: 20, discount: 5 },
        { id: 2, plate: '京A12345', inTime: '2026-05-28 14:00', outTime: '2026-05-28 16:30', duration: '2小时30分', fee: 25, discount: 5 }
      ],
      availableCoupons,
      benefit: { freeHours: 2, pointsRate: 1, level: 'GOLD' }
    }
  });
});

// C端餐饮导览
app.get('/v1/capp/restaurant-guide', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: [
      { id: 1, name: '海底捞', cuisine: '火锅', floor: '4F', avgCost: 120, tag: '热门', image: '' },
      { id: 2, name: '星巴克', cuisine: '咖啡', floor: '1F', avgCost: 35, tag: '推荐', image: '' },
      { id: 3, name: '西贝莜面村', cuisine: '西北菜', floor: '3F', avgCost: 80, tag: '亲子', image: '' },
      { id: 4, name: '喜茶', cuisine: '茶饮', floor: 'B1', avgCost: 25, tag: '网红', image: '' },
      { id: 5, name: '麦当劳', cuisine: '快餐', floor: '1F', avgCost: 30, tag: '便捷', image: '' },
      { id: 6, name: '凑凑火锅', cuisine: '火锅', floor: '5F', avgCost: 150, tag: '新店', image: '' }
    ]
  });
});

// C端订单
app.get('/v1/capp/orders', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: [
      { id: 1, orderNo: 'O20240601001', goods: '纯棉T恤', amount: 99, status: '已完成', time: '2024-06-01 10:00' },
      { id: 2, orderNo: 'O20240520002', goods: '星巴克咖啡券', amount: 35, status: '已完成', time: '2024-05-20 14:30' },
      { id: 3, orderNo: 'O20240515003', goods: '电影票2张', amount: 80, status: '已退款', time: '2024-05-15 19:00' }
    ]
  });
});

// C端签到状态
app.get('/v1/capp/checkin', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: {
      checkedToday: false,
      continuousDays: 3,
      totalDays: 15,
      todayPoints: 5,
      rewards: [
        { day: 1, points: 5, claimed: true },
        { day: 2, points: 5, claimed: true },
        { day: 3, points: 10, claimed: true },
        { day: 4, points: 5, claimed: false },
        { day: 5, points: 5, claimed: false },
        { day: 6, points: 10, claimed: false },
        { day: 7, points: 20, claimed: false },
      ],
      monthCalendar: [
        { date: '2026-07-26', checked: true },
        { date: '2026-07-27', checked: true },
        { date: '2026-07-28', checked: false },
        { date: '2026-07-29', checked: true },
        { date: '2026-07-30', checked: true },
        { date: '2026-07-31', checked: true },
        { date: '2026-08-01', checked: false },
      ],
    }
  });
});

// C端执行签到
app.post('/v1/capp/checkin', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: {
      success: true,
      points: 5,
      continuousDays: 4,
      message: '签到成功，获得5金币',
    }
  });
});

// C端搜索
app.get('/v1/capp/search', miniAuth, (req, res) => {
  const keyword = (req.query.keyword || '').toString().trim();
  const allShops = [
    { id: 1, type: 'merchant', name: '海底捞', category: '餐饮美食', floor: '4F', tag: '热门' },
    { id: 2, type: 'merchant', name: '星巴克', category: '餐饮美食', floor: '1F', tag: '推荐' },
    { id: 3, type: 'merchant', name: '西贝莜面村', category: '餐饮美食', floor: '3F', tag: '亲子' },
    { id: 4, type: 'merchant', name: '优衣库', category: '服饰鞋包', floor: '2F', tag: '' },
    { id: 5, type: 'merchant', name: '华为体验店', category: '数码电器', floor: '1F', tag: '' },
  ];
  const allGoods = [
    { id: 1, type: 'goods', name: '星巴克咖啡券', points: 500, originalPrice: 35, category: '餐饮美食' },
    { id: 2, type: 'goods', name: '电影票2张', points: 1500, originalPrice: 80, category: '电影演出' },
    { id: 3, type: 'goods', name: '海底捞代金券', points: 800, originalPrice: 50, category: '餐饮美食' },
  ];
  const allActivities = [
    { id: 1, type: 'activity', name: '618大促', date: '2026-06-18', location: '全馆' },
    { id: 2, type: 'activity', name: '夏日音乐节', date: '2026-07-15', location: 'B区中庭' },
    { id: 3, type: 'activity', name: '会员专属日', date: '2026-07-20', location: '全馆' },
  ];
  let results = [...allShops, ...allGoods, ...allActivities];
  if (keyword) {
    results = results.filter(r => r.name.includes(keyword) || (r.category && r.category.includes(keyword)));
  }
  const hotKeywords = ['海底捞', '星巴克', '停车', '电影票', '代金券'];
  const historyKeywords = ['咖啡', '火锅', '优衣库'];
  res.json({
    code: 200, message: 'success',
    data: { results, hotKeywords, historyKeywords }
  });
});

// C端消息中心
app.get('/v1/capp/messages', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: {
      unreadCount: 3,
      categories: [
        { key: 'all', label: '全部', count: 8 },
        { key: 'activity', label: '活动', count: 3 },
        { key: 'coupon', label: '优惠券', count: 2 },
        { key: 'system', label: '系统', count: 3 },
      ],
      list: [
        { id: 1, type: 'activity', title: '618大促即将开始', content: '618年中大促，全场低至5折，更有金币翻倍惊喜！', time: '2026-06-15 10:00', read: false },
        { id: 2, type: 'coupon', title: '您有一张新优惠券', content: '系统已为您发放"满200减30"优惠券，请及时使用。', time: '2026-06-14 15:30', read: false },
        { id: 3, type: 'system', title: '会员等级升级', content: '恭喜您升级为金卡会员，享受更多专属权益！', time: '2026-06-13 09:00', read: false },
        { id: 4, type: 'activity', title: '夏日音乐节邀请', content: '7月15日B区中庭，夏日音乐节等您来！', time: '2026-06-12 14:00', read: true },
        { id: 5, type: 'coupon', title: '优惠券即将过期', content: '您持有的"新人立减10"优惠券将于8月31日过期。', time: '2026-06-11 10:00', read: true },
        { id: 6, type: 'system', title: '系统维护通知', content: '系统将于今晚23:00-次日01:00进行维护升级。', time: '2026-06-10 18:00', read: true },
        { id: 7, type: 'activity', title: '亲子运动会报名', content: '7月5日A区外广场亲子运动会，快来报名吧！', time: '2026-06-09 12:00', read: true },
        { id: 8, type: 'system', title: '隐私政策更新', content: '我们已更新隐私政策，请查看最新版本。', time: '2026-06-08 10:00', read: true },
      ]
    }
  });
});

// C端消息已读
app.put('/v1/capp/messages/:id/read', miniAuth, (req, res) => {
  res.json({ code: 200, message: 'success', data: { success: true } });
});

// C端全部消息已读
app.put('/v1/capp/messages/read-all', miniAuth, (req, res) => {
  res.json({ code: 200, message: 'success', data: { success: true } });
});

// C端领券中心
app.get('/v1/capp/coupon-center', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: [
      { id: 1, name: '满200减30', type: 'fullcut', value: 30, minSpend: 200, expireDate: '2026-12-31', remaining: 86, total: 500, claimed: false },
      { id: 2, name: '新人立减10', type: 'cash', value: 10, minSpend: 0, expireDate: '2026-08-31', remaining: 144, total: 1000, claimed: false },
      { id: 3, name: '停车券2小时', type: 'parking', value: 120, minSpend: 0, expireDate: '2026-09-30', remaining: 56, total: 200, claimed: false },
      { id: 4, name: '星巴克咖啡券', type: 'goods', value: 35, minSpend: 0, expireDate: '2026-10-15', remaining: 0, total: 100, claimed: false },
      { id: 5, name: '满500减100', type: 'fullcut', value: 100, minSpend: 500, expireDate: '2026-11-30', remaining: 32, total: 100, claimed: true },
      { id: 6, name: '电影票买一送一', type: 'goods', value: 40, minSpend: 0, expireDate: '2026-09-15', remaining: 78, total: 200, claimed: false },
    ]
  });
});

// C端领取优惠券
app.post('/v1/capp/coupon-claim/:id', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: { success: true, message: '领取成功' }
  });
});

// C端会员注册
app.post('/v1/capp/register', (req, res) => {
  const { phone, code, name, inviteCode } = req.body || {};
  if (!phone) return res.status(400).json({ code: 400, message: '请输入手机号', data: null });
  if (code !== '123456') return res.status(400).json({ code: 400, message: '验证码错误', data: null });
  const token = jwt.sign({ sub: phone, type: 'capp' }, SECRET, { expiresIn: '30d' });
  res.json({
    code: 200, message: 'success',
    data: {
      token, tokenType: 'Bearer', expiresIn: 2592000,
      userInfo: {
        id: Date.now(), phone, name: name || '新会员', avatar: '',
        level: 'NORMAL', levelName: '普通会员',
        points: 100, balance: 0, growthValue: 100,
        cardNo: 'VIP' + Date.now()
      }
    }
  });
});

// C端发送验证码（mock固定123456）
app.post('/v1/capp/sms-code', (req, res) => {
  res.json({ code: 200, message: 'success', data: { success: true } });
});

// C端修改资料
app.put('/v1/capp/profile', miniAuth, (req, res) => {
  const body = req.body || {};
  const memberMod = getModule('member/list');
  if (memberMod && memberMod.data && memberMod.data.length > 0) {
    const target = memberMod.data[0];
    const editable = ['wechatName','gender','birthday','mailProvince','mailCity','mailDistrict','mailDetail'];
    editable.forEach(k => { if (body[k] !== undefined) target[k] = body[k]; });
    // 同步 name（昵称）
    if (body.wechatName) target.name = body.wechatName;
    // 生日变了自动重算年龄
    if (body.birthday) {
      const b = new Date(body.birthday);
      const now = new Date();
      target.age = Math.floor((now - b) / (365.25 * 24 * 3600 * 1000));
    }
    saveAllModules();
  }
  res.json({ code: 200, message: 'success', data: { success: true, message: '资料修改成功' } });
});

// C端拼团列表
app.get('/v1/capp/group-buy', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: [
      { id: 1, name: '海底捞双人套餐', price: 99, originalPrice: 199, minCount: 3, joined: 2, status: 'ongoing', endTime: '2026-08-05 10:00', image: '' },
      { id: 2, name: '星巴克咖啡3杯', price: 59, originalPrice: 105, minCount: 5, joined: 5, status: 'success', endTime: '2026-08-03 18:00', image: '' },
      { id: 3, name: '电影票4张', price: 79, originalPrice: 160, minCount: 4, joined: 1, status: 'ongoing', endTime: '2026-08-06 22:00', image: '' },
    ]
  });
});

// C端拼团参与
app.post('/v1/capp/group-buy/:id/join', miniAuth, (req, res) => {
  res.json({ code: 200, message: 'success', data: { success: true, message: '参与成功' } });
});

// C端问卷调查列表
app.get('/v1/capp/survey', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: [
      { id: 1, title: '商场购物体验调查', reward: 50, questions: 8, answered: false, endTime: '2026-08-15', status: 'active' },
      { id: 2, title: '餐饮满意度问卷', reward: 30, questions: 5, answered: true, endTime: '2026-08-10', status: 'active' },
      { id: 3, title: '停车场使用调查', reward: 20, questions: 6, answered: false, endTime: '2026-07-31', status: 'expired' },
    ]
  });
});

// C端问卷详情
app.get('/v1/capp/survey/:id', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: {
      id: 1, title: '商场购物体验调查', reward: 50,
      questions: [
        { id: 1, type: 'single', title: '您的性别？', options: ['男', '女'] },
        { id: 2, type: 'single', title: '您来商场的频率？', options: ['每周1-2次', '每月1-2次', '每季度1-2次', '很少来'] },
        { id: 3, type: 'multi', title: '您主要来商场做什么？', options: ['购物', '餐饮', '娱乐', '会友', '其他'] },
        { id: 4, type: 'text', title: '您对商场有什么建议？' },
      ]
    }
  });
});

// C端问卷提交
app.post('/v1/capp/survey/:id/submit', miniAuth, (req, res) => {
  res.json({ code: 200, message: 'success', data: { success: true, points: 50, message: '提交成功，获得50金币' } });
});

// C端投票列表
app.get('/v1/capp/vote', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: [
      { id: 1, title: '你最期待的夏日活动？', voted: false, totalVotes: 1280, endTime: '2026-08-10',
        options: [
          { id: 1, text: '夏日音乐节', votes: 520 },
          { id: 2, text: '亲子运动会', votes: 380 },
          { id: 3, text: '美食节', votes: 280 },
          { id: 4, text: '露天电影', votes: 100 },
        ]
      },
      { id: 2, title: '商场新增什么品牌最期待？', voted: true, totalVotes: 856, endTime: '2026-08-05',
        options: [
          { id: 1, text: 'Apple体验店', votes: 420 },
          { id: 2, text: 'Nike旗舰店', votes: 256 },
          { id: 3, text: '海底捞', votes: 180 },
        ]
      },
    ]
  });
});

// C端投票
app.post('/v1/capp/vote/:id/vote', miniAuth, (req, res) => {
  res.json({ code: 200, message: 'success', data: { success: true, message: '投票成功' } });
});

// C端活动报名
app.get('/v1/capp/activity-signup', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: [
      { id: 1, title: '亲子运动会', date: '2026-08-05', time: '09:00-12:00', location: 'A区外广场', joined: 45, limit: 100, signed: false, reward: 20 },
      { id: 2, title: '安全教育讲座', date: '2026-08-07', time: '14:00-16:00', location: 'L2会议室', joined: 30, limit: 50, signed: true, reward: 10 },
      { id: 3, title: '夏日音乐节', date: '2026-08-15', time: '19:00-22:00', location: 'B区中庭', joined: 128, limit: 200, signed: false, reward: 30 },
    ]
  });
});

// C端活动报名提交
app.post('/v1/capp/activity-signup/:id/signup', miniAuth, (req, res) => {
  res.json({ code: 200, message: 'success', data: { success: true, message: '报名成功' } });
});

// C端新人礼包
app.get('/v1/capp/new-member-gift', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: {
      eligible: true,
      claimed: false,
      gifts: [
        { name: '100金币', type: 'points', value: 100 },
        { name: '满200减30券', type: 'coupon', value: 30 },
        { name: '停车券1小时', type: 'parking', value: 60 },
        { name: '新人立减10', type: 'coupon', value: 10 },
      ]
    }
  });
});

// C端领取新人礼包
app.post('/v1/capp/new-member-gift/claim', miniAuth, (req, res) => {
  res.json({ code: 200, message: 'success', data: { success: true, message: '领取成功' } });
});

// C端邀请有礼
app.get('/v1/capp/referral', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: {
      inviteCode: 'VIP20240001',
      inviteLink: '/pages/register?invite=VIP20240001',
      reward: 50,
      invited: 8,
      rewardEarned: 400,
      records: [
        { phone: '138****1234', time: '2026-07-28', reward: 50, status: '已到账' },
        { phone: '139****5678', time: '2026-07-20', reward: 50, status: '已到账' },
        { phone: '137****9012', time: '2026-07-15', reward: 50, status: '已到账' },
      ]
    }
  });
});

// C端助力券
app.get('/v1/capp/help-coupon', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: {
      active: [
        { id: 1, couponName: '满200减50', needHelp: 3, helped: 1, endTime: '2026-08-05', status: 'ongoing' },
      ],
      history: [
        { id: 2, couponName: '新人立减10', needHelp: 2, helped: 2, endTime: '2026-07-20', status: 'success' },
        { id: 3, couponName: '停车券2小时', needHelp: 5, helped: 3, endTime: '2026-07-10', status: 'expired' },
      ]
    }
  });
});

// C端助力
app.post('/v1/capp/help-coupon/:id/help', miniAuth, (req, res) => {
  res.json({ code: 200, message: 'success', data: { success: true, message: '助力成功' } });
});

// C端停车缴费
app.get('/v1/capp/parking-pay', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: {
      plate: '京A12345',
      inTime: '2026-08-01 10:00',
      duration: '3小时25分',
      fee: 25,
      discount: { points: 500, hours: 1, deduct: 5 },
      finalFee: 20,
      paymentMethods: [
        { id: 'wechat', name: '微信支付' },
        { id: 'alipay', name: '支付宝' },
        { id: 'balance', name: '余额支付' },
      ]
    }
  });
});

// C端停车缴费提交
app.post('/v1/capp/parking-pay', miniAuth, (req, res) => {
  res.json({ code: 200, message: 'success', data: { success: true, message: '缴费成功' } });
});

// C端停车兑换
app.get('/v1/capp/parking-exchange', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: {
      currentPoints: 6200,
      level: 'GOLD',
      freeHours: 2,
      exchangeRate: 500,
      records: [
        { id: 1, time: '2026-07-28', points: 500, hours: 1, plate: '京A12345' },
        { id: 2, time: '2026-07-15', points: 1000, hours: 2, plate: '京A12345' },
      ]
    }
  });
});

// C端停车兑换提交
app.post('/v1/capp/parking-exchange', miniAuth, (req, res) => {
  res.json({ code: 200, message: 'success', data: { success: true, message: '兑换成功' } });
});

// C端拍照金币
app.get('/v1/capp/photo-points', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: {
      todayLimit: 3,
      todayUploaded: 1,
      pointsPerPhoto: 10,
      activities: [
        { id: 1, title: '商场打卡', desc: '拍摄商场内任意场景', points: 10, uploaded: true },
        { id: 2, title: '美食分享', desc: '拍摄餐饮美食照片', points: 10, uploaded: false },
        { id: 3, title: '购物小票', desc: '上传购物小票照片', points: 20, uploaded: false },
      ]
    }
  });
});

// C端拍照金币提交
app.post('/v1/capp/photo-points', miniAuth, (req, res) => {
  res.json({ code: 200, message: 'success', data: { success: true, points: 10, message: '上传成功，获得10金币' } });
});

// C端商品详情
app.get('/v1/capp/goods-detail/:id', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: {
      id: req.params.id,
      name: '星巴克咖啡券',
      points: 500,
      originalPrice: 35,
      stock: 100,
      category: '餐饮美食',
      description: '星巴克任意中杯咖啡兑换券，有效期30天，全国门店通用。',
      details: [
        '有效期：兑换后30天内有效',
        '使用范围：星巴克全国门店',
        '使用规则：凭券码到店核销',
        '退换规则：虚拟商品不支持退换',
      ],
      images: [],
    }
  });
});

// C端在线客服
app.get('/v1/capp/online-service', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: {
      faqs: [
        { id: 1, q: '如何成为会员？', a: '注册即可成为会员，享受会员权益。' },
        { id: 2, q: '金币如何获取？', a: '消费、签到、活动均可获得金币。' },
        { id: 3, q: '优惠券怎么使用？', a: '在消费时出示优惠券码即可抵扣。' },
        { id: 4, q: '停车费怎么计算？', a: '前30分钟免费，之后每小时5元。' },
      ],
      serviceHours: '09:00-21:00',
      phone: '400-888-8888',
    }
  });
});

// C端在线客服消息
app.post('/v1/capp/online-service/message', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: { reply: '您好，已收到您的消息，客服将尽快回复。', time: new Date().toLocaleTimeString('zh-CN') }
  });
});

// C端AI客服
app.post('/v1/capp/ai-service/message', miniAuth, (req, res) => {
  const { message } = req.body || {};
  const replies = {
    '会员': '会员分为普通、银卡、金卡、钻石四个等级，消费可累计成长值升级。',
    '金币': '金币可通过消费、签到、活动等方式获取，可在金币商城兑换商品或停车券。',
    '停车': '会员可享受免费停车时长，金卡2小时，银卡1小时。可用金币兑换额外时长。',
    '优惠券': '优惠券可在领券中心领取，消费时出示券码核销。',
    '退款': '订单退款请联系客服处理，虚拟商品不支持退款。',
  };
  let reply = '您好，我是AI客服，有什么可以帮您？';
  for (const [key, value] of Object.entries(replies)) {
    if (message && message.includes(key)) { reply = value; break; }
  }
  res.json({ code: 200, message: 'success', data: { reply, time: new Date().toLocaleTimeString('zh-CN') } });
});

// C端租借服务
app.get('/v1/capp/rental', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: [
      { id: 1, name: '充电宝', deposit: 50, fee: 2, unit: '小时', available: 15, total: 20, icon: 'zap' },
      { id: 2, name: '雨伞', deposit: 30, fee: 0, unit: '天', available: 8, total: 10, icon: 'umbrella' },
      { id: 3, name: '婴儿车', deposit: 100, fee: 10, unit: '天', available: 3, total: 5, icon: 'baby' },
      { id: 4, name: '轮椅', deposit: 200, fee: 0, unit: '天', available: 2, total: 2, icon: 'accessibility' },
    ]
  });
});

// C端租借提交
app.post('/v1/capp/rental/:id/borrow', miniAuth, (req, res) => {
  res.json({ code: 200, message: 'success', data: { success: true, message: '租借成功' } });
});

// ============ 商户小程序 自定义业务API ============

// 商户登录
app.post('/v1/bapp/login', (req, res) => {
  const { username, password } = req.body || {};
  const merchants = {
    'haidilao': { id: 1, username: 'haidilao', password: '123456', name: '海底捞', category: '餐饮', shopId: 1 },
    'starbucks': { id: 2, username: 'starbucks', password: '123456', name: '星巴克', category: '餐饮', shopId: 2 }
  };
  const m = merchants[username];
  if (!m || m.password !== password) {
    return res.status(401).json({ code: 401, message: '账号或密码错误', data: null });
  }
  const token = jwt.sign({ sub: m.username, type: 'bapp', shopId: m.shopId }, SECRET, { expiresIn: '12h' });
  res.json({
    code: 200, message: 'success',
    data: {
      token, tokenType: 'Bearer', expiresIn: 43200,
      userInfo: { id: m.id, username: m.username, name: m.name, category: m.category, shopId: m.shopId }
    }
  });
});

// 商户工作台
app.get('/v1/bapp/dashboard', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: {
      shopName: '海底捞',
      today: {
        verifyCount: 28, revenue: 3680, newMembers: 5, issuedCoins: 368
      },
      week: {
        verifyCount: 186, revenue: 24500, newMembers: 32, issuedCoins: 2450
      },
      tasks: [
        { id: 1, title: '3张停车券待发放', desc: '请及时处理', level: 'normal' },
        { id: 2, title: '5笔核销待确认', desc: '请核实后确认', level: 'high' }
      ]
    }
  });
});

// 商户核销记录
app.get('/v1/bapp/records', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: [
      { id: 1, orderNo: 'V20240615001', memberName: '张三', couponName: '满200减30', amount: 30, time: '2024-06-15 12:30', status: 'success' },
      { id: 2, orderNo: 'V20240615002', memberName: '李四', couponName: '新人立减10', amount: 10, time: '2024-06-15 11:20', status: 'success' },
      { id: 3, orderNo: 'V20240614003', memberName: '王五', couponName: '停车券1小时', amount: 0, time: '2024-06-14 18:00', status: 'success' },
      { id: 4, orderNo: 'V20240614004', memberName: '赵六', couponName: '满500减100', amount: 100, time: '2024-06-14 16:45', status: 'success' },
      { id: 5, orderNo: 'V20240613005', memberName: '张三', couponName: '星巴克咖啡券', amount: 35, time: '2024-06-13 09:15', status: 'success' }
    ]
  });
});

// 商户核销卡券
app.post('/v1/bapp/coupon-verify', miniAuth, (req, res) => {
  const { code } = req.body || {};
  if (!code) return res.status(400).json({ code: 400, message: '请输入核销码', data: null });
  res.json({
    code: 200, message: '核销成功',
    data: { code, orderNo: 'V' + Date.now(), memberName: '张三', memberPhone: '138****8001', couponName: '满200减30', couponValue: 30, amount: 30, coins: 30, validUntil: '2024-12-31', time: new Date().toISOString().slice(0, 19).replace('T', ' ') }
  });
});

// 商户发放停车券（需后台授权 canIssueParking）
app.post('/v1/bapp/parking-issue', miniAuth, (req, res) => {
  // 后台权限校验：商家未授权发券则拒绝
  const permsModule = getModule('merchant/permissions');
  let canIssue = false;
  if (permsModule && req.user && req.user.shopId) {
    const mp = permsModule.data.find(x => x.shopId === req.user.shopId);
    if (mp) canIssue = !!mp.canIssueParking;
  }
  if (!canIssue) {
    return res.status(403).json({ code: 403, message: '未授权发券功能，请联系商场管理员开通', data: null });
  }
  const { plate, hours } = req.body || {};
  if (!plate) return res.status(400).json({ code: 400, message: '请输入车牌号', data: null });
  res.json({
    code: 200, message: '停车券发放成功',
    data: { orderNo: 'P' + Date.now(), plate, hours: hours || 1, validUntil: '2024-12-31', time: new Date().toISOString().slice(0, 19).replace('T', ' ') }
  });
});

// 商户个人信息
app.get('/v1/bapp/profile', miniAuth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: {
      shopName: '海底捞', category: '餐饮', floor: '4F',
      contact: '王经理', phone: '13900139001',
      memberCount: 580, monthRevenue: 98000, monthVerify: 420
    }
  });
});

// 商户权限配置（后台控制商家是否有发券等功能，默认不能发券只能核销）
app.get('/v1/bapp/permissions', miniAuth, (req, res) => {
  // 默认权限：商家不能发券，只能核销
  const defaultPerms = {
    canIssueCoupon: false,
    canIssueParking: false,
    canManageShop: true,
    canViewStats: true,
    canViewPoints: true,
    canOrderVerify: true,
    canGroupVerify: true,
    canActivityVerify: true,
  };
  // 从 merchant/permissions 模块读取当前登录商户的权限配置
  const permsModule = getModule('merchant/permissions');
  if (permsModule && req.user && req.user.shopId) {
    const shopId = req.user.shopId;
    const merchantPerm = permsModule.data.find(x => x.shopId === shopId);
    if (merchantPerm) {
      return res.json({
        code: 200, message: 'success',
        data: {
          canIssueCoupon: !!merchantPerm.canIssueCoupon,
          canIssueParking: !!merchantPerm.canIssueParking,
          canManageShop: !!merchantPerm.canManageShop,
          canViewStats: !!merchantPerm.canViewStats,
          canViewPoints: !!merchantPerm.canViewPoints,
          canOrderVerify: !!merchantPerm.canOrderVerify,
          canGroupVerify: !!merchantPerm.canGroupVerify,
          canActivityVerify: !!merchantPerm.canActivityVerify,
        }
      });
    }
  }
  res.json({ code: 200, message: 'success', data: defaultPerms });
});

for (const route of moduleRoutes) {
  app.use(`/v1/${route}`, crudRouter(route));
}

// ============ Decoration special APIs ============

app.post('/v1/decoration/pages/:id/publish', auth, (req, res) => {
  const m = getModule('decoration/pages');
  const idx = m.data.findIndex(x => x.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ code: 404, message: '页面不存在', data: null });
  const page = m.data[idx];
  const now = new Date().toISOString().slice(0, 19).replace('T', ' ');
  
  const versionModule = getModule('decoration/versions');
  const versions = versionModule.data.filter(v => v.pageId === page.id);
  const nextVersion = `v${versions.length + 1}`;
  versionModule.data.push({
    id: versionModule.nextId++,
    pageId: page.id,
    version: nextVersion,
    components: page.components,
    createdAt: now,
    operator: req.user.sub
  });
  
  m.data[idx] = { ...page, status: 'published', publishedAt: now };
  res.json({ code: 200, message: '发布成功', data: { ...m.data[idx], version: nextVersion } });
});

app.post('/v1/decoration/pages/:id/unpublish', auth, (req, res) => {
  const m = getModule('decoration/pages');
  const idx = m.data.findIndex(x => x.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ code: 404, message: '页面不存在', data: null });
  m.data[idx] = { ...m.data[idx], status: 'draft', publishedAt: null };
  res.json({ code: 200, message: '下架成功', data: m.data[idx] });
});

app.post('/v1/decoration/pages/:id/preview', auth, (req, res) => {
  const m = getModule('decoration/pages');
  const page = m.data.find(x => x.id === parseInt(req.params.id));
  if (!page) return res.status(404).json({ code: 404, message: '页面不存在', data: null });
  const token = `preview_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  page.previewToken = token;
  res.json({ code: 200, message: 'success', data: { token, previewUrl: `https://preview.hongying.com/${token}` } });
});

app.post('/v1/decoration/pages/:id/rollback', auth, (req, res) => {
  const { version } = req.body;
  const pageModule = getModule('decoration/pages');
  const versionModule = getModule('decoration/versions');
  const page = pageModule.data.find(x => x.id === parseInt(req.params.id));
  if (!page) return res.status(404).json({ code: 404, message: '页面不存在', data: null });
  const targetVersion = versionModule.data.find(v => v.pageId === page.id && v.version === version);
  if (!targetVersion) return res.status(404).json({ code: 404, message: '版本不存在', data: null });
  page.components = targetVersion.components;
  res.json({ code: 200, message: '回滚成功', data: page });
});

app.get('/v1/decoration/pages/:id/versions', auth, (req, res) => {
  const versionModule = getModule('decoration/versions');
  const versions = versionModule.data.filter(v => v.pageId === parseInt(req.params.id));
  res.json(versions);
});

app.get('/v1/decoration/aggregate/events', auth, (req, res) => {
  const m = getModule('decoration/events');
  const { type, limit = 10 } = req.query;
  let list = m.data.filter(e => e.status === 'enabled');
  if (type) list = list.filter(e => e.type === type);
  list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  res.json(list.slice(0, parseInt(limit)));
});

app.get('/v1/decoration/aggregate/merchants', auth, (req, res) => {
  const merchantModule = getModule('merchant/list');
  const brandModule = getModule('shop/brands');
  const merchants = merchantModule.data.filter(m => m.status === 'enabled');
  const brands = brandModule.data.filter(b => b.status === 'enabled');
  const combined = merchants.map(m => ({
    ...m,
    isBrand: false
  })).concat(brands.map(b => ({
    ...b,
    isBrand: true
  })));
  res.json(combined);
});

app.get('/v1/decoration/aggregate/categories', auth, (req, res) => {
  const shopCatModule = getModule('shop/categories');
  const categories = shopCatModule.data.filter(c => c.status === 'enabled');
  const customCategories = [
    { id: 999, name: '餐饮美食', sort: 1, count: 36, status: 'enabled' },
    { id: 998, name: '服饰鞋包', sort: 2, count: 27, status: 'enabled' },
    { id: 997, name: '儿童成长', sort: 3, count: 15, status: 'enabled' },
    { id: 996, name: '生活服务', sort: 4, count: 20, status: 'enabled' },
    { id: 995, name: '数码电器', sort: 5, count: 13, status: 'enabled' }
  ];
  res.json([...customCategories, ...categories]);
});

app.get('/v1/decoration/preview/:token', (req, res) => {
  const m = getModule('decoration/pages');
  const page = m.data.find(p => p.previewToken === req.params.token);
  if (!page) return res.status(404).json({ code: 404, message: '预览链接不存在或已过期', data: null });
  res.json({ code: 200, message: 'success', data: page });
});

app.get('/v1/decoration/render/:pageType', auth, (req, res) => {
  const { pageType } = req.params;
  const { audienceId } = req.query;
  const pageModule = getModule('decoration/pages');
  const personalizationModule = getModule('decoration/personalization');
  
  let page = pageModule.data.find(p => p.pageType === pageType && p.status === 'published');
  if (!page) page = pageModule.data.find(p => p.pageType === pageType);
  if (!page) return res.status(404).json({ code: 404, message: '页面不存在', data: null });
  
  let components = JSON.parse(page.components || '[]');
  
  if (audienceId) {
    const personalization = personalizationModule.data.find(
      p => p.pageId === page.id && p.audienceId === parseInt(audienceId) && p.status === 'enabled'
    );
    if (personalization) {
      const customComponents = JSON.parse(personalization.components || '[]');
      customComponents.forEach((custom) => {
        const idx = components.findIndex((c) => c.type === custom.type);
        if (idx !== -1) {
          components[idx] = custom;
        } else {
          components.push(custom);
        }
      });
    }
  }
  
  res.json({ code: 200, message: 'success', data: { page, components } });
});

// ============ Dashboard summary ============
app.get('/v1/dashboard/summary', auth, (req, res) => {
  res.json({
    code: 200, message: 'success',
    data: {
      memberCount: getModule('member/list').data.length,
      pointsIssued: getModule('points/logs').data.reduce((s, x) => s + x.points, 0),
      couponClaimed: getModule('coupon/templates').data.reduce((s, x) => s + x.claimed, 0),
      orderCount: getModule('shop/orders').data.length,
      todayRevenue: getModule('shop/orders').data.reduce((s, x) => s + x.amount, 0),
      activeCampaigns: getModule('marketing/campaigns').data.filter(x => x.status === 'enabled').length
    }
  });
});

// ============ Health check ============
app.get('/health', (req, res) => res.json({ status: 'ok', modules: Object.keys(modules).length }));

// ============ QR CODE 动态防转发 & 会员码专属 ============
// Token 池 + 领取记录 —— 进程内存存储，重启清空

const QR_TOKENS = new Map(); // token -> { token, activityId, storeId, couponIds, expireAt, refreshSeconds, maxPerPhone, used, usedBy, createdAt }
const QR_RECEIVES = [];      // [{ id, phone, token, activityId, couponId, couponName, sourceType, referrerPhone, receiveAt, status }]
const QR_MEMBER_CODES = new Map(); // phone -> memberCode

function genToken(activityId) {
  const ts = Date.now();
  const rand = Math.random().toString(36).slice(2, 10);
  return `SCAN_${activityId || 'NOACT'}_${ts}_${rand}`;
}

function genMemberCode(phone) {
  return 'MC_' + phone.replace(/\D/g, '').slice(-11);
}

function getNow() {
  return new Date().toISOString().slice(0, 19).replace('T', ' ');
}

// 定时清理过期 token（每 1 分钟）
setInterval(() => {
  const now = Date.now();
  for (const [tok, info] of QR_TOKENS) {
    if (info.expireAt < now) QR_TOKENS.delete(tok);
  }
}, 60 * 1000);

// POST /v1/qrcode/generate —— 生成新 token（admin 运营调用）
app.post('/v1/qrcode/generate', (req, res) => {
  const { activityId, activityName, couponIds = [], couponNames = [], storeId, storeName, refreshSeconds = 30, maxPerPhone = 1, sourceType = 'scan_coupon' } = req.body || {};
  const token = genToken(activityId);
  const expireAt = Date.now() + refreshSeconds * 1000;
  const info = {
    token,
    activityId: activityId || '',
    activityName: activityName || '',
    storeId: storeId || '',
    storeName: storeName || '',
    couponIds,
    couponNames,
    refreshSeconds,
    maxPerPhone,
    sourceType, // 'scan_coupon' | 'member_code'
    expireAt,
    used: false,
    usedBy: null,
    createdAt: getNow(),
  };
  QR_TOKENS.set(token, info);
  // 拼接会员端 URL（member-miniapp 默认 5181，或 COS /capp 路径）
  const memberUrl = `http://localhost:5175/#/scan-receive?token=${encodeURIComponent(token)}`;
  res.json({
    token,
    expireAt,
    refreshSeconds,
    memberUrl,
    couponPreview: couponNames.slice(0, 2).join('、') + (couponNames.length > 2 ? ` 等${couponNames.length}张` : ''),
  });
});

// POST /v1/qrcode/refresh —— 续期 token（不换码，只刷过期时间）
app.post('/v1/qrcode/refresh', (req, res) => {
  const { token } = req.body || {};
  const info = QR_TOKENS.get(token);
  if (!info) return res.status(404).json({ code: 404, message: 'token 不存在或已过期', data: null });
  info.expireAt = Date.now() + info.refreshSeconds * 1000;
  res.json({ token, expireAt: info.expireAt, refreshSeconds: info.refreshSeconds });
});

// POST /v1/qrcode/invalidate —— 手动作废
app.post('/v1/qrcode/invalidate', (req, res) => {
  const { token } = req.body || {};
  const info = QR_TOKENS.get(token);
  if (info) info.expireAt = 0;
  res.json({ ok: true });
});

// GET /v1/qrcode/:token/status —— 查 token 状态
app.get('/v1/qrcode/:token/status', (req, res) => {
  const token = decodeURIComponent(req.params.token);
  const info = QR_TOKENS.get(token);
  if (!info) return res.json({ status: 'expired', usedBy: null, expireAt: 0 });
  if (info.expireAt < Date.now()) return res.json({ status: 'expired', usedBy: info.usedBy, expireAt: info.expireAt });
  if (info.used) return res.json({ status: 'used', usedBy: info.usedBy, expireAt: info.expireAt });
  res.json({ status: 'valid', usedBy: null, expireAt: info.expireAt, refreshSeconds: info.refreshSeconds });
});

// POST /v1/coupon/receive —— 扫码领券主入口（member-miniapp 调用）
app.post('/v1/coupon/receive', (req, res) => {
  const { token, phone, memberCode } = req.body || {};
  const now = Date.now();

  // 1. 解析来源：token 动态码 or memberCode 专属码
  let info = null;
  let sourceType = 'scan_coupon';
  let referrerPhone = null; // 专属制：A 的码被 B 扫 → 券算到 A

  if (token) {
    info = QR_TOKENS.get(token);
    if (!info) return res.status(200).json({ ok: false, code: 'TOKEN_INVALID', message: '二维码无效或不存在' });
    if (info.expireAt < now) return res.status(200).json({ ok: false, code: 'TOKEN_EXPIRED', message: '二维码已失效，请到现场重新扫码' });
    if (info.used) return res.status(200).json({ ok: false, code: 'TOKEN_USED', message: '该二维码已被他人领取，转发无效' });
    sourceType = info.sourceType;
  } else if (memberCode) {
    // 专属制：MC_13900001234 → 提取 phone
    const phonePart = memberCode.replace(/^MC_/, '');
    if (!phonePart) return res.status(200).json({ ok: false, code: 'CODE_INVALID', message: '会员码无效' });
    referrerPhone = phonePart; // 券算到这个推荐人头上
    sourceType = 'member_code';
  } else {
    return res.status(200).json({ ok: false, code: 'PARAM_MISSING', message: '缺少 token 或 memberCode' });
  }

  const targetPhone = referrerPhone || phone;

  // 2. 校验手机号（如果有）
  if (!targetPhone) return res.status(200).json({ ok: false, code: 'PHONE_REQUIRED', message: '请先登录或输入手机号' });

  // 3. 查限领（同一活动 / 同一来源 + 同一手机号）
  if (info && info.maxPerPhone) {
    const received = QR_RECEIVES.filter(r =>
      r.phone === phone &&
      info.activityId &&
      r.activityId === info.activityId &&
      r.status === 'success'
    ).length;
    if (received >= info.maxPerPhone) {
      return res.status(200).json({ ok: false, code: 'ALREADY_RECEIVED', message: `您已领过此活动优惠券，每人限领 ${info.maxPerPhone} 张` });
    }
  }

  // 4. 标记 token 已用（动态码场景）
  if (info) {
    info.used = true;
    info.usedBy = { phone, receiveAt: getNow() };
  }

  // 5. 领取每张券
  const results = [];
  const couponIds = info?.couponIds || [];
  const couponNames = info?.couponNames || [];

  // couponIds 为空时，给一张默认券（动态码/专属码都 fallback）
  if (couponIds.length === 0) {
    const defaultCouponName = '老带新专属推荐券';
    results.push({ couponId: 'REF' + Date.now(), couponName: defaultCouponName, sourceType, referrerPhone });
    QR_RECEIVES.push({
      id: 'R' + Date.now(),
      phone: targetPhone, // 券算到推荐人
      actualReceiverPhone: phone, // 实际扫的人
      token: token || memberCode,
      activityId: info?.activityId || '',
      couponId: 'REF' + Date.now(),
      couponName: defaultCouponName,
      sourceType,
      referrerPhone,
      receiveAt: getNow(),
      status: 'success',
    });
  } else {
    couponIds.forEach((cid, i) => {
      const name = couponNames[i] || '活动优惠券';
      results.push({ couponId: cid, couponName: name, sourceType });
      QR_RECEIVES.push({
        id: 'R' + Date.now() + i,
        phone: targetPhone,
        actualReceiverPhone: phone,
        token: token || memberCode,
        activityId: info?.activityId || '',
        couponId: cid,
        couponName: name,
        sourceType,
        referrerPhone,
        receiveAt: getNow(),
        status: 'success',
      });
    });
  }

  res.json({ ok: true, results, receiveCount: results.length });
});

// GET /v1/coupon/receives —— 领取记录查询（admin 运营看）
app.get('/v1/coupon/receives', (req, res) => {
  const { phone, activityId, status } = req.query;
  let list = [...QR_RECEIVES];
  if (phone) list = list.filter(r => r.phone.includes(phone));
  if (activityId) list = list.filter(r => r.activityId === activityId);
  if (status) list = list.filter(r => r.status === status);
  list.sort((a, b) => b.id - a.id);
  res.json(list);
});

// GET /v1/qrcode/receives —— 别名（admin QrcodeReceiveLog 调用）
app.get('/v1/qrcode/receives', (req, res) => {
  const { phone, activityId, status, page, pageSize } = req.query;
  let list = [...QR_RECEIVES];
  if (phone) list = list.filter(r => r.phone.includes(phone) || (r.actualReceiverPhone || '').includes(phone));
  if (activityId) list = list.filter(r => r.activityId === activityId);
  if (status) list = list.filter(r => r.status === status);
  list.sort((a, b) => (b.id || '').localeCompare(a.id || ''));
  const pg = parseInt(page) || 1, ps = parseInt(pageSize) || 20;
  const total = list.length;
  list = list.slice((pg-1)*ps, pg*ps);
  res.json({ total, list, page: pg, pageSize: ps });
});

// GET /v1/qrcode/stats —— 二维码统计
app.get('/v1/qrcode/stats', (req, res) => {
  const now = Date.now();
  const activeTokens = Array.from(QR_TOKENS.values()).filter(t => !t.used && t.expireAt > now);
  const usedTokens = Array.from(QR_TOKENS.values()).filter(t => t.used);
  res.json({
    activeTokenCount: activeTokens.length,
    usedTokenCount: usedTokens.length,
    totalReceiveCount: QR_RECEIVES.filter(r => r.status === 'success').length,
    tokenStatsByActivity: Object.values(
      Array.from(QR_TOKENS.values()).reduce((acc, t) => {
        const key = t.activityId || 'unknown';
        if (!acc[key]) acc[key] = { activityId: t.activityId, activityName: t.activityName, total: 0, used: 0 };
        acc[key].total++;
        if (t.used) acc[key].used++;
        return acc;
      }, {})
    ),
  });
});

// GET /v1/member/code/:phone —— 查/生成会员专属码
app.get('/v1/member/code/:phone', (req, res) => {
  const phone = decodeURIComponent(req.params.phone);
  if (!phone) return res.status(400).json({ code: 400, message: 'phone 必填', data: null });
  let code = QR_MEMBER_CODES.get(phone);
  if (!code) {
    code = genMemberCode(phone);
    QR_MEMBER_CODES.set(phone, code);
  }
  const memberUrl = `http://localhost:5175/#/member-code?code=${code}`;
  res.json({ memberCode: code, phone, memberUrl });
});

// GET /v1/member/receives/:phone —— 查某会员通过专属码领券的记录
app.get('/v1/member/receives/:phone', (req, res) => {
  const phone = decodeURIComponent(req.params.phone);
  const list = QR_RECEIVES.filter(r =>
    r.referrerPhone === phone || r.phone === phone || r.actualReceiverPhone === phone
  ).sort((a, b) => b.id - a.id);
  res.json(list);
});

// GET /v1/qrcode/activities —— 活动列表（admin 选活动用）
app.get('/v1/qrcode/activities', auth, (req, res) => {
  res.json([
    { id: 'SC008', name: '中秋团圆季扫码领券', store: '洋湖水街-瑞幸咖啡', startDate: '2026-09-15', endDate: '2026-09-30', status: '进行中', remaining: 193, total: 200, type: 'scan_coupon' },
    { id: 'SC009', name: '国庆消费满减券', store: '全部门店', startDate: '2026-10-01', endDate: '2026-10-07', status: '未开始', remaining: 500, total: 500, type: 'scan_coupon' },
    { id: 'SC001', name: '瑞幸咖啡新客专享', store: '洋湖水街-瑞幸咖啡', startDate: '2026-08-01', endDate: '2026-12-31', status: '进行中', remaining: 999, total: 1000, type: 'scan_coupon' },
    { id: 'MC001', name: '老带新专属推荐码', store: '全部门店', startDate: '2026-01-01', endDate: '2026-12-31', status: '进行中', remaining: -1, total: -1, type: 'member_code' },
  ]);
});

// GET /v1/qrcode/coupons —— 可选券列表
app.get('/v1/qrcode/coupons', auth, (req, res) => {
  res.json([
    { id: 'C001', name: '满200减25元券', faceValue: 25, threshold: 200, validDays: 30, type: '满减券', status: '进行中' },
    { id: 'C002', name: '50元无门槛券', faceValue: 50, threshold: 0, validDays: 15, type: '无门槛券', status: '进行中' },
    { id: 'C003', name: '9折优惠券', faceValue: 0, threshold: 200, validDays: 30, type: '折扣券', discount: 0.9, status: '进行中' },
    { id: 'C004', name: '瑞幸咖啡免费中杯', faceValue: 18, threshold: 0, validDays: 10, type: '兑换券', status: '进行中' },
    { id: 'C005', name: '停车抵扣10元', faceValue: 10, threshold: 0, validDays: 90, type: '停车券', status: '进行中' },
  ]);
});



// ============ Fallback ============

// ============ Generic modules auto-exposure handler ============
// 摊位专用接口需先于本兜底路由注册
registerBoothRoutes();

// 把 modules 里还没被明确路由覆盖的 key 自动暴露为 HTTP 接口
// 这样 PC 后台前端调任何 /v1/{moduleKey} 都能拿到数据
app.all('/v1/*', auth, (req, res, next) => {
  const rest = req.params[0]; // e.g. "member/list" 或 "points/logs/123"
  if (!rest) return next();
  const parts = rest.split('/').filter(Boolean);
  if (parts.length === 0) return next();

  // 尝试匹配 module key（优先两段式如 member/list，其次单段如 parking）
  let moduleKey = parts.slice(0, 2).join('/');
  if (!modules[moduleKey]) {
    moduleKey = parts[0];
    if (!modules[moduleKey]) return next(); // 真没找到，交给下一个 handler
  }

  const mod = modules[moduleKey];
  const idPart = parts.length >= 3 ? parts[parts.length - 1] : null;

  if (req.method === 'GET') {
    let data = mod.data || [];
    // 过滤：query 参数里和字段同名的都当过滤条件
    Object.keys(req.query).forEach(k => {
      if (['page', 'pageSize'].includes(k)) return;
      const q = req.query[k];
      data = data.filter(item => String(item[k]) === String(q));
    });
    if (idPart) {
      const item = data.find(i => String(i.id) === String(idPart));
      return res.json({ code: 200, message: 'success', data: item || null });
    }
    // 分页
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.pageSize) || 10;
    const total = data.length;
    const list = data.slice((page - 1) * pageSize, page * pageSize);
    return res.json({ code: 200, message: 'success', data: { list, total, page, pageSize } });
  }

  if (req.method === 'PUT' && idPart) {
    if (!mod.data) return res.json({ code: 404, message: '模块无数据', data: null });
    const idx = mod.data.findIndex(i => String(i.id) === String(idPart));
    if (idx >= 0) {
      mod.data[idx] = { ...mod.data[idx], ...req.body };
      return res.json({ code: 200, message: '更新成功', data: mod.data[idx] });
    }
    return res.json({ code: 404, message: '未找到记录', data: null });
  }

  if (req.method === 'POST') {
    const newItem = { id: req.body.id || Date.now(), ...req.body };
    if (!mod.data) mod.data = [];
    mod.data.unshift(newItem);
    return res.json({ code: 200, message: '创建成功', data: newItem });
  }

  return next();
});

// ========== 店铺经营报表 ==========
const REPORT_COMPLEXES = [
  { id: 'KDY', name: '洋湖水街中心', city: '长沙', type: '购物中心' },
  { id: 'BXCX', name: '天心阁古玩城', city: '长沙', type: '街区商业' },
];

const REPORT_SHOPS = [
  { id: 'S001', complexId: 'KDY', shopName: '海底捞火锅', category: '餐饮美食', floor: '4F', memberRate: 0.62, couponCount: 18 },
  { id: 'S002', complexId: 'KDY', shopName: '星巴克咖啡', category: '餐饮美食', floor: '1F', memberRate: 0.45, couponCount: 32 },
  { id: 'S003', complexId: 'KDY', shopName: '西贝莜面村', category: '餐饮美食', floor: '3F', memberRate: 0.55, couponCount: 12 },
  { id: 'S004', complexId: 'KDY', shopName: '优衣库', category: '零售购物', floor: '2F', memberRate: 0.38, couponCount: 8 },
  { id: 'S005', complexId: 'KDY', shopName: '屈臣氏', category: '零售购物', floor: '1F', memberRate: 0.41, couponCount: 5 },
  { id: 'S006', complexId: 'KDY', shopName: '万达影城', category: '休闲娱乐', floor: '5F', memberRate: 0.52, couponCount: 45 },
  { id: 'S007', complexId: 'KDY', shopName: '华为体验店', category: '零售购物', floor: '1F', memberRate: 0.28, couponCount: 0 },
  { id: 'S008', complexId: 'KDY', shopName: '美丽田园', category: '生活服务', floor: '3F', memberRate: 0.71, couponCount: 3 },
  { id: 'S009', complexId: 'KDY', shopName: '喜茶', category: '餐饮美食', floor: '1F', memberRate: 0.33, couponCount: 22 },
  { id: 'S010', complexId: 'KDY', shopName: 'URBAN REVIVO', category: '零售购物', floor: '2F', memberRate: 0.35, couponCount: 6 },
  { id: 'S101', complexId: 'BXCX', shopName: '茶颜悦色', category: '餐饮美食', floor: '巷口', memberRate: 0.58, couponCount: 65 },
  { id: 'S102', complexId: 'BXCX', shopName: '炊烟小炒黄牛肉', category: '餐饮美食', floor: '巷中', memberRate: 0.66, couponCount: 28 },
  { id: 'S103', complexId: 'BXCX', shopName: '墨茉点心局', category: '餐饮美食', floor: '巷口', memberRate: 0.51, couponCount: 38 },
  { id: 'S104', complexId: 'BXCX', shopName: '黑色经典臭豆腐', category: '餐饮美食', floor: '巷尾', memberRate: 0.29, couponCount: 15 },
  { id: 'S105', complexId: 'BXCX', shopName: '湖南省博物馆文创', category: '零售购物', floor: '巷中', memberRate: 0.22, couponCount: 2 },
  { id: 'S106', complexId: 'BXCX', shopName: '太平街手作工坊', category: '生活服务', floor: '巷中', memberRate: 0.44, couponCount: 4 },
  { id: 'S107', complexId: 'BXCX', shopName: 'MA Livehouse', category: '休闲娱乐', floor: '地下', memberRate: 0.37, couponCount: 12 },
  { id: 'S108', complexId: 'BXCX', shopName: '一盏灯餐厅', category: '餐饮美食', floor: '巷中', memberRate: 0.61, couponCount: 20 },
];

const REPORT_TRADES = [];
(function seedTrades() {
  const AMOUNT_DIST = [0.05, 0.15, 0.25, 0.20, 0.15, 0.12, 0.05, 0.03];
  const AMOUNT_BUCKETS = [30, 80, 150, 280, 450, 700, 1100, 1800];
  const shopFreq = {
    S001: 0.08, S002: 0.12, S003: 0.06, S004: 0.05, S005: 0.04,
    S006: 0.07, S007: 0.03, S008: 0.02, S009: 0.15, S010: 0.04,
    S101: 0.18, S102: 0.07, S103: 0.09, S104: 0.05, S105: 0.02,
    S106: 0.02, S107: 0.03, S108: 0.05,
  };
  let tid = 1;
  // 60 天数据：前 30 天作"上月"基准，后 30 天作"本月"
  for (let d = 59; d >= 0; d--) {
    const date = new Date(); date.setDate(date.getDate() - d);
    const ds = date.toISOString().slice(0, 10);
    // 前 30 天（d=59..30）频次略低 ~15%，模拟上月
    const decay = d >= 30 ? 0.85 : 1.0;
    Object.entries(shopFreq).forEach(([shopId, base]) => {
      const count = Math.max(1, Math.round(base * 80 * (0.6 + Math.random() * 0.8) * decay));
      for (let i = 0; i < count; i++) {
        const hr = 9 + Math.floor(Math.random() * 13);
        const mi = Math.floor(Math.random() * 60);
        let bi = 0, acc = 0, r = Math.random();
        for (let k = 0; k < AMOUNT_DIST.length; k++) { acc += AMOUNT_DIST[k]; if (r < acc) { bi = k; break; } }
        REPORT_TRADES.push({
          tradeNo: 'T' + String(tid++).padStart(7, '0'),
          shopId, date: ds,
          time: String(hr).padStart(2,'0') + ':' + String(mi).padStart(2,'0'),
          amount: AMOUNT_BUCKETS[bi] + Math.floor(Math.random() * 30),
        });
      }
    });
  }
})();

function parseDate(s) { return s ? new Date(s) : null; }
function inRange(dateStr, start, end) {
  const d = parseDate(dateStr); if (!d) return true;
  if (start && d < parseDate(start)) return false;
  if (end && d > parseDate(end)) return false;
  return true;
}
function aggregate(trades, shops) {
  const m = {};
  trades.forEach(t => {
    const s = shops.find(x => x.id === t.shopId); if (!s) return;
    if (!m[s.id]) m[s.id] = { ...s, tradeCount: 0, totalAmount: 0 };
    m[s.id].tradeCount++; m[s.id].totalAmount += t.amount;
  });
  return Object.values(m).map(r => ({
    ...r, totalAmount: +r.totalAmount.toFixed(2),
    avgAmount: r.tradeCount ? +(r.totalAmount / r.tradeCount).toFixed(2) : 0,
  }));
}

function calcMom(curr, prev) {
  if (!prev || prev === 0) return null;
  return +((curr - prev) / prev * 100).toFixed(1);
}
function last30d() {
  const now = new Date();
  const end = now.toISOString().slice(0, 10);
  const startDt = new Date(); startDt.setDate(now.getDate() - 29);
  const start = startDt.toISOString().slice(0, 10);
  const prevStartDt = new Date(); prevStartDt.setDate(now.getDate() - 59);
  const prevStart = prevStartDt.toISOString().slice(0, 10);
  return { start, end, prevStart };
}

app.get('/v1/store/report/summary', (req, res) => {
  const { complexId, startDate, endDate } = req.query;
  let shops = REPORT_SHOPS;
  if (complexId && complexId !== 'ALL') shops = shops.filter(s => s.complexId === complexId);

  // 本月 & 上月数据
  const { start, end, prevStart } = last30d();
  const curStart = startDate || start, curEnd = endDate || end;
  const curTrades = REPORT_TRADES.filter(t => shops.some(s => s.id === t.shopId) && inRange(t.date, curStart, curEnd));
  // 上月 = 同区间长度，往前 30 天
  const prevStartDt = new Date(curStart); prevStartDt.setDate(prevStartDt.getDate() - 30);
  const prevEndDt = new Date(curEnd); prevEndDt.setDate(prevEndDt.getDate() - 30);
  const prevStartStr = prevStartDt.toISOString().slice(0, 10);
  const prevEndStr = prevEndDt.toISOString().slice(0, 10);
  const prevTrades = REPORT_TRADES.filter(t => shops.some(s => s.id === t.shopId) && inRange(t.date, prevStartStr, prevEndStr));

  const totalAmount = +curTrades.reduce((s, t) => s + t.amount, 0).toFixed(2);
  const totalTrades = curTrades.length;
  const activeSet = new Set(curTrades.map(t => t.shopId));
  const prevAmount = +prevTrades.reduce((s, t) => s + t.amount, 0).toFixed(2);
  const prevTradesCnt = prevTrades.length;
  const prevActiveSet = new Set(prevTrades.map(t => t.shopId));

  // 商业体分组
  const complexStats = REPORT_COMPLEXES.map(c => {
    const cs = shops.filter(s => s.complexId === c.id);
    const ct = curTrades.filter(t => cs.some(s => s.id === t.shopId));
    const pt = prevTrades.filter(t => cs.some(s => s.id === t.shopId));
    return {
      complexId: c.id, complexName: c.name, shopCount: cs.length,
      tradeCount: ct.length, totalAmount: +ct.reduce((s, t) => s + t.amount, 0).toFixed(2),
      activeRate: cs.length ? +(new Set(ct.map(t => t.shopId)).size / cs.length * 100).toFixed(1) : 0,
      tradeCountMom: calcMom(ct.length, pt.length),
      amountMom: calcMom(+ct.reduce((s, t) => s + t.amount, 0), +pt.reduce((s, t) => s + t.amount, 0)),
    };
  });

  // 14 天趋势
  const trend = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const ds = d.toISOString().slice(0, 10);
    const dayT = curTrades.filter(t => t.date === ds);
    trend.push({
      date: ds.slice(5), tradeCount: dayT.length,
      totalAmount: +dayT.reduce((s, t) => s + t.amount, 0).toFixed(2),
    });
  }

  // 预警门店（连续 7 天 0 交易）
  const warningShops = [];
  shops.forEach(s => {
    const lastTrade = curTrades.filter(t => t.shopId === s.id);
    if (lastTrade.length === 0) warningShops.push({ shopId: s.id, shopName: s.shopName, complexId: s.complexId });
  });

  // 本月 vs 上月 环比
  const amountMom = calcMom(totalAmount, prevAmount);
  const tradesMom = calcMom(totalTrades, prevTradesCnt);
  const shopMom = calcMom(activeSet.size, prevActiveSet.size);
  const avgAmount = totalTrades ? +(totalAmount / totalTrades).toFixed(2) : 0;
  const prevAvg = prevTradesCnt ? +(prevAmount / prevTradesCnt).toFixed(2) : 0;
  const avgMom = calcMom(avgAmount, prevAvg);

  res.json({
    totalAmount, totalTrades, shopCount: shops.length,
    activeShopCount: activeSet.size,
    activeRate: shops.length ? +(activeSet.size / shops.length * 100).toFixed(1) : 0,
    avgAmount,
    // 环比字段
    prevAmount, prevTrades: prevTradesCnt, prevActiveShopCount: prevActiveSet.size, prevAvgAmount: prevAvg,
    amountMom, tradesMom, shopMom, avgMom,
    complexStats, trend, warningShops,
  });
});

app.get('/v1/store/report/list', (req, res) => {
  const { complexId, keyword, sortBy = 'totalAmount', sortOrder = 'desc', startDate, endDate } = req.query;
  let shops = REPORT_SHOPS;
  if (complexId && complexId !== 'ALL') shops = shops.filter(s => s.complexId === complexId);
  if (keyword) shops = shops.filter(s => s.shopName.includes(keyword));
  const trades = REPORT_TRADES.filter(t => shops.some(s => s.id === t.shopId) && inRange(t.date, startDate, endDate));
  let list = aggregate(trades, shops);
  const cnMap = Object.fromEntries(REPORT_COMPLEXES.map(c => [c.id, c.name]));
  list = list.map(r => ({ ...r, complexName: cnMap[r.complexId] || r.complexId }));
  list.sort((a, b) => {
    const m = sortOrder === 'asc' ? 1 : -1;
    if (sortBy === 'shopName') return m * a.shopName.localeCompare(b.shopName);
    return m * ((b[sortBy] || 0) - (a[sortBy] || 0));
  });
  const page = parseInt(req.query.page) || 1;
  const pageSize = parseInt(req.query.pageSize) || 20;
  const total = list.length;
  list = list.slice((page - 1) * pageSize, page * pageSize);
  res.json({ total, list, page, pageSize });
});

app.get('/v1/store/report/top', (req, res) => {
  const { by = 'amount', topN = 10, complexId } = req.query;
  let shops = REPORT_SHOPS;
  if (complexId && complexId !== 'ALL') shops = shops.filter(s => s.complexId === complexId);
  const trades = REPORT_TRADES.filter(t => shops.some(s => s.id === t.shopId));
  const list = aggregate(trades, shops);
  const key = by === 'frequency' ? 'tradeCount' : 'totalAmount';
  list.sort((a, b) => b[key] - a[key]);
  const cnMap = Object.fromEntries(REPORT_COMPLEXES.map(c => [c.id, c.name]));
  res.json(list.slice(0, parseInt(topN)).map((r, i) => ({
    rank: i + 1, shopName: r.shopName, complexName: cnMap[r.complexId],
    tradeCount: r.tradeCount, totalAmount: r.totalAmount, avgAmount: r.avgAmount,
  })));
});

// 商业体对比接口
app.get('/v1/store/report/compare', (req, res) => {
  const { complexIds } = req.query; // "KDY,BXCX"
  const ids = (complexIds || 'ALL').toString().split(',').filter(Boolean);
  const trades = REPORT_TRADES;
  const cnMap = Object.fromEntries(REPORT_COMPLEXES.map(c => [c.id, c]));
  const targets = ids.includes('ALL') ? REPORT_COMPLEXES : ids.map(id => cnMap[id]).filter(Boolean);
  const result = targets.map(c => {
    const shops = REPORT_SHOPS.filter(s => s.complexId === c.id);
    const ct = trades.filter(t => shops.some(s => s.id === t.shopId));
    return {
      complexId: c.id, complexName: c.name, shopCount: shops.length,
      totalAmount: +ct.reduce((s, t) => s + t.amount, 0).toFixed(2),
      tradeCount: ct.length,
      avgAmount: ct.length ? +(ct.reduce((s, t) => s + t.amount, 0) / ct.length).toFixed(2) : 0,
    };
  });
  res.json({ complexList: result });
});

app.get('/v1/store/report/complexes', (req, res) => { res.json(REPORT_COMPLEXES); });

/* ============ 短链服务 ============ */
const SHORT_CHARS = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
function genShortCode() {
  const ts = Date.now();
  const rand = Math.floor(Math.random() * 62 * 62 * 62);
  let code = '';
  let n = ts % (62 * 62 * 62 * 62);
  for (let i = 0; i < 4; i++) { code = SHORT_CHARS[n % 62] + code; n = Math.floor(n / 62); }
  n = rand;
  for (let i = 0; i < 2; i++) { code = SHORT_CHARS[n % 62] + code; n = Math.floor(n / 62); }
  return code;
}
function buildShortUrl(hostHeader, code) {
  const host = (hostHeader || 'localhost').split(':')[0];
  return `http://${host}:${PORT}/s/${code}`;
}

// POST /v1/tools/shorten — 生成短链
app.post('/v1/tools/shorten', (req, res) => {
  const { originalUrl, channel = 'admin', scene = '' } = req.body || {};
  if (!originalUrl) return res.status(400).json({ code: 400, message: '缺少 originalUrl', data: null });

  const mod = getModule('route/short-url');
  if (!mod) return res.status(500).json({ code: 500, message: '短链模块未注册', data: null });

  // 同 URL + 同 scene 已存在则直接返回
  const exist = mod.data.find(r => r.originalUrl === originalUrl && (r.scene || '') === scene);
  if (exist) {
    return res.json({
      code: 200, message: 'success',
      data: {
        id: exist.id,
        shortCode: exist.shortCode,
        shortUrl: buildShortUrl(req.headers.host, exist.shortCode),
        originalUrl: exist.originalUrl,
      },
    });
  }

  let code = genShortCode();
  while (mod.data.some(r => r.shortCode === code)) code = genShortCode();

  const newItem = {
    id: (mod.data.reduce((m, r) => Math.max(m, r.id || 0), 0) + 1),
    shortCode: code,
    originalUrl,
    channel,
    campaignId: 0, campaignName: scene || '', activityId: 0,
    noteId: '', videoId: '', '达人Id': '', '达人Name': '',
    utmSource: '', utmMedium: '', utmCampaign: scene || '', utmContent: '',
    clickCount: 0, conversionCount: 0, scene,
    createTime: new Date().toISOString(),
  };
  mod.data.push(newItem);
  saveAllModules();

  res.json({
    code: 200, message: 'success',
    data: {
      id: newItem.id, shortCode: code,
      shortUrl: buildShortUrl(req.headers.host, code),
      originalUrl,
    },
  });
});

// GET /v1/tools/short-urls — 查询短链列表
app.get('/v1/tools/short-urls', (req, res) => {
  const mod = getModule('route/short-url');
  res.json({ code: 200, message: 'success', data: mod ? mod.data : [] });
});

// GET /s/:code — 短链 302 重定向（必须在全局 404 之前注册）
app.get('/s/:code', (req, res) => {
  const { code } = req.params;
  const mod = getModule('route/short-url');
  if (!mod) return res.status(500).send('short-url module not ready');

  const row = mod.data.find(r => r.shortCode === code);
  if (!row) return res.status(404).send(`Short link "${code}" not found`);

  row.clickCount = (row.clickCount || 0) + 1;
  saveAllModules();

  res.redirect(302, row.originalUrl);
});

/* ============ 成长值重算 ============ */
// POST /v1/tools/growth/recalc — 重算所有会员的成长值并重新定级
app.post('/v1/tools/growth/recalc', (req, res) => {
  try {
    const memberMod = getModule('member/list');
    const levelsMod = getModule('member/vip-levels');
    const benefitsMod = getModule('member/benefits');

    if (!memberMod) return res.status(500).json({ code: 500, message: '会员模块未注册', data: null });
    if (!levelsMod) return res.status(500).json({ code: 500, message: '会员等级模块未注册', data: null });

    const members = memberMod.data;
    const levels = levelsMod.data.slice().sort((a, b) => (a.growthThreshold || 0) - (b.growthThreshold || 0));

    let upgradedCount = 0;
    let downgradedCount = 0;

    const updated = members.map(m => {
      // 优先用已有的 growthValue，否则用 points 兜底，再不行随机
      const growthValue = m.growthValue ?? (m.points ?? Math.floor(Math.random() * 55000));

      // 找到最高 growthThreshold <= growthValue 的等级
      let currentLevel = levels[0];
      for (const lv of levels) {
        if (growthValue >= (lv.growthThreshold || 0)) currentLevel = lv;
      }

      const currentIdx = levels.findIndex(l => l.id === currentLevel.id);
      const nextLevel = levels[currentIdx + 1] || null;

      const curThreshold = currentLevel.growthThreshold || 0;
      const nextThreshold = nextLevel?.growthThreshold ?? curThreshold;
      const progress = nextLevel
        ? Math.round(((growthValue - curThreshold) / (nextThreshold - curThreshold)) * 100)
        : 100;

      // 到期时间简化规则
      const now = new Date();
      let expireDays = 365;
      if (currentLevel.levelNo >= 4) expireDays = 3650; // 钻石/黑卡 10 年
      const levelExpireTime = new Date(now.getTime() + expireDays * 86400000)
        .toISOString().slice(0, 16).replace('T', ' ');

      // 统计升降级：比较旧 level 与新 levelNo
      const oldLevelNo = levels.find(l => l.levelName === m.level)?.levelNo || 0;
      if (currentLevel.levelNo > oldLevelNo && oldLevelNo > 0) upgradedCount++;
      else if (currentLevel.levelNo < oldLevelNo && oldLevelNo > 0) downgradedCount++;

      const { downgradeTarget: _dt, ...restM } = m;
      return {
        ...restM,
        growthValue,
        totalGrowth: m.totalGrowth ?? growthValue,
        level: currentLevel.levelName,
        levelCode: currentLevel.levelCode,
        levelNo: currentLevel.levelNo,
        currentGrowth: growthValue,
        nextLevelName: nextLevel?.levelName || null,
        nextLevelThreshold: nextLevel?.growthThreshold ?? null,
        progress: Math.max(0, Math.min(100, progress)),
        levelThemeColor: currentLevel.themeColor || '#C9A86A',
        levelExpireTime,
      };
    });

    // 写回
    memberMod.data = updated;
    saveAllModules();

    res.json({
      code: 200,
      message: '重算成功',
      data: {
        total: updated.length,
        upgraded: upgradedCount,
        downgraded: downgradedCount,
        recalculatedAt: new Date().toISOString(),
      }
    });
  } catch (e) {
    console.error('[growth/recalc] error:', e);
    res.status(500).json({ code: 500, message: e.message });
  }
});

// ============ 天心阁古玩城 · 摊位专用接口（商户端演示，免登录） ============
// 注意：必须在通用模块自动兜底路由之前注册，否则会被 /v1/* 兜底拦截
function registerBoothRoutes() {
function boothNow() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}

function boothDateStamp() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`;
}

function boothNextOrderNo() {
  const m = getModule('booth/orders');
  const prefix = `BT${boothDateStamp()}`;
  const seq = m.data.filter(o => String(o.orderNo).startsWith(prefix)).length + 1;
  let no = `${prefix}${String(seq).padStart(3, '0')}`;
  while (m.data.some(o => o.orderNo === no)) no = `${prefix}${String(++seq).padStart(3, '0')}`;
  return no;
}

function boothNextReceiptNo(type) {
  const m = getModule('booth/receipts');
  const prefix = `${type === '退款' ? 'TK' : 'SK'}${boothDateStamp()}`;
  const seq = m.data.filter(r => String(r.receiptNo).startsWith(prefix)).length + 1;
  let no = `${prefix}${String(seq).padStart(3, '0')}`;
  while (m.data.some(r => r.receiptNo === no)) no = `${prefix}${String(++seq).padStart(3, '0')}`;
  return no;
}

function boothOccupied(sessionId, unitId) {
  const m = getModule('booth/orders');
  return m.data.some(o => o.sessionId === sessionId && o.boothId === unitId && BOOTH_OCCUPIED_STATUSES.includes(o.status));
}

// 该摊位除指定订单外是否还有占用态订单（退租释放 rented 时用）
function boothUnitHasOtherActiveOrder(order) {
  return getModule('booth/orders').data.some(o => o.boothId === order.boothId
    && o.orderNo !== order.orderNo && BOOTH_OCCUPIED_STATUSES.includes(o.status));
}

// 档期列表
app.get('/v1/booth/sessions', (req, res) => {
  res.json({ code: 200, message: 'success', data: getModule('booth/sessions').data });
});

// 摊位列表（可按档期返回占用状态；rented 为占用事实源，商户端购买/后台批量编辑维护）
app.get('/v1/booth/units', (req, res) => {
  const sessionId = String(req.query.sessionId || '');
  const list = getModule('booth/units').data.map(u => {
    const occupant = sessionId
      ? getModule('booth/orders').data.find(o => o.sessionId === sessionId && o.boothId === u.id && BOOTH_OCCUPIED_STATUSES.includes(o.status))
      : null;
    return { ...u, rented: u.rented === true, occupied: !!occupant, occupantName: occupant ? occupant.tenantName : '' };
  });
  res.json({ code: 200, message: 'success', data: list });
});

// 后台批量编辑摊位是否被租用（运营制造火爆场景 / 释放摊位）
app.post('/v1/booth/units/rented-batch', (req, res) => {
  const { ids, rented } = req.body || {};
  if (!Array.isArray(ids) || ids.length === 0) {
    return res.status(400).json({ code: 400, message: '请选择要操作的摊位', data: null });
  }
  const flag = rented === true;
  const unitsMod = getModule('booth/units');
  let updated = 0;
  ids.forEach(id => {
    const u = unitsMod.data.find(x => x.id === id || x.code === id);
    if (u) { u.rented = flag; updated++; }
  });
  saveAllModules();
  res.json({ code: 200, message: `已更新 ${updated} 个摊位`, data: { updated, rented: flag } });
});

// 订单列表（商户端按手机号查自己的订单）
app.get('/v1/booth/orders', (req, res) => {
  const { phone, tenantName, sessionId } = req.query;
  let list = [...getModule('booth/orders').data];
  if (phone) list = list.filter(o => String(o.phone) === String(phone));
  if (tenantName) list = list.filter(o => String(o.tenantName || '').includes(String(tenantName)));
  if (sessionId) list = list.filter(o => String(o.sessionId) === String(sessionId));
  list.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  res.json({ code: 200, message: 'success', data: list });
});

// 收款/退款记录
app.get('/v1/booth/receipts', (req, res) => {
  const { orderNo } = req.query;
  let list = [...getModule('booth/receipts').data];
  if (orderNo) list = list.filter(r => String(r.orderNo) === String(orderNo));
  res.json({ code: 200, message: 'success', data: list });
});

// 按手机号查找/自动建档摊主（商户端下单共用）
function boothResolveTenant(body) {
  const tenantsMod = getModule('booth/tenants');
  const phone = String(body.phone || '');
  let tenant = phone ? tenantsMod.data.find(t => String(t.phone) === phone) : null;
  if (!tenant) {
    tenant = {
      id: `T${Date.now()}`, tenantNo: `TZ${new Date().getFullYear()}${String(tenantsMod.data.length + 1).padStart(3, '0')}`,
      tenantType: '个人', name: body.tenantName || '商户端摊主', idCard: '', creditCode: '',
      category: body.category || '其他', contact: body.contact || body.tenantName || '', phone,
      bankName: '', bankAccount: '', materials: [], creditStatus: '正常', remark: '商户端提交订单自动建档',
      createdAt: boothNow(),
    };
    tenantsMod.data.push(tenant);
  }
  return tenant;
}

// 商户端提交摊位租用申请（审核制）
app.post('/v1/booth/orders', (req, res) => {
  const body = req.body || {};
  const session = getModule('booth/sessions').data.find(s => s.id === body.sessionId);
  if (!session) return res.status(400).json({ code: 400, message: '档期不存在', data: null });
  if (['已结束', '未开放'].includes(session.status)) {
    return res.status(400).json({ code: 400, message: '该档期当前不可报名', data: null });
  }
  const unit = getModule('booth/units').data.find(u => u.id === body.boothId || u.code === body.boothCode);
  if (!unit || unit.enabled === false) return res.status(400).json({ code: 400, message: '摊位不存在或已停用', data: null });
  if (boothOccupied(session.id, unit.id)) return res.status(400).json({ code: 400, message: '该摊位在本档期已被占用', data: null });

  const tenant = boothResolveTenant(body);
  if (tenant.creditStatus === '黑名单') {
    return res.status(400).json({ code: 400, message: '该摊主已被列入黑名单，禁止下单', data: null });
  }

  const rentAmount = Number(session.rentAmount || 0);
  const depositAmount = Number(session.depositAmount || 0);
  const order = {
    id: `O${Date.now()}`, orderNo: boothNextOrderNo(), sessionId: session.id, sessionName: session.name,
    boothId: unit.id, boothCode: unit.code, tenantId: tenant.id, tenantName: tenant.name,
    category: body.category || tenant.category, contact: body.contact || tenant.contact, phone: phone || tenant.phone,
    startDate: session.startDate, endDate: session.endDate, rentAmount, depositAmount, discountAmount: 0,
    receivable: rentAmount + depositAmount, paidAmount: 0, payMethod: '', status: '待审核',
    auditOpinion: '', auditTime: '', payTime: '', refundAmount: 0, createdAt: boothNow(),
    remark: body.remark || '商户端提交',
  };
  getModule('booth/orders').data.push(order);
  saveAllModules();
  res.json({ code: 200, message: '提交成功，等待审核', data: order });
});

// 商户端购买制下单：模拟支付直接成交并锁定摊位（需求#7 方案A）
app.post('/v1/booth/orders/buy', (req, res) => {
  const body = req.body || {};
  const session = getModule('booth/sessions').data.find(s => s.id === body.sessionId);
  if (!session) return res.status(400).json({ code: 400, message: '档期不存在', data: null });
  if (['已结束', '未开放'].includes(session.status)) {
    return res.status(400).json({ code: 400, message: '该档期当前不可购买', data: null });
  }
  const unit = getModule('booth/units').data.find(u => u.id === body.boothId || u.code === body.boothCode);
  if (!unit || unit.enabled === false) return res.status(400).json({ code: 400, message: '摊位不存在或已停用', data: null });
  if (unit.rented === true) return res.status(400).json({ code: 400, message: '该摊位已被租用，请选择其他摊位', data: null });
  if (boothOccupied(session.id, unit.id)) return res.status(400).json({ code: 400, message: '该摊位在本档期已被占用', data: null });
  const tenant = boothResolveTenant(body);
  if (tenant.creditStatus === '黑名单') {
    return res.status(400).json({ code: 400, message: '该摊主已被列入黑名单，禁止下单', data: null });
  }
  const rentAmount = Number(session.rentAmount || 0);
  const depositAmount = Number(session.depositAmount || 0);
  const time = boothNow();
  const order = {
    id: `O${Date.now()}`, orderNo: boothNextOrderNo(), sessionId: session.id, sessionName: session.name,
    boothId: unit.id, boothCode: unit.code, tenantId: tenant.id, tenantName: tenant.name,
    category: body.category || tenant.category, contact: body.contact || tenant.contact,
    phone: String(body.phone || '') || tenant.phone,
    startDate: session.startDate, endDate: session.endDate, rentAmount, depositAmount, discountAmount: 0,
    receivable: rentAmount + depositAmount, paidAmount: rentAmount + depositAmount,
    payMethod: '线上支付(模拟)', status: '租用中',
    auditOpinion: '商户端直接购买，系统自动成交', auditTime: time, payTime: time,
    refundAmount: 0, createdAt: time, remark: body.remark || '商户端购买（模拟支付）',
  };
  getModule('booth/orders').data.push(order);
  // 生成收款记录（租金+押金），与缴费链路一致
  const receiptsMod = getModule('booth/receipts');
  if (rentAmount > 0) {
    receiptsMod.data.push({
      id: `R${Date.now()}1`, receiptNo: boothNextReceiptNo('租金'), orderNo: order.orderNo, tenantName: tenant.name,
      type: '租金', amount: rentAmount, method: '线上支付(模拟)', status: '已到账', time, operator: '系统',
    });
  }
  if (depositAmount > 0) {
    receiptsMod.data.push({
      id: `R${Date.now()}2`, receiptNo: boothNextReceiptNo('押金'), orderNo: order.orderNo, tenantName: tenant.name,
      type: '押金', amount: depositAmount, method: '线上支付(模拟)', status: '已到账', time, operator: '系统',
    });
  }
  // 下单成功默认锁定摊位（占用事实源，后台可批量解除）
  unit.rented = true;
  saveAllModules();
  res.json({ code: 200, message: '购买成功，摊位已锁定', data: order });
});

// 商户端模拟缴费
app.post('/v1/booth/orders/:orderNo/pay', (req, res) => {
  const order = getModule('booth/orders').data.find(o => o.orderNo === req.params.orderNo);
  if (!order) return res.status(404).json({ code: 404, message: '订单不存在', data: null });
  if (order.status !== '待缴费') return res.status(400).json({ code: 400, message: '当前订单状态不可缴费', data: null });
  const method = req.body && req.body.method === '线下转账' ? '线下转账' : '线上支付';
  const time = boothNow();
  const receiptsMod = getModule('booth/receipts');
  const rentActual = Math.max(0, Number(order.rentAmount) - Number(order.discountAmount || 0));
  if (rentActual > 0) {
    receiptsMod.data.push({
      id: `R${Date.now()}1`, receiptNo: boothNextReceiptNo('租金'), orderNo: order.orderNo, tenantName: order.tenantName,
      type: '租金', amount: rentActual, method, status: '已到账', time, operator: method === '线上支付' ? '系统' : '财务-周敏',
    });
  }
  if (Number(order.depositAmount) > 0) {
    receiptsMod.data.push({
      id: `R${Date.now()}2`, receiptNo: boothNextReceiptNo('押金'), orderNo: order.orderNo, tenantName: order.tenantName,
      type: '押金', amount: Number(order.depositAmount), method, status: '已到账', time, operator: method === '线上支付' ? '系统' : '财务-周敏',
    });
  }
  order.paidAmount = order.receivable;
  order.payMethod = method;
  order.payTime = time;
  order.status = '租用中';
  saveAllModules();
  res.json({ code: 200, message: '缴费成功', data: order });
});

// 商户端申请退租
app.post('/v1/booth/orders/:orderNo/refund', (req, res) => {
  const order = getModule('booth/orders').data.find(o => o.orderNo === req.params.orderNo);
  if (!order) return res.status(404).json({ code: 404, message: '订单不存在', data: null });
  if (order.status !== '租用中') return res.status(400).json({ code: 400, message: '仅租用中的订单可申请退租', data: null });
  const penalty = Math.max(0, Number(req.body && req.body.penalty ? req.body.penalty : 0));
  if (penalty > Number(order.depositAmount)) {
    return res.status(400).json({ code: 400, message: '违约金不能超过押金金额', data: null });
  }
  const refund = Number(order.depositAmount) - penalty;
  const reason = (req.body && req.body.reason) || '摊主申请退租';
  order.status = '已退款';
  order.refundAmount = refund;
  order.remark = `退租原因：${reason}；违约金 ${penalty} 元`;
  // 退租释放摊位：无其他占用态订单时自动解除 rented 锁定
  const refundedUnit = getModule('booth/units').data.find(u => u.id === order.boothId || u.code === order.boothCode);
  if (refundedUnit && refundedUnit.rented === true && !boothUnitHasOtherActiveOrder(order)) {
    refundedUnit.rented = false;
  }
  if (refund > 0) {
    getModule('booth/receipts').data.push({
      id: `R${Date.now()}3`, receiptNo: boothNextReceiptNo('退款'), orderNo: order.orderNo, tenantName: order.tenantName,
      type: '退款', amount: refund, method: order.payMethod || '线下转账', status: '已退款', time: boothNow(), operator: '财务-周敏',
    });
  }
  saveAllModules();
  res.json({ code: 200, message: '退租成功，押金已退还', data: order });
});
}


// ============ 会员投诉（会员/商户/后台三端联动） ============
// 状态流：已提交（待处理）→ 已处理（待确认）→ 已完成
// 来源：会员投诉 / 运营提交；催办：remindCount 累计，商户端角标提醒
defineModule('complaint/complaints', [
  'complaintNo', 'source', 'memberName', 'memberPhone', 'merchantId', 'merchantName',
  'content', 'images', 'status', 'remindCount', 'processContent', 'processImages',
  'processTime', 'confirmedBy', 'confirmTime', 'createdAt'
], [
  {
    id: 1, complaintNo: 'TS20261206001', source: '会员投诉',
    memberName: '张三', memberPhone: '13800138000',
    merchantId: 1, merchantName: '洋湖水街-海底捞火锅',
    content: '上错菜品两次，等了40分钟还没有全部上齐，服务员态度也比较敷衍。',
    images: ['https://images.unsplash.com/photo-1552566626-52f8b8ccadd1?w=400&q=80'],
    status: '已处理', remindCount: 1,
    processContent: '已向顾客致歉并更换菜品，后厨加急出餐，对该桌服务员进行了提醒培训，同时赠送果盘一份。',
    processImages: ['https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80'],
    processTime: '2026-12-06 20:35:00',
    createdAt: '2026-12-06 19:10:00'
  },
  {
    id: 2, complaintNo: 'TS20261207002', source: '会员投诉',
    memberName: '张三', memberPhone: '13800138000',
    merchantId: 1, merchantName: '洋湖水街-海底捞火锅',
    content: '大厅桌面油渍没有擦干净，地面也比较滑，有小孩差点摔倒。',
    images: ['https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80'],
    status: '已提交', remindCount: 0,
    createdAt: '2026-12-07 12:40:00'
  },
  {
    id: 3, complaintNo: 'TS20261208003', source: '会员投诉',
    memberName: '李四', memberPhone: '13900139000',
    merchantId: 2, merchantName: '洋湖水街-星巴克咖啡',
    content: '会员券在收银台无法核销，店员说没见过这种券，最后只能现金付款。',
    images: [],
    status: '已完成', remindCount: 0,
    processContent: '已联系运营确认券码规则，收银系统重新培训，并为顾客补回差价，赠送中杯饮品一杯。',
    processImages: ['https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80'],
    processTime: '2026-12-08 16:20:00',
    confirmedBy: '会员确认', confirmTime: '2026-12-08 18:05:00',
    createdAt: '2026-12-08 15:00:00'
  },
  {
    id: 4, complaintNo: 'TS20261209004', source: '运营提交',
    memberName: '', memberPhone: '',
    merchantId: 2, merchantName: '洋湖水街-星巴克咖啡',
    content: '巡检发现门店未按规范摆放会员活动台卡，"12月会员双倍积分"海报未张贴。',
    images: ['https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=400&q=80'],
    status: '已提交', remindCount: 2,
    createdAt: '2026-12-09 10:30:00'
  },
  {
    id: 5, complaintNo: 'TS20261205005', source: '会员投诉',
    memberName: '李四', memberPhone: '13900139000',
    merchantId: 1, merchantName: '洋湖水街-海底捞火锅',
    content: '等位区空调温度太低，穿外套都冷，等位体验不好。',
    images: [],
    status: '已完成', remindCount: 0,
    processContent: '已调整等位区空调温度并加装挡风帘，提供热姜茶。',
    processImages: [],
    processTime: '2026-12-05 21:00:00',
    confirmedBy: '后台确认', confirmTime: '2026-12-06 09:30:00',
    createdAt: '2026-12-05 20:20:00'
  },
]);

function complaintDateStamp() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`;
}

function complaintNextNo() {
  const m = getModule('complaint/complaints');
  const prefix = 'TS' + complaintDateStamp();
  const seq = m.data.filter((c) => String(c.complaintNo).startsWith(prefix)).length + 1;
  let no = `${prefix}${String(seq).padStart(3, '0')}`;
  while (m.data.some((c) => c.complaintNo === no)) no = `${prefix}${String(++seq).padStart(3, '0')}`;
  return no;
}

// 投诉单列表（?phone= 会员视角 / ?shopId= 商户视角 / 无参数=后台全量；?status= 状态筛选）
app.get('/v1/complaint/list', (req, res) => {
  const { phone, shopId, status, keyword } = req.query;
  let list = getModule('complaint/complaints').data.slice().sort((a, b) => (b.complaintNo > a.complaintNo ? 1 : -1));
  if (phone) list = list.filter((c) => c.memberPhone === phone);
  if (shopId) list = list.filter((c) => String(c.merchantId) === String(shopId));
  if (status) list = list.filter((c) => c.status === status);
  if (keyword) {
    const k = String(keyword).toLowerCase();
    list = list.filter((c) =>
      [c.complaintNo, c.memberName, c.merchantName, c.content].some((v) => String(v || '').toLowerCase().includes(k))
    );
  }
  res.json({ code: 200, message: 'success', data: list });
});

// 提交投诉（会员端 / 后台运营代客提交）
app.post('/v1/complaint/create', (req, res) => {
  const { source = '会员投诉', memberName = '', memberPhone = '', merchantId, merchantName = '', content = '', images = [] } = req.body || {};
  if (!merchantId || !merchantName) return res.status(400).json({ code: 400, message: '缺少投诉商户', data: null });
  if (!content && (!images || !images.length)) return res.status(400).json({ code: 400, message: '请填写投诉描述或上传图片', data: null });
  const m = getModule('complaint/complaints');
  const item = {
    id: m.nextId++,
    complaintNo: complaintNextNo(),
    source, memberName, memberPhone,
    merchantId: Number(merchantId) || merchantId, merchantName,
    content, images: images || [],
    status: '已提交', remindCount: 0,
    createdAt: new Date().toISOString().slice(0, 19).replace('T', ' ').slice(0, 19),
  };
  m.data.push(item);
  saveAllModules();
  res.json({ code: 200, message: '投诉提交成功', data: item });
});

// 商户提交处理结果（拍照+文字）→ 已处理（待确认）
app.post('/v1/complaint/process', (req, res) => {
  const { id, content = '', images = [] } = req.body || {};
  const m = getModule('complaint/complaints');
  const item = m.data.find((c) => String(c.id) === String(id));
  if (!item) return res.status(404).json({ code: 404, message: '投诉单不存在', data: null });
  if (!content && (!images || !images.length)) return res.status(400).json({ code: 400, message: '请填写处理描述或上传图片', data: null });
  item.processContent = content;
  item.processImages = images || [];
  item.processTime = new Date().toISOString().slice(0, 19).replace('T', ' ').slice(0, 19);
  item.status = '已处理';
  saveAllModules();
  res.json({ code: 200, message: '处理结果已提交', data: item });
});

// 催办提醒（会员端 / 后台）→ remindCount + 1
app.post('/v1/complaint/remind', (req, res) => {
  const { id } = req.body || {};
  const m = getModule('complaint/complaints');
  const item = m.data.find((c) => String(c.id) === String(id));
  if (!item) return res.status(404).json({ code: 404, message: '投诉单不存在', data: null });
  if (item.status === '已完成') return res.status(400).json({ code: 400, message: '投诉单已完成，无需催办', data: null });
  item.remindCount = (item.remindCount || 0) + 1;
  saveAllModules();
  res.json({ code: 200, message: '已提醒商户尽快处理', data: item });
});

// 确认完成（会员确认 / 后台确认）→ 已完成
app.post('/v1/complaint/confirm', (req, res) => {
  const { id, by = '会员确认' } = req.body || {};
  const m = getModule('complaint/complaints');
  const item = m.data.find((c) => String(c.id) === String(id));
  if (!item) return res.status(404).json({ code: 404, message: '投诉单不存在', data: null });
  if (item.status !== '已处理') return res.status(400).json({ code: 400, message: '投诉单尚未提交处理结果', data: null });
  item.status = '已完成';
  item.confirmedBy = by;
  item.confirmTime = new Date().toISOString().slice(0, 19).replace('T', ' ').slice(0, 19);
  saveAllModules();
  res.json({ code: 200, message: '投诉单已完成', data: item });
});

app.use((req, res) => {
  res.status(404).json({ code: 404, message: `Not Found: ${req.method} ${req.url}`, data: null });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ code: 500, message: err.message, data: null });
});


// ============ 🌕 中秋演示数据注入（全链路闭环）============
// 所有数据均有源，上下游单据通过 orderNo / memberId / couponCode 关联

function seedMidAutumnDemo() {
  const now = new Date();
  const fmt = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${y}-${m}-${day} ${hh}:${mm}`;
  };
  const daysAgo = (n) => { const d = new Date(now); d.setDate(d.getDate() - n); return fmt(d); };
  const daysFromNow = (n) => { const d = new Date(now); d.setDate(d.getDate() + n); return fmt(d); };

  // ========== 1. 中秋券模板（bapp/coupon-batch） ==========
  const couponBatch = getModule('bapp/coupon-batch');
  if (couponBatch) {
    couponBatch.data.push(
      { id: 100, name: '中秋满199减50月饼券', count: 500, issued: 328, status: 1 },
      { id: 101, name: '中秋停车全天免单券', count: 200, issued: 86, status: 1 },
      { id: 102, name: '中秋8折通用券（全场）', count: 1000, issued: 756, status: 1 },
      { id: 103, name: '中秋会员礼包兑换券', count: 50, issued: 23, status: 1 }
    );
  }

  // ========== 2. 中秋发券活动（bapp/coupon-issue） ==========
  const couponIssue = getModule('bapp/coupon-issue');
  if (couponIssue) {
    couponIssue.data.push(
      { id: 101, activityName: '中秋节日礼遇', activityCode: 'PC202607004', activityType: '活动发券', sendType: '定时发券', total: 500, issued: 328, successRate: 98.5, status: 1 }
    );
  }

  // ========== 3. 会员中秋券包（capp/coupon-display） ==========
  const couponDisplay = getModule('capp/coupon-display');
  if (couponDisplay) {
    couponDisplay.data = couponDisplay.data || [];
    couponDisplay.data.push(
      { id: 1001, name: '中秋满199减50月饼券', type: '满减券', value: 50, threshold: 199, expireTime: daysFromNow(30), status: 'enabled' },
      { id: 1002, name: '中秋停车全天免单券', type: '停车券', value: 480, expireTime: daysFromNow(15), status: 'enabled' },
      { id: 1003, name: '中秋8折通用券', type: '折扣券', value: '0.8折', expireTime: daysFromNow(60), status: 'enabled' }
    );
  }

  // ========== 4. 领券记录（capp/coupon-claim） ==========
  const couponClaim = getModule('capp/coupon-claim');
  if (couponClaim) {
    couponClaim.data = couponClaim.data || [];
    const members = [
      { member: '林小红', coupon: '中秋满199减50月饼券', time: daysAgo(5) },
      { member: '林小红', coupon: '中秋停车全天免单券', time: daysAgo(3) },
      { member: '陈志强', coupon: '中秋8折通用券', time: daysAgo(7) },
      { member: '陈志强', coupon: '中秋满199减50月饼券', time: daysAgo(2) },
      { member: '黄丽萍', coupon: '中秋停车全天免单券', time: daysAgo(4) },
      { member: '王晓明', coupon: '中秋8折通用券', time: daysAgo(6) },
      { member: '赵敏', coupon: '中秋满199减50月饼券', time: daysAgo(1) },
      { member: '赵敏', coupon: '中秋会员礼包兑换券', time: daysAgo(1) },
      { member: '周建华', coupon: '中秋8折通用券', time: daysAgo(8) },
      { member: '冯刚', coupon: '中秋满199减50月饼券', time: daysAgo(3) }
    ];
    couponClaim.data.push(...members);
  }

  // ========== 5. 券核销记录（bapp/coupon-verify） ==========
  const couponVerify = getModule('bapp/coupon-verify');
  if (couponVerify) {
    couponVerify.data.push(
      { id: 101, code: 'MC20260905001', memberName: '林小红', time: daysAgo(4), status: 1 },
      { id: 102, code: 'MC20260906003', memberName: '陈志强', time: daysAgo(3), status: 1 },
      { id: 103, code: 'MC20260904002', memberName: '黄丽萍', time: daysAgo(5), status: 1 },
      { id: 104, code: 'MC20260907005', memberName: '赵敏', time: daysAgo(2), status: 1 },
      { id: 105, code: 'MC20260908001', memberName: '冯刚', time: daysAgo(1), status: 1 }
    );
  }

  // ========== 6. 积分商城中秋商品（capp/points-goods） ==========
  const pointsGoods = getModule('capp/points-goods');
  if (pointsGoods) {
    pointsGoods.data.push(
      { name: '🥮 花好月圆中秋月饼礼盒', points: 680, originalPrice: 199, stock: 50, image: '', category: '中秋限定', giftType: 'physical', status: 'enabled' },
      { name: '🐇 玉兔保温杯', points: 500, originalPrice: 89, stock: 100, image: '', category: '中秋限定', giftType: 'physical', status: 'enabled' },
      { name: '🅿️ 中秋全天停车券', points: 200, originalPrice: 48, stock: 300, image: '', category: '中秋限定', giftType: 'parking', status: 'enabled' },
      { name: '🎁 中秋福袋（随机好礼）', points: 999, originalPrice: 299, stock: 30, image: '', category: '中秋限定', giftType: 'physical', status: 'enabled' }
    );
  }

  // ========== 7. 积分兑换订单（capp/points-order） ==========
  const pointsOrder = getModule('capp/points-order');
  if (pointsOrder) {
    pointsOrder.data.push(
      { orderNo: 'PO20260925001', member: '林小红', goods: '花好月圆中秋月饼礼盒', points: 680, status: 'completed' },
      { orderNo: 'PO20260926003', member: '陈志强', goods: '玉兔保温杯', points: 500, status: 'completed' },
      { orderNo: 'PO20260927002', member: '黄丽萍', goods: '中秋全天停车券', points: 200, status: 'completed' },
      { orderNo: 'PO20260928005', member: '赵敏', goods: '玉兔保温杯', points: 500, status: 'completed' },
      { orderNo: 'PO20260929001', member: '周建华', goods: '中秋福袋（随机好礼）', points: 999, status: 'pending' },
      { orderNo: 'PO20260929003', member: '吴美玲', goods: '花好月圆中秋月饼礼盒', points: 680, status: 'completed' },
      { orderNo: 'PO20260930002', member: '冯刚', goods: '中秋全天停车券', points: 200, status: 'completed' },
      { orderNo: 'PO20260930004', member: '郑文斌', goods: '玉兔保温杯', points: 500, status: 'completed' }
    );
  }

  // ========== 8. 消费订单（capp/order-manage） ==========
  const orderManage = getModule('capp/order-manage');
  if (orderManage) {
    orderManage.data.push(
      { orderNo: 'SO20260925001', member: '林小红', amount: 299, status: 'completed' },
      { orderNo: 'SO20260925002', member: '林小红', amount: 158, status: 'completed' },
      { orderNo: 'SO20260926001', member: '陈志强', amount: 88, status: 'completed' },
      { orderNo: 'SO20260927001', member: '赵敏', amount: 199, status: 'completed' },
      { orderNo: 'SO20260928001', member: '周建华', amount: 458, status: 'completed' },
      { orderNo: 'SO20260929001', member: '冯刚', amount: 128, status: 'pending' }
    );
  }

  // ========== 9. 消费积分（capp/pay-points） ==========
  const payPoints = getModule('capp/pay-points');
  if (payPoints) {
    payPoints.data.push(
      { member: '林小红', amount: 299, points: 620, status: 1 },
      { member: '陈志强', amount: 88, points: 180, status: 1 },
      { member: '赵敏', amount: 199, points: 420, status: 1 },
      { member: '周建华', amount: 458, points: 960, status: 1 }
    );
  }

  // ========== 10. 活动报名（capp/activity-signup） ==========
  const activitySignup = getModule('capp/activity-signup');
  if (activitySignup) {
    activitySignup.data = activitySignup.data || [];
    activitySignup.data.push(
      { activity: '中秋会员赏月会', member: '林小红', time: daysAgo(2), status: '报名成功' },
      { activity: '中秋会员赏月会', member: '陈志强', time: daysAgo(1), status: '报名成功' },
      { activity: '中秋会员赏月会', member: '赵敏', time: daysAgo(1), status: '报名成功' },
      { activity: '中秋会员赏月会', member: '吴美玲', time: daysAgo(0), status: '报名成功' },
      { activity: '中秋会员赏月会', member: '孙丽', time: daysAgo(0), status: '报名成功' },
      { activity: '社区便民服务日', member: '黄丽萍', time: daysAgo(3), status: '已服务' },
      { activity: '社区便民服务日', member: '王晓明', time: daysAgo(2), status: '已服务' }
    );
  }

  // ========== 11. 活动核销（bapp/activity-verify） ==========
  const activityVerify = getModule('bapp/activity-verify');
  if (activityVerify) {
    activityVerify.data.push(
      { id: 101, activity: '中秋会员赏月会', memberName: '林小红', time: daysAgo(0), status: 1 },
      { id: 102, activity: '中秋会员赏月会', memberName: '陈志强', time: daysAgo(0), status: 1 },
      { id: 103, activity: '中秋会员赏月会', memberName: '赵敏', time: daysAgo(0), status: 1 },
      { id: 104, activity: '社区便民服务日', memberName: '黄丽萍', time: daysAgo(3), status: 1 }
    );
  }

  // ========== 13. 商户（merchant/info） ==========
  const merchantInfo = getModule('merchant/info');
  if (merchantInfo) {
    merchantInfo.data.push(
      { id: 101, name: '元朗荣华月饼（洋湖水街店）', industry: '餐饮美食', contractExpiry: '2026-12-31', contact: '王经理 13800138101', dataSource: '中秋合作', status: 'enabled' },
      { id: 102, name: '瑞幸咖啡（中秋限定）', industry: '餐饮美食', contractExpiry: '2026-10-31', contact: '李店长 13800138102', dataSource: '中秋合作', status: 'enabled' },
      { id: 103, name: '永辉超市（中秋月饼专区）', industry: '零售百货', contractExpiry: '2026-12-31', contact: '张主管 13800138103', dataSource: '中秋合作', status: 'enabled' }
    );
  }

  // ========== 14. 扫码领券活动（已有 SC008） ==========
  // 中秋扫码领券活动已在 data 中，验证：
  const events = getModule('decoration/events');
  if (events) {
    events.data.push(
      { name: '🌕 中秋会员答谢会', type: '会员活动', date: '2026-10-06', location: '洋湖水街中央广场', image: '', status: '进行中' },
      { name: '🔧 中秋后便民服务日', type: '便民服务', date: '2026-10-12', location: '洋湖水街服务中心', image: '', status: '预告中' }
    );
  }

  // ========== 15. 销售统计（bapp/sales-stats） ==========
  const salesStats = getModule('bapp/sales-stats');
  if (salesStats) {
    salesStats.data.push(
      { date: '2026-09-15', revenue: 2380, orders: 15, status: 1 },
      { date: '2026-09-20', revenue: 3560, orders: 22, status: 1 },
      { date: '2026-09-25', revenue: 5280, orders: 35, status: 1 },
      { date: '2026-09-28', revenue: 8800, orders: 58, status: 1 },
      { date: '2026-09-30', revenue: 6200, orders: 42, status: 1 },
      { date: '2026-10-03', revenue: 4280, orders: 28, status: 1 },
      { date: '2026-10-06', revenue: 3200, orders: 20, status: 1 }
    );
  }

  // ========== 16. 核销统计（bapp/verify-stats） ==========
  const verifyStats = getModule('bapp/verify-stats');
  if (verifyStats) {
    verifyStats.data.push(
      { date: '2026-09-15', count: 12, amount: 240, status: 1 },
      { date: '2026-09-20', count: 18, amount: 360, status: 1 },
      { date: '2026-09-25', count: 28, amount: 560, status: 1 },
      { date: '2026-09-28', count: 42, amount: 840, status: 1 },
      { date: '2026-09-30', count: 35, amount: 700, status: 1 },
      { date: '2026-10-03', count: 22, amount: 440, status: 1 },
      { date: '2026-10-06', count: 18, amount: 360, status: 1 }
    );
  }

  // ========== 17. 停车券（parking/coupons） ==========
  const parkingCoupons = getModule('parking/coupons');
  if (parkingCoupons) {
    parkingCoupons.data.push(
      { name: '中秋全天停车券', type: '时长券', value: '24小时', issueType: '活动发放', exchangePoints: 200, parkingLot: '洋湖水街停车场', validDays: 30, totalQuota: 300, usedQuota: 86, status: 'enabled' },
      { name: '月饼店合作停车券', type: '抵扣券', value: '¥15', issueType: '商户合作', exchangePoints: 0, parkingLot: '洋湖水街中心停车场', validDays: 15, totalQuota: 500, usedQuota: 210, status: 'enabled' }
    );
  }

  console.log('[mock-server] 🌕 中秋演示数据注入完成');
  console.log('[mock-server]   - 券模板 3 张 + 发券活动 1 个');
  console.log('[mock-server]   - 会员券包 3 张 + 领券记录 10 条 + 核销 5 条');
  console.log('[mock-server]   - 积分中秋商品 4 个 + 兑换订单 8 条');
  console.log('[mock-server]   - 消费订单 6 条 + 消费积分 4 条');
  console.log('[mock-server]   - 活动报名 7 条 + 活动核销 4 条');
  console.log('[mock-server]   - 日常审核 4 条（2 通过/1 待审/1 通过+额外奖励）');
  console.log('[mock-server]   - 中秋合作商户 3 家 + 活动 2 个');
  console.log('[mock-server]   - 销售统计 7 天 + 核销统计 7 天');
  console.log('[mock-server]   - 停车券 2 张');
}
seedMidAutumnDemo();


app.listen(PORT, HOST, () => {
  console.log(`Mock server running on http://${HOST}:${PORT}`);
  console.log(`Modules registered: ${Object.keys(modules).length}`);
});







