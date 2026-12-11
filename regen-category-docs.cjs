const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, PageBreak } = require('docx');

const OUTPUT_DIR = path.join(__dirname, 'help-output');

// 读取已提取的文档内容
function loadExtractedDocs() {
  const allDocs = {};
  const files = [
    'batch-ops-extracted.json',
    'all-docs-final.json',
    'all-docs-combined.json',
    'all-docs-merged.json',
    'extracted-from-browser.json',
  ];
  
  for (const file of files) {
    const filePath = path.join(OUTPUT_DIR, file);
    if (fs.existsSync(filePath)) {
      try {
        const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        for (const [id, doc] of Object.entries(data)) {
          if (!allDocs[id]) {
            allDocs[id] = { ...doc, sourceFile: file };
          }
        }
      } catch (e) {
        console.error(`Error loading ${file}:`, e.message);
      }
    }
  }
  return allDocs;
}

// 读取分类ID数据
function loadCategoryIds() {
  const filePath = path.join(OUTPUT_DIR, 'all-category-ids.json');
  if (fs.existsSync(filePath)) {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  }
  return {};
}

// 生成单个分类的Word文档
async function generateCategoryDoc(catName, catInfo, existingDocs) {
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
  
  // 构建文档列表
  const docList = catInfo.ids.map(id => {
    const doc = existingDocs[id];
    return {
      id: id,
      title: doc ? (doc.title || `文档 ${id}`) : `文档 ${id}`,
      hasContent: !!(doc && doc.text && doc.text.length > 50),
      doc: doc
    };
  });
  
  // 添加目录项
  for (let i = 0; i < docList.length; i++) {
    const doc = docList[i];
    children.push(new Paragraph({
      children: [new TextRun({ 
        text: `${i + 1}. ${doc.title}`, 
        size: 24, 
        font: '微软雅黑',
        color: doc.hasContent ? '000000' : '888888'
      })],
      spacing: { before: 100 }
    }));
  }
  
  children.push(new Paragraph({ children: [new PageBreak()] }));
  
  // 文档内容
  children.push(new Paragraph({
    children: [new TextRun({ text: '文档内容', heading: HeadingLevel.HEADING_1, bold: true, size: 36, font: '微软雅黑' })],
    spacing: { before: 2000, after: 1000 }
  }));
  
  for (let i = 0; i < docList.length; i++) {
    const doc = docList[i];
    
    children.push(new Paragraph({
      children: [new TextRun({ text: doc.title, heading: HeadingLevel.HEADING_2, bold: true, size: 32, font: '微软雅黑' })],
      spacing: { before: 1000, after: 500 }
    }));
    
    children.push(new Paragraph({
      children: [new TextRun({ text: `文档ID: ${doc.id}`, size: 20, font: '微软雅黑', color: '888888' })],
      spacing: { before: 100 }
    }));
    
    if (doc.hasContent && doc.doc.text) {
      // 有内容 - 添加文本
      const paragraphs = doc.doc.text.split('\n');
      for (const para of paragraphs) {
        if (para.trim()) {
          children.push(new Paragraph({
            children: [new TextRun({ text: para.trim(), size: 24, font: '微软雅黑' })],
            spacing: { before: 50 }
          }));
        }
      }
      
      if (doc.doc.images && doc.doc.images.length > 0) {
        children.push(new Paragraph({
          children: [new TextRun({ text: `文档包含 ${doc.doc.images.length} 张图片`, size: 20, font: '微软雅黑', color: '888888' })],
          spacing: { before: 200 }
        }));
      }
      
      if (doc.doc.url) {
        children.push(new Paragraph({
          children: [new TextRun({ text: `原文链接：${doc.doc.url}`, size: 20, font: '微软雅黑', color: '0000FF' })],
          spacing: { before: 200 }
        }));
      }
    } else {
      // 无内容 - 添加链接
      children.push(new Paragraph({
        children: [new TextRun({ text: '（暂无详细内容，请访问原文链接查看）', size: 24, font: '微软雅黑', color: '888888' })],
        spacing: { before: 200 }
      }));
      
      children.push(new Paragraph({
        children: [new TextRun({ 
          text: `https://account.lzstack.com/help/mall/guide?id=${doc.id}&category=${catInfo.id}`, 
          size: 24, 
          font: '微软雅黑', 
          color: '0000FF' 
        })],
        spacing: { before: 100 }
      }));
    }
    
    children.push(new Paragraph({ children: [new PageBreak()] }));
  }
  
  const doc = new Document({ sections: [{ children }] });
  const buffer = await Packer.toBuffer(doc);
  
  const outputFile = path.join(OUTPUT_DIR, `${catName}分类操作手册.docx`);
  fs.writeFileSync(outputFile, buffer);
  
  const hasContentCount = docList.filter(d => d.hasContent).length;
  console.log(`生成: ${catName}分类操作手册.docx (${(buffer.length / 1024).toFixed(2)} KB, ${docList.length}篇文档, ${hasContentCount}篇有内容)`);
}

// 主函数
async function main() {
  console.log('开始生成各分类操作手册...');
  
  const existingDocs = loadExtractedDocs();
  console.log(`已加载 ${Object.keys(existingDocs).length} 篇已提取文档`);
  
  const categoryData = loadCategoryIds();
  console.log(`分类数量: ${Object.keys(categoryData).length}`);
  
  console.log('\n开始生成文档...');
  for (const [catName, catInfo] of Object.entries(categoryData)) {
    try {
      await generateCategoryDoc(catName, catInfo, existingDocs);
    } catch (err) {
      console.error(`生成 ${catName} 文档失败:`, err.message);
    }
  }
  
  console.log('\n所有分类文档生成完成！');
}

main().catch(console.error);
