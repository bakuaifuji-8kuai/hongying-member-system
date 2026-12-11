// Browser bulk extraction - paste console or use browser_evaluate
// This script will extract content from ALL remaining docs

const batchIds = [
  '20251231','2025G','2025X','2025P','20250320',
  'UGC202503041510453','UGC202503041132389',
  'UGC202412051620123','UGC202412051533319','UGC202412051530036',
  '20241205','20240819','20240821','20240820',
  'UGC202408081102580','UGC202408071108599','UGC202408011025185',
  'UGC202407301850176','UGC202407301808041',
  '072303','072302','072301',
  'UGC202311161354108','UGC202311161041108',
  'UGC202311151732379','UGC202311151718317',
  'UGC202311141122281','UGC202311141058385',
  '9771',
  'UGC202307051527402','UGC202307051515424','UGC202307051502048',
  'UGC202307051455488','UGC202307051453008','UGC202307051451178','UGC202307051435305',
  '3048','8965','0837','0865','3411','312',
  '9731',
  'UGC202209081820047','UGC202208111754167','UGC202208111751174',
  '977','936','827',
  'UGC202207151200513',
  '423',
  'UGC202205131156511',
  '29379','0893','97263','23123','123666',
  '1008','1254','1212','129',
  '1005','1004','1003','1006','1002','12544','12455',
  'UGC202109031916364','0833','1001','123464','125685','12636','112546','1009','1010'
];

let currentIdx = 0;
let collected = JSON.parse(localStorage.getItem('op_batch_results') || '{}');

function extractCurrentPage() {
  const titleEl = document.querySelector('.title_index_3nSX5S') || document.querySelector('h1');
  const contentEl = document.querySelector('.w-e-text_index_RdJali');
  const title = titleEl ? titleEl.textContent.trim() : document.title.split('-')[0].trim();
  const text = contentEl ? contentEl.innerText : '';
  const html = contentEl ? contentEl.innerHTML : '';
  
  // Extract image URLs
  const imgRegex = /<img[^>]*src=["']([^"']+)["'][^>]*>/g;
  let match;
  const images = [];
  const seen = {};
  while ((match = imgRegex.exec(html)) !== null) {
    const src = match[1];
    if (!seen[src] && !src.includes('logo') && !src.includes('icon')) {
      seen[src] = true;
      images.push(src);
    }
  }
  
  return { title, text, html, images };
}

function processBatch() {
  if (currentIdx >= batchIds.length) {
    localStorage.setItem('op_batch_results', JSON.stringify(collected));
    return { status: 'done', totalCollected: Object.keys(collected).length };
  }
  
  const id = batchIds[currentIdx];
  const existing = collected[id];
  if (existing && existing.text && existing.text.length > 100) {
    currentIdx++;
    return { status: 'skip', id, title: existing.title, progress: currentIdx + '/' + batchIds.length };
  }
  
  const data = extractCurrentPage();
  collected[id] = { id, ...data };
  
  currentIdx++;
  
  // Save progress every 10 docs
  if (currentIdx % 10 === 0 || currentIdx === batchIds.length) {
    localStorage.setItem('op_batch_results', JSON.stringify(collected));
  }
  
  return {
    status: 'extracted',
    id,
    title: data.title,
    textLen: data.text.length,
    imgCount: data.images.length,
    progress: currentIdx + '/' + batchIds.length,
    totalCollected: Object.keys(collected).length
  };
}

// Execute one step
const result = processBatch();

// If this was the last one, we need final save
if (result.status === 'done') {
  localStorage.setItem('op_batch_results', JSON.stringify(collected));
}

// Return status for logging
if (result.status === 'extracted' || result.status === 'skip') {
  // Trigger navigation to next page after a delay
  const nextId = batchIds[currentIdx];
  if (nextId) {
    setTimeout(() => {
      window.location.href = 'https://account.lzstack.com/help/mall/guide?id=' + nextId + '&category=56';
    }, 500);
  }
}

return result;
