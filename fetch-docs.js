const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs-extra');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, ImageRun, Table, TableRow, TableCell, BorderStyle, AlignmentType } = require('docx');

// 分类配置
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

const BASE_URL = 'https://account.lzstack.com';
const OUTPUT_DIR = path.join(__dirname, 'output');
const OUTPUT_FILE = path.join(OUTPUT_DIR, '泓盈智慧零售系统_操作手册.docx');

// 请求配置
const axiosConfig = {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8'
  },
  timeout: 30000
};

// 延时函数
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// 获取分类下的所有文档列表（处理分页）
async function getCategoryDocs(categoryId) {
  const docs = [];
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    try {
      const url = `${BASE_URL}/help/mall/guide-list?category=${categoryId}&guide=2&page=${page}`;
      console.log(`  获取列表: ${url}`);
      const response = await axios.get(url, axiosConfig);
      const $ = cheerio.load(response.data);

      // 查找所有文档链接
      $('.listitem').each((i, el) => {
        const text = $(el).text().trim();
        const link = $(el).find('a').attr('href') || '';
        
        // 尝试从页面中提取文档ID
        const docIdMatch = response.data.match(/guide\?id=([^&"]+)/g);
        if (docIdMatch) {
          docIdMatch.forEach(match => {
            const id = match.replace('guide?id=', '');
            const title = text.replace(/\d{4}-\d{2}-\d{2}.*$/, '').trim();
            if (title && !docs.find(d => d.id === id)) {
              docs.push({ id, title, url: `${BASE_URL}/help/mall/guide?id=${id}` });
            }
          });
        }
      });

      // 检查是否有下一页
      const nextBtn = $('.next');
      if (nextBtn.length && !nextBtn.hasClass('disabled')) {
        page++;
        await sleep(500);
      } else {
        hasMore = false;
      }

      if (page > 20) { // 安全限制
        hasMore = false;
      }
    } catch (error) {
      console.error(`  获取分类 ${categoryId} 第${page}页失败:`, error.message);
      hasMore = false;
    }
  }

  return docs;
}

// 获取文档详情
async function getDocDetail(docUrl) {
  try {
    console.log(`  获取文档: ${docUrl}`);
    const response = await axios.get(docUrl, axiosConfig);
    const $ = cheerio.load(response.data);

    const result = {
      title: '',
      content: '',
      images: []
    };

    // 获取标题
    result.title = $('h1').first().text().trim() || $('.doc-title').text().trim() || '未知标题';

    // 获取内容区域
    const contentArea = $('.doc-content, .content, article, .markdown-body').first();
    if (contentArea.length) {
      result.content = contentArea.html();
      
      // 提取图片
      contentArea.find('img').each((i, el) => {
        const src = $(el).attr('src') || $(el).attr('data-src') || '';
        if (src) {
          const fullSrc = src.startsWith('http') ? src : `${BASE_URL}${src.startsWith('/') ? '' : '/'}${src}`;
          result.images.push(fullSrc);
        }
      });
    } else {
      // 尝试其他选择器
      const mainContent = $('main, .main, #content, .article').first();
      if (mainContent.length) {
        result.content = mainContent.html();
        mainContent.find('img').each((i, el) => {
          const src = $(el).attr('src') || $(el).attr('data-src') || '';
          if (src) {
            const fullSrc = src.startsWith('http') ? src : `${BASE_URL}${src.startsWith('/') ? '' : '/'}${src}`;
            result.images.push(fullSrc);
          }
        });
      }
    }

    return result;
  } catch (error) {
    console.error(`  获取文档失败 ${docUrl}:`, error.message);
    return null;
  }
}

// 下载图片并转换为base64
async function downloadImageAsBase64(imageUrl) {
  try {
    const response = await axios.get(imageUrl, {
      ...axiosConfig,
      responseType: 'arraybuffer'
    });
    const base64 = Buffer.from(response.data).toString('base64');
    const contentType = response.headers['content-type'] || 'image/png';
    return { base64, contentType };
  } catch (error) {
    console.error(`  下载图片失败 ${imageUrl}:`, error.message);
    return null;
  }
}

// 将HTML内容转换为Word文档段落
async function htmlToWordParagraphs(html, images) {
  const paragraphs = [];
  const $ = cheerio.load(html);

  // 处理标题
  $('h1, h2, h3, h4, h5, h6').each((i, el) => {
    const level = parseInt(el.tagName.substring(1));
    const text = $(el).text().trim();
    if (text) {
      paragraphs.push(new Paragraph({
        children: [new TextRun({ text, bold: level <= 2, size: level === 1 ? 32 : level === 2 ? 28 : 24 })],
        heading: level <= 2 ? (level === 1 ? HeadingLevel.HEADING_1 : HeadingLevel.HEADING_2) : undefined,
        spacing: { before: 200, after: 100 }
      }));
    }
  });

  // 处理段落
  $('p').each((i, el) => {
    const text = $(el).text().trim();
    if (text && !$(el).find('img').length) {
      paragraphs.push(new Paragraph({
        children: [new TextRun({ text })],
        spacing: { after: 100 }
      }));
    }
  });

  // 处理列表
  $('ul, ol').each((listIdx, listEl) => {
    $(listEl).find('li').each((liIdx, liEl) => {
      const text = $(liEl).text().trim();
      if (text) {
        const isOrdered = listEl.tagName === 'ol';
        paragraphs.push(new Paragraph({
          children: [new TextRun({ text: `${isOrdered ? (liIdx + 1) + '. ' : '• '}${text}` })],
          spacing: { after: 50 },
          indent: { left: 360 }
        }));
      }
    });
  });

  // 处理图片
  $('img').each(async (i, el) => {
    const src = $(el).attr('src') || $(el).attr('data-src') || '';
    if (src) {
      const fullSrc = src.startsWith('http') ? src : `${BASE_URL}${src.startsWith('/') ? '' : '/'}${src}`;
      const imgData = await downloadImageAsBase64(fullSrc);
      if (imgData) {
        paragraphs.push(new Paragraph({
          children: [new ImageRun({
            data: Buffer.from(imgData.base64, 'base64'),
            transformation: { width: 500, height: 300 }
          })],
          alignment: AlignmentType.CENTER,
          spacing: { before: 100, after: 100 }
        }));
      }
    }
  });

  // 处理表格
  $('table').each((tableIdx, tableEl) => {
    const rows = [];
    $(tableEl).find('tr').each((rowIdx, rowEl) => {
      const cells = [];
      $(rowEl).find('td, th').each((cellIdx, cellEl) => {
        cells.push(new TableCell({
          children: [new Paragraph({
            children: [new TextRun({ text: $(cellEl).text().trim() })]
          })]
        }));
      });
      rows.push(new TableRow({ children: cells }));
    });
    paragraphs.push(new Table({ rows }));
  });

  // 处理剩余文本（不在以上元素中的）
  // 简化处理，添加所有文本
  const remainingText = $.text().trim();
  if (remainingText && paragraphs.length === 0) {
    paragraphs.push(new Paragraph({
      children: [new TextRun({ text: remainingText })],
      spacing: { after: 100 }
    }));
  }

  return paragraphs;
}

// 主函数
async function main() {
  console.log('开始生成泓盈智慧零售系统操作手册...');
  console.log('='.repeat(50));

  // 创建输出目录
  await fs.ensureDir(OUTPUT_DIR);

  const allParagraphs = [];

  // 添加封面
  allParagraphs.push(new Paragraph({
    children: [new TextRun({ text: '泓盈智慧零售系统', bold: true, size: 48, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 }
  }));
  allParagraphs.push(new Paragraph({
    children: [new TextRun({ text: '操作手册', bold: true, size: 36, font: '微软雅黑' })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 400 }
  }));
  allParagraphs.push(new Paragraph({
    children: [new TextRun({ text: `生成日期：${new Date().toLocaleDateString('zh-CN')}`, size: 24 })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 }
  }));

  // 遍历每个分类
  for (let catIdx = 0; catIdx < categories.length; catIdx++) {
    const cat = categories[catIdx];
    console.log(`\n【${catIdx + 1}/${categories.length}】处理分类: ${cat.name} (ID: ${cat.id})`);

    // 添加分类标题
    allParagraphs.push(new Paragraph({
      children: [new TextRun({ text: cat.name, bold: true, size: 36, font: '微软雅黑' })],
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 400, after: 200 }
    }));

    // 获取文档列表
    const docs = await getCategoryDocs(cat.id);
    console.log(`  找到 ${docs.length} 篇文档`);

    // 遍历每篇文档
    for (let docIdx = 0; docIdx < docs.length; docIdx++) {
      const doc = docs[docIdx];
      console.log(`  【${docIdx + 1}/${docs.length}】处理: ${doc.title}`);

      // 获取文档详情
      const detail = await getDocDetail(doc.url);
      if (!detail) continue;

      // 添加文档标题
      allParagraphs.push(new Paragraph({
        children: [new TextRun({ text: detail.title || doc.title, bold: true, size: 28 })],
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 300, after: 150 }
      }));

      // 转换并添加内容
      if (detail.content) {
        const docParagraphs = await htmlToWordParagraphs(detail.content, detail.images);
        allParagraphs.push(...docParagraphs);
      }

      allParagraphs.push(new Paragraph({ children: [] })); // 空行分隔

      // 延时避免请求过快
      await sleep(300);
    }
  }

  console.log('\n' + '='.repeat(50));
  console.log('生成Word文档...');

  // 创建文档
  const doc = new Document({
    sections: [{
      properties: {
        page: {
          margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 }
        }
      },
      children: allParagraphs
    }]
  });

  // 保存文档
  const buffer = await Packer.toBuffer(doc);
  await fs.writeFile(OUTPUT_FILE, buffer);

  console.log(`\n完成！文档已保存至: ${OUTPUT_FILE}`);
  console.log(`文件大小: ${(buffer.length / 1024 / 1024).toFixed(2)} MB`);
}

// 运行主函数
main().catch(console.error);
