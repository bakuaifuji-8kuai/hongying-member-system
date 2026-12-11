// Extract PDF text using pdfjs-dist
const fs = require('fs');
const path = require('path');

async function extract() {
  const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');
  
  const pdfPath = path.join('d:\\泓盈会员系统正式', '《长财评综〔2023〕12号长沙市财政评审中心政府投资信息化项目评审指南》.pdf');
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  
  const doc = await pdfjsLib.getDocument({ data }).promise;
  console.log(`Total pages: ${doc.numPages}`);
  
  let allText = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    const text = content.items.map(item => item.str).join(' ');
    allText.push(`\n===== PAGE ${i} =====\n${text}`);
  }
  
  const outPath = path.join('d:\\泓盈会员系统正式', '_guide_text.txt');
  fs.writeFileSync(outPath, allText.join('\n'), 'utf-8');
  console.log(`Extracted to ${outPath}`);
}

extract().catch(e => console.error(e));
