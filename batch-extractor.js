// Browser batch extractor - run in browser console
// This will extract ALL remaining docs by navigating through them

const docIds = [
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

// Extract current page content
function extract() {
  const titleEl = document.querySelector('.title_index_3nSX5S') || document.querySelector('h1');
  const contentEl = document.querySelector('.w-e-text_index_RdJali');
  const title = titleEl ? titleEl.textContent.trim() : document.title.split('-')[0].trim();
  const text = contentEl ? contentEl.innerText : '';
  const html = contentEl ? contentEl.innerHTML : '';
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

// Get progress
function getProgress() {
  const saved = JSON.parse(localStorage.getItem('op_final_results') || '{}');
  const idx = parseInt(localStorage.getItem('op_final_idx') || '0');
  return { savedCount: Object.keys(saved).length, idx, total: docIds.length };
}

// Save current page and go to next
function saveAndNext() {
  const saved = JSON.parse(localStorage.getItem('op_final_results') || '{}');
  const idx = parseInt(localStorage.getItem('op_final_idx') || '0');
  
  if (idx >= docIds.length) {
    return { done: true, total: Object.keys(saved).length };
  }
  
  const id = docIds[idx];
  const data = extract();
  saved[id] = { id, ...data };
  
  localStorage.setItem('op_final_results', JSON.stringify(saved));
  const nextIdx = idx + 1;
  localStorage.setItem('op_final_idx', nextIdx.toString());
  
  console.log(`[${nextIdx}/${docIds.length}] ${id}: ${data.title} (text:${data.text.length}, imgs:${data.images.length})`);
  
  if (nextIdx < docIds.length) {
    window.location.href = `https://account.lzstack.com/help/mall/guide?id=${docIds[nextIdx]}&category=56`;
  }
  
  return { savedCount: Object.keys(saved).length, idx: nextIdx, total: docIds.length };
}

// Get all saved results
function getAllResults() {
  return JSON.parse(localStorage.getItem('op_final_results') || '{}');
}

// Download results as JSON file
function downloadResults() {
  const results = getAllResults();
  const blob = new Blob([JSON.stringify(results, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'op-results.json';
  a.click();
  URL.revokeObjectURL(url);
  console.log('Downloaded op-results.json');
}

// Check progress first
getProgress();
