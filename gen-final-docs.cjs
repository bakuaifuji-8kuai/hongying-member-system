// 按分类生成完整的Word文档
// 使用方式：node gen-final-docs.cjs

const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, PageBreak } = require('docx');

const OUTPUT_DIR = path.join(__dirname, 'help-output');

// 读取分类ID数据
function loadCategoryData() {
  const filePath = path.join(OUTPUT_DIR, 'all-category-ids.json');
  if (fs.existsSync(filePath)) {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  }
  return {};
}

// 加载已提取的文档
function loadExtracted() {
  const filePath = path.join(OUTPUT_DIR, 'extracted-from-browser.json');
  if (fs.existsSync(filePath)) {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  }
  return {};
}

// 清理标题
function cleanTitle(title) {
  return title.replace(/-灵智数字化方案$/g, '').trim();
}

// 生成单个分类的Word文档
async function generateCategoryDoc(catName, catInfo, extracted) {
  const children = [];
  
  // 封面
  children.push(new Paragraph({
    children: [new TextRun({ text: `${catName}分类操作手册`, bold: true, size: 44, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 4000 }
  }));
  children.push(new Paragraph({
    children: [new TextRun({ text: `文档数量：${catInfo.ids.length}篇`, size: 24, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 1000 }
  }));
  
  // 统计有内容的文档数
  let hasContentCount = 0;
  catInfo.ids.forEach(id => {
    if (extracted[id] && extracted[id].text && extracted[id].text.length > 50) {
      hasContentCount++;
    }
  });
  
  children.push(new Paragraph({
    children: [new TextRun({ text: `已提取内容：${hasContentCount}篇`, size: 24, font: '微软雅黑', color: '0066CC' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 500 }
  }));
  children.push(new Paragraph({
    children: [new TextRun({ text: `生成时间：${new Date().toLocaleDateString('zh-CN')}`, size: 24, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 500 }
  }));
  children.push(new Paragraph({ children: [new PageBreak()] }));
  
  // 目录
  children.push(new Paragraph({
    children: [new TextRun({ text: '目录', bold: true, size: 36, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 2000 }
  }));
  
  // 添加目录项
  for (let i = 0; i < catInfo.ids.length; i++) {
    const id = catInfo.ids[i];
    const doc = extracted[id];
    let title;
    let hasContent = false;
    
    if (doc) {
      title = cleanTitle(doc.title) || `文档 ${id}`;
      hasContent = !!(doc.text && doc.text.length > 50);
    } else {
      title = `文档 ${id}`;
    }
    
    children.push(new Paragraph({
      children: [new TextRun({ 
        text: `${i + 1}. ${title}`, 
        size: 24, 
        font: '微软雅黑',
        color: hasContent ? '000000' : '888888'
      })],
      spacing: { before: 100 }
    }));
  }
  
  children.push(new Paragraph({ children: [new PageBreak()] }));
  
  // 文档内容
  children.push(new Paragraph({
    children: [new TextRun({ text: '文档内容', bold: true, size: 36, font: '微软雅黑' })],
    spacing: { before: 2000, after: 1000 }
  }));
  
  for (let i = 0; i < catInfo.ids.length; i++) {
    const id = catInfo.ids[i];
    const doc = extracted[id];
    let title;
    
    if (doc) {
      title = cleanTitle(doc.title) || `文档 ${id}`;
    } else {
      title = `文档 ${id}`;
    }
    
    // 添加文档标题
    children.push(new Paragraph({
      children: [new TextRun({ text: title, bold: true, size: 32, font: '微软雅黑' })],
      spacing: { before: 1000, after: 500 }
    }));
    
    // 添加文档ID
    children.push(new Paragraph({
      children: [new TextRun({ text: `文档ID: ${id}`, size: 20, font: '微软雅黑', color: '888888' })],
      spacing: { before: 100 }
    }));
    
    // 添加原文链接
    children.push(new Paragraph({
      children: [new TextRun({ 
        text: `原文链接：https://account.lzstack.com/help/mall/guide?id=${id}&category=${catInfo.id}`, 
        size: 20, 
        font: '微软雅黑',
        color: '0000FF'
      })],
      spacing: { before: 100 }
    }));
    
    // 添加文档内容
    if (doc && doc.text && doc.text.length > 50) {
      // 有内容 - 添加文本
      const paragraphs = doc.text.split('\n');
      for (const para of paragraphs) {
        if (para.trim()) {
          children.push(new Paragraph({
            children: [new TextRun({ text: para.trim(), size: 24, font: '微软雅黑' })],
            spacing: { before: 50 }
          }));
        }
      }
      
      if (doc.images && doc.images.length > 0) {
        children.push(new Paragraph({
          children: [new TextRun({ text: `文档包含 ${doc.images.length} 张图片（原文查看）`, size: 20, font: '微软雅黑', color: '888888' })],
          spacing: { before: 200 }
        }));
      }
    } else {
      // 无内容 - 添加提示
      children.push(new Paragraph({
        children: [new TextRun({ text: '（暂无详细内容，请访问原文链接查看）', size: 24, font: '微软雅黑', color: '888888' })],
        spacing: { before: 200 }
      }));
    }
    
    children.push(new Paragraph({ children: [new PageBreak()] }));
  }
  
  const doc = new Document({ sections: [{ children }] });
  const buffer = await Packer.toBuffer(doc);
  
  const outputFile = path.join(OUTPUT_DIR, `${catName}分类操作手册.docx`);
  fs.writeFileSync(outputFile, buffer);
  
  console.log(`生成: ${catName}分类操作手册.docx (${(buffer.length / 1024).toFixed(2)} KB, ${catInfo.ids.length}篇文档, ${hasContentCount}篇有内容)`);
}

// 主函数
async function main() {
  console.log('开始生成各分类操作手册...');
  
  const categoryData = loadCategoryData();
  const extracted = loadExtracted();
  
  console.log(`已加载 ${Object.keys(extracted).length} 篇已提取文档`);
  console.log(`分类数量: ${Object.keys(categoryData).length}`);
  
  console.log('\n开始生成文档...');
  for (const [catName, catInfo] of Object.entries(categoryData)) {
    try {
      await generateCategoryDoc(catName, catInfo, extracted);
    } catch (err) {
      console.error(`生成 ${catName} 文档失败:`, err.message);
    }
  }
  
  console.log('\n所有分类文档生成完成！');
}

main().catch(console.error);
