// 浏览器端批量提取脚本 - 在标签页中执行
// 将提取的数据保存到 localStorage，然后导出到文件

const EXTRACT_KEY = 'batch_extract_data_v2';
const PROGRESS_KEY = 'batch_extract_progress_v2';

// 初始化存储
const existing = JSON.parse(localStorage.getItem(EXTRACT_KEY) || '{}');
const progress = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');

// 获取当前页面的文档ID和分类
const urlParams = new URLSearchParams(location.search);
const docId = urlParams.get('id');
const category = urlParams.get('category');

if (docId && category) {
  // 提取当前页面内容
  const content = document.querySelector('.page-content-router');
  if (content) {
    const title = content.querySelector('h1')?.textContent?.trim() || document.title.replace(/-灵智数字化方案$/, '').trim();
    const text = content.innerText.trim();
    const images = Array.from(content.querySelectorAll('img'))
      .map(img => img.src)
      .filter(src => src && !src.includes('svg') && !src.includes('logo') && src.startsWith('http'));
    
    existing[docId] = {
      id: docId,
      category: category,
      title: title,
      text: text,
      images: images,
      url: location.href,
      extractedAt: new Date().toISOString()
    };
    
    progress[docId] = { status: 'done', title: title };
    
    localStorage.setItem(EXTRACT_KEY, JSON.stringify(existing));
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    
    console.log(`[EXTRACTED] ${title} (${images.length} images)`);
  } else {
    progress[docId] = { status: 'error', error: 'no content selector' };
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    console.log(`[ERROR] No .page-content-router found`);
  }
} else {
  console.log(`[SKIP] No doc ID found in URL`);
}

// 输出进度统计
const total = Object.keys(progress).length;
const done = Object.values(progress).filter(p => p.status === 'done').length;
const errors = Object.values(progress).filter(p => p.status === 'error').length;
console.log(`[PROGRESS] Total: ${total}, Done: ${done}, Errors: ${errors}`);

// 导出数据的函数
window.__exportData = function() {
  const data = JSON.parse(localStorage.getItem(EXTRACT_KEY) || '{}');
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'extracted-data.json';
  a.click();
  URL.revokeObjectURL(url);
  console.log(`[EXPORTED] ${Object.keys(data).length} documents exported`);
};

// 打印导出提示
console.log('[READY] Type __exportData() in console to download extracted data');
