// 这个脚本用于在浏览器控制台中执行，批量获取文档内容
// 使用方法：在浏览器控制台中粘贴执行

// 配置
const categories = [
  { name: '概况', id: 4 },
  { name: '功能更新', id: 76 },
  { name: '常见问题', id: 75 },
  { name: '操作指引', id: 116 },
  { name: '企微端功能', id: 73 },
  { name: '商城', id: 23 },
  { name: '客户', id: 25 },
  { name: '商品', id: 26 },
  { name: '营运', id: 118 },
  { name: '订单', id: 27 },
  { name: '运营', id: 56 },
  { name: '数据', id: 57 },
  { name: '门店', id: 24 },
  { name: '设置', id: 28 },
  { name: '钱包', id: 111 },
  { name: '资金', id: 115 },
  { name: '超市', id: 87 }
];

// 存储所有数据
const allData = {
  categories: [],
  documents: []
};

// 获取当前页面的文档列表
async function getCurrentPageDocs() {
  const items = document.querySelectorAll('.ant-list-item');
  const docs = [];
  items.forEach(item => {
    const id = item.getAttribute('data-value-id');
    const titleEl = item.querySelector('.listTitle_index_rYCAXv');
    const dateEl = item.querySelector('.date_index_3vc_P5');
    if (id) {
      docs.push({
        id,
        title: titleEl ? titleEl.textContent.trim() : '',
        date: dateEl ? dateEl.textContent.trim() : ''
      });
    }
  });
  return docs;
}

// 获取当前页面总数
function getTotalCount() {
  const totalEl = document.querySelector('.ant-pagination-total-text');
  if (totalEl) {
    const match = totalEl.textContent.match(/共\s*(\d+)\s*条/);
    return match ? parseInt(match[1]) : 0;
  }
  return 0;
}

// 获取每页显示数量
function getPageSize() {
  return 10; // 默认10条/页
}

// 访问文档详情页并提取内容
async function getDocContent(docId) {
  try {
    const url = `https://account.lzstack.com/help/mall/guide?id=${docId}`;
    
    // 使用fetch获取页面
    const response = await fetch(url);
    const html = await response.text();
    
    // 解析HTML
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    
    // 提取标题
    const title = doc.querySelector('.title_index_3nSX5S')?.textContent.trim() || '';
    
    // 提取日期
    const date = doc.querySelector('.date_index_1jUuyx')?.textContent.trim() || '';
    
    // 提取内容区域
    const contentEl = doc.querySelector('.content_index_2Avvuc');
    let content = '';
    let images = [];
    
    if (contentEl) {
      // 获取文本内容
      content = contentEl.innerText.trim();
      
      // 获取图片URL
      contentEl.querySelectorAll('img').forEach(img => {
        const src = img.src || img.getAttribute('data-src') || '';
        if (src && src.startsWith('http')) {
          images.push(src);
        }
      });
    }
    
    return { id: docId, title, date, content, images };
  } catch (error) {
    console.error('获取文档失败:', docId, error);
    return null;
  }
}

// 主程序
async function main() {
  console.log('开始获取文档数据...');
  
  // 由于SPA限制，我们需要在浏览器中手动执行以下步骤：
  // 1. 导航到每个分类
  // 2. 获取文档列表
  // 3. 逐个访问文档详情
  
  console.log('请手动执行以下步骤：');
  console.log('1. 切换到不同分类');
  console.log('2. 收集文档ID列表');
  console.log('3. 批量获取文档内容');
  
  // 导出当前收集的数据
  window.__allData = allData;
  
  return '脚本已就绪，请按步骤执行';
}

// 辅助函数：导出数据为JSON
function exportData() {
  const json = JSON.stringify(allData, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'help-docs-data.json';
  a.click();
  URL.revokeObjectURL(url);
}

// 添加到window
window.__getCurrentPageDocs = getCurrentPageDocs;
window.__getTotalCount = getTotalCount;
window.__getDocContent = getDocContent;
window.__exportData = exportData;

console.log('工具已加载，请使用以下函数：');
console.log('- __getCurrentPageDocs()：获取当前页文档列表');
console.log('- __getTotalCount()：获取当前分类文档总数');
console.log('- __getDocContent(docId)：获取文档详情');
console.log('- __exportData()：导出数据');
