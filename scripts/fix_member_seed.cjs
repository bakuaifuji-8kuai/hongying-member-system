// 修复 mock-server member 种子数据的中文乱码问题
// PowerShell 用 UTF-16 写的数据被 mock-server 错误编码了
// 这个脚本用 Node.js 原生 UTF-8 重新写入

const http = require('http');

function post(host, port, path, data, token) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify(data);
    const headers = { 'Content-Type': 'application/json', 'Content-Length': body.length };
    if (token) headers['Authorization'] = 'Bearer ' + token;
    const req = http.request({ hostname: host, port, path, method: 'POST', headers }, (res) => {
      let buf = '';
      res.on('data', (c) => (buf += c));
      res.on('end', () => {
        try { resolve(JSON.parse(buf)); } catch { reject(new Error('parse fail')); }
      });
    });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

function get(host, port, path) {
  return new Promise((resolve, reject) => {
    http.get(`http://${host}:${port}${path}`, (res) => {
      let buf = '';
      res.on('data', (c) => (buf += c));
      res.on('end', () => {
        try { resolve(JSON.parse(buf)); } catch { reject(new Error('parse fail')); }
      });
    }).on('error', reject);
  });
}

const MEMBER_DECOR = {
  name: '我的（中秋主题）',
  components: [
    { uid: 'me1', type: 'carousel', props: { interval: 8000, slides: [
      { title: '中秋月圆·人团圆', subtitle: '登录领专属中秋礼', bgColor: 'linear-gradient(135deg,#fbbf24 0%,#f97316 100%)' },
      { title: '会员专属中秋券', subtitle: '3张中秋券等你领取', bgColor: 'linear-gradient(135deg,#f472b6 0%,#e11d48 100%)' }
    ] } },
    { uid: 'me2', type: 'broadcast', props: { text: '中秋活动全线上新，最高省100元', bgColor: '#fef3c7' } },
    { uid: 'me3', type: 'title', props: { text: '常用功能', style: 'bold' } },
    { uid: 'me4', type: 'nav', props: { count: 6, items: [
      { name: '我的订单', icon: 'Package', link: '/orders' },
      { name: '我的金币', icon: 'Coins', link: '/points' },
      { name: '我的优惠券', icon: 'Ticket', link: '/coupons' },
      { name: '停车缴费', icon: 'Car', link: '/parking' },
      { name: '每日签到', icon: 'CalendarCheck', link: '/checkin' },
      { name: '会员码', icon: 'QrCode', link: '/member-code' }
    ] } },
    { uid: 'me5', type: 'title', props: { text: '中秋专属福利', style: 'bold' } },
    { uid: 'me6', type: 'coupon', props: { layout: 'grid', couponCount: 3 } },
    { uid: 'me7', type: 'image', props: { title: '中秋活动', subtitle: '扫码领券赢好礼', link: '/activity-signup', bgColor: 'linear-gradient(135deg,#dc2626 0%,#ea580c 100%)' } }
  ]
};

(async () => {
  try {
    console.log('[1] 登录...');
    const login = await post('localhost', 8080, '/v1/auth/login', { username: 'admin', password: 'admin' });
    const token = login.data.token;
    console.log('[2] 发布 member 装修...');
    const pub = await post('localhost', 8080, '/v1/decoration/publish', {
      pageType: 'member',
      pageData: MEMBER_DECOR
    }, token);
    console.log('[3] 结果:', pub.code, pub.message);
    console.log('[4] 验证 member endpoint...');
    const v = await get('localhost', 8080, '/v1/decoration/render?pageType=member');
    console.log('   name:', v.data.name);
    console.log('   components:', v.data.components.length);
    v.data.components.forEach(c => console.log('   -', c.type, '::', c.props.text || c.props.title || ''));
    console.log('✅ 完成！刷新小程序 http://localhost:5175/#/member 即可看到中秋主题装修');
  } catch (e) {
    console.error('❌ 失败:', e.message);
    process.exit(1);
  }
})();
