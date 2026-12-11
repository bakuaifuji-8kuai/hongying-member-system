const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const OUTPUT_DIR = path.join(__dirname, 'help-output');
const IDS_FILE = path.join(OUTPUT_DIR, 'all-category-ids.json');

// 读取所有分类的ID
const categoryData = JSON.parse(fs.readFileSync(IDS_FILE, 'utf-8'));

// 提取单个文档内容
async function fetchDocContent(docId, categoryId) {
  return new Promise((resolve, reject) => {
    const url = `https://account.lzstack.com/help/mall/guide?id=${docId}&category=${categoryId}`;
    
    https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'text/html,application/xhtml+xml',
        'Cookie': ''  // 需要登录cookie
      }
    }, (response) => {
      let data = '';
      response.on('data', (chunk) => {
        data += chunk;
      });
      response.on('end', () => {
        // 从HTML中提取标题和内容
        const titleMatch = data.match(/<title>([^<]+)<\/title>/);
        const title = titleMatch ? titleMatch[1] : docId;
        
        // 提取meta description
        const descMatch = data.match(/<meta\s+name="description"\s+content="([^"]*)"/);
        const description = descMatch ? descMatch[1] : '';
        
        resolve({
          id: docId,
          title: title,
          url: url,
          description: description,
          rawHtml: data
        });
      });
    }).on('error', reject);
  });
}

// 处理所有分类
async function processAllCategories() {
  const allDocs = {};
  const batchSize = 3; // 每批处理3个
  
  for (const [catName, catInfo] of Object.entries(categoryData)) {
    console.log(`\n处理分类: ${catName} (${catInfo.ids.length}篇文档)`);
    allDocs[catName] = [];
    
    // 批量处理文档
    for (let i = 0; i < catInfo.ids.length; i += batchSize) {
      const batch = catInfo.ids.slice(i, i + batchSize);
      const promises = batch.map(id => 
        fetchDocContent(id, catInfo.id).catch(err => {
          console.error(`  错误: ${id} - ${err.message}`);
          return { id, title: id, error: err.message };
        })
      );
      
      const results = await Promise.all(promises);
      allDocs[catName].push(...results);
      console.log(`  已处理 ${Math.min(i + batchSize, catInfo.ids.length)}/${catInfo.ids.length}`);
      
      // 保存进度
      fs.writeFileSync(
        path.join(OUTPUT_DIR, `extracted-${catName}.json`),
        JSON.stringify(allDocs[catName], null, 2)
      );
    }
    
    console.log(`完成 ${catName}: ${allDocs[catName].length} 篇文档`);
  }
  
  // 保存汇总
  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'all-extracted-docs.json'),
    JSON.stringify(allDocs, null, 2)
  );
  
  console.log('\n所有分类处理完成！');
  return allDocs;
}

// 检查是否有有效的cookie
function checkAuth() {
  // 尝试直接获取一个文档
  return new Promise((resolve) => {
    https.get('https://account.lzstack.com/help/mall/guide?id=965&category=25', {
      headers: {
        'User-Agent': 'Mozilla/5.0'
      }
    }, (response) => {
      let data = '';
      response.on('data', (chunk) => data += chunk);
      response.on('end', () => {
        // 检查是否需要登录
        const needsLogin = data.includes('login') || data.includes('登录') || response.statusCode === 302;
        console.log(`认证状态: ${needsLogin ? '需要登录（无法直接API访问）' : '可能已登录'}`);
        console.log(`响应长度: ${data.length} bytes`);
        resolve(!needsLogin);
      });
    }).on('error', (err) => {
      console.log(`检查认证失败: ${err.message}`);
      resolve(false);
    });
  });
}

// 主函数
async function main() {
  console.log('开始提取文档内容...');
  console.log('分类数量:', Object.keys(categoryData).length);
  
  const isAuthed = await checkAuth();
  
  if (!isAuthed) {
    console.log('\n无法直接通过API访问（需要登录cookie）。');
    console.log('需要使用浏览器提取方案。');
    console.log('请使用浏览器批量提取文档内容。');
    return;
  }
  
  try {
    await processAllCategories();
    console.log('\n文档提取完成！');
  } catch (err) {
    console.error('处理失败:', err);
  }
}

main();
