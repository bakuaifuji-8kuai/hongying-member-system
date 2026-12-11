const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, PageBreak } = require('docx');

const OUTPUT_DIR = path.join(__dirname, 'help-output');

// 读取已提取的文档数据
function loadExistingDocs() {
  const allDocs = {};
  const files = [
    'batch-ops-extracted.json',
    'all-docs-final.json',
    'all-docs-combined.json',
    'all-docs-merged.json',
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

// 已知分类映射（基于已有文档的标题关键词）
function guessCategory(docId, title) {
  const mappings = {
    '商城': ['商城', '直播页面', '用户中心', '商城装修', '商城设置', '领券中心', '广告管理', '一键加社群', '积分抵现', '搜索规则', '搜索热词', '地址关键词', '进店规则', '商城信息', '商城色系', '商城导航', '商城页面', '弹窗广告'],
    '客户': ['客户', '会员', '积分', '积分营销', '完善资料有礼', '签到有礼', '客户管理', '客户标签', '客户群', '客户等级', '客户权益', '客户画像', '优惠券', '领券', '发券', '核销', '会员体系', '微信客服', '全员分销', '逛逛'],
    '商品': ['商品', '商品管理', '商品分类', '商品标签', '商品上下架', '商品导入', '商品规格', '商品属性', '库区码', '品牌', '单位', '条码'],
    '订单': ['订单', '订单管理', '订单详情', '退款', '退货', '发货', '物流', '配送', '售后', '订单查询'],
    '设置': ['设置', '系统设置', '商城设置', '基础设置', '消息通知', '权限', '角色', '菜单', '字典', '编码规则'],
    '数据': ['数据', '报表', '统计', '分析', '数据大屏', '数据导出', '经营分析', '销售报表', '会员报表'],
    '门店': ['门店', '门店管理', '门店信息', '门店装修', '门店员工', '门店库存'],
    '钱包': ['钱包', '余额', '充值', '退款', '钱包管理', '余额券', '优惠券包'],
    '营运': ['营运', '租借', '停车', '停车管理', '停车设置', '租借服务', '物品管理', '租借单'],
    '运营': ['运营', '营销', '活动', '促销', '秒杀', '拼团', '团购', '接龙', '问卷调查', '扫码领券', '邀请有礼', '微信客服', '全员分销']
  };
  
  if (!title) return null;
  
  for (const [catName, keywords] of Object.entries(mappings)) {
    for (const kw of keywords) {
      if (title.includes(kw)) {
        return catName;
      }
    }
  }
  
  return null;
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
      title: doc ? doc.title : `文档 ${id}`,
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
  
  const existingDocs = loadExistingDocs();
  console.log(`已加载 ${Object.keys(existingDocs).length} 篇已提取文档`);
  
  const categoryData = loadCategoryIds();
  console.log(`分类数量: ${Object.keys(categoryData).length}`);
  
  // 分析已有文档的分类归属
  const catStats = {};
  for (const [id, doc] of Object.entries(existingDocs)) {
    if (doc.title) {
      const cat = guessCategory(id, doc.title);
      if (cat) {
        catStats[cat] = catStats[cat] || [];
        catStats[cat].push(id);
      }
    }
  }
  console.log('\n已有文档分类归属:');
  for (const [cat, ids] of Object.entries(catStats)) {
    console.log(`  ${cat}: ${ids.length}篇`);
  }
  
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
