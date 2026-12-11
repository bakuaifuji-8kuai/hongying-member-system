// 批量提取文档内容的脚本 - 在浏览器中执行
// 使用方法：将此脚本复制到浏览器控制台执行

const docIds = [
  "UGC202505281500550", // 逛逛账号
  "UGC2025G", // AI小票干预
  "UGC2025X", // AI小票规则
  "UGC2025P", // AI小票范围
  "UGC20250320", // 虚拟商品功能整体介绍
  "UGC202503041510453", // 预警管理整体介绍
  "UGC202503041132389", // 预警管理不积分列表
  "UGC202407121136181", // 抖音团购整体介绍
  "UGC202407121139026", // 抖音团购开通配置
  "UGC202407121140197", // 抖音团购帮助文档
  "UGC202405231659464", // 大客户标签库
  "UGC202405231646504", // 维护记录
  "UGC202405231407233", // 大客户列表
  "UGC202403071409093", // 停车券
  "UGC202402011104410", // 商品拼团顾客端
  "UGC202401311158017", // 优惠券作废
  "UGC202401301501468", // 商品拼团
  "UGC202503031724019", // 预警记录
  "UGC202503031613598", // 预警设置
  "UGC202501251611026", // 签到有礼
  "UGC202412172019528", // 微信客服
  "UGC202412051620123", // 虚拟商品
  "UGC202412051533319", // 虚拟商品订单
  "UGC202412051530036", // 虚拟商品库存
  "UGC20241205", // 虚拟供应商
  "UGC202411011743151", // 余额券
  "UGC20240819" // 停车功能整体介绍
];

const results = [];
let currentIndex = 0;

function extractCurrentDoc() {
  const contentEl = document.querySelector('.w-e-text_index_RdJali');
  const title = document.querySelector('h1')?.textContent?.trim() || '';
  let text = '';
  let images = [];
  
  if (contentEl) {
    text = contentEl.innerText;
    const html = contentEl.innerHTML;
    const imgRegex = /<img[^>]*src=["']([^"']+)["'][^>]*>/g;
    let match;
    const seen = new Set();
    while ((match = imgRegex.exec(html)) !== null) {
      const src = match[1];
      if (!seen.has(src) && !src.includes('logo') && !src.includes('icon') && !src.includes('svg')) {
        seen.add(src);
        images.push(src);
      }
    }
  }
  
  return {
    id: docIds[currentIndex],
    title,
    text,
    images
  };
}

async function processNext() {
  if (currentIndex >= docIds.length) {
    console.log('=== 提取完成 ===');
    console.log('已提取 ' + results.length + ' 篇文档');
    console.log('');
    console.log('=== 开始导出数据 ===');
    
    // 输出完整JSON数据
    const dataStr = JSON.stringify(results, null, 2);
    console.log(dataStr);
    
    return;
  }
  
  const id = docIds[currentIndex];
  console.log('处理 ' + (currentIndex + 1) + '/' + docIds.length + ': ' + id);
  
  try {
    const url = 'https://account.lzstack.com/help/mall/guide?id=' + id + '&category=56';
    window.location.href = url;
    
    // 等待页面加载
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // 尝试提取
    const doc = extractCurrentDoc();
    if (doc.title || doc.text) {
      results.push(doc);
      console.log('  ✓ 成功: ' + doc.title);
    } else {
      console.log('  ✗ 跳过（无内容）: ' + id);
    }
  } catch (err) {
    console.log('  ✗ 错误: ' + err.message);
  }
  
  currentIndex++;
  setTimeout(processNext, 100);
}

// 开始提取
console.log('=== 批量提取 ' + docIds.length + ' 篇文档 ===');
processNext();
