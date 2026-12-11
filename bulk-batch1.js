// Bulk extraction script - smaller batch (first 20)
const ids = "20251231,2025G,2025X,2025P,20250320,UGC202503041510453,UGC202503041132389,UGC202412051620123,UGC202412051533319,UGC202412051530036,20241205,20240819,20240821,20240820,UGC202408081102580,UGC202408071108599,UGC202408011025185,UGC202407301850176,UGC202407301808041,072303".split(',');

let idx = 0;
const results = {};

function extract() {
  const titleEl = document.querySelector('.title_index_3nSX5S') || document.querySelector('h1');
  const contentEl = document.querySelector('.w-e-text_index_RdJali');
  const title = titleEl ? titleEl.textContent.trim() : '';
  const text = contentEl ? contentEl.innerText : '';
  const html = contentEl ? contentEl.innerHTML : '';
  const imgRegex = /<img[^>]*src=["']([^"']+)["'][^>]*>/g;
  let match;
  const images = [];
  const seen = {};
  while ((match = imgRegex.exec(html)) !== null) {
    const src = match[1];
    if (!seen[src] && !src.includes('logo') && !src.includes('icon') && !src.includes('svg')) {
      seen[src] = true;
      images.push(src);
    }
  }
  return { title, text, images };
}

function processNext() {
  if (idx >= ids.length) {
    const all = JSON.parse(localStorage.getItem('op_bulk_results') || '{}');
    Object.assign(all, results);
    localStorage.setItem('op_bulk_results', JSON.stringify(all));
    console.log('BATCH 1 DONE! Extracted ' + Object.keys(results).length + ' docs. Total: ' + Object.keys(all).length);
    return;
  }
  
  const id = ids[idx];
  idx++;
  console.log('Processing ' + idx + '/' + ids.length + ': ' + id);
  
  const check = () => {
    const titleEl = document.querySelector('.title_index_3nSX5S') || document.querySelector('h1');
    if (titleEl && titleEl.textContent.trim()) {
      const data = extract();
      results[id] = { id: id, ...data };
      console.log('  OK: ' + data.title + ' (text:' + data.text.length + ', imgs:' + data.images.length + ')');
      
      processNext();
    } else {
      setTimeout(check, 300);
    }
  };
  
  setTimeout(() => {
    check();
  }, 500);
  
  window.location.href = 'https://account.lzstack.com/help/mall/guide?id=' + id + '&category=56';
}

console.log('Starting batch 1 (' + ids.length + ' docs)...');
processNext();
