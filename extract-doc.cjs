// Extract a single doc's text and images from the browser's window object
// Usage: run in browser console, then copy output to save as JSON file
// This script is meant to be evaluated via browser_evaluate

function extractDoc() {
  const titleEl = document.querySelector('h1') || document.querySelector('.title_index_3nSX5S');
  const contentEl = document.querySelector('.w-e-text_index_RdJali');
  const title = titleEl?.textContent?.trim() || '';
  if (!contentEl) return { error: 'No content element', title };
  const text = contentEl.innerText;
  const html = contentEl.innerHTML;
  const imgRegex = /<img[^>]*src=["']([^"']+)["'][^>]*>/g;
  let match;
  const seen = new Set();
  const images = [];
  while ((match = imgRegex.exec(html)) !== null) {
    const src = match[1];
    if (!seen.has(src) && !src.includes('logo') && !src.includes('icon') && !src.includes('svg')) {
      seen.add(src);
      images.push(src);
    }
  }
  return { title, text, images, url: window.location.href };
}
