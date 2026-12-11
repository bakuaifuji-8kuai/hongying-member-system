// Script to extract all 105 doc IDs across 11 pages
// Run in browser console

async function extractAllIds() {
  const all = [];
  const seenIds = new Set();
  
  // Get current page items
  const getItems = () => {
    const items = document.querySelectorAll('.ant-list-item');
    return Array.from(items).map(item => ({
      id: item.getAttribute('data-value-id'),
      title: item.querySelector('.listTitle_index_rYCAXv')?.textContent?.trim(),
      date: item.querySelector('.date_index_3vc_P5')?.textContent?.trim()
    })).filter(r => r.id && !seenIds.has(r.id));
  };
  
  // Process current page
  let newItems = getItems();
  newItems.forEach(r => { seenIds.add(r.id); all.push(r); });
  console.log(`Page 1: got ${newItems.length}, total ${all.length}`);
  
  // Navigate through pages 2-11
  for (let page = 2; page <= 11; page++) {
    // Click on page number
    const pages = document.querySelectorAll('.ant-pagination-item');
    let clicked = false;
    for (const p of pages) {
      if (p.textContent?.trim() === String(page)) {
        p.click();
        clicked = true;
        break;
      }
    }
    if (!clicked) {
      // Click the next button
      const nextBtn = document.querySelector('.ant-pagination-next');
      if (nextBtn && !nextBtn.classList.contains('ant-pagination-disabled')) {
        nextBtn.click();
      } else {
        console.log('Cannot go to page', page);
        break;
      }
    }
    
    // Wait for page load
    await new Promise(r => setTimeout(r, 1500));
    
    newItems = getItems();
    newItems.forEach(r => { seenIds.add(r.id); all.push(r); });
    console.log(`Page ${page}: got ${newItems.length}, total ${all.length}`);
  }
  
  return all;
}
