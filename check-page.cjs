const https = require('https');

const url = process.argv[2] || 'https://account.lzstack.com/help/mall/guide?id=UGC202402011152140&category=25';

https.get(url, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    console.log('Content-Type:', res.headers['content-type']);
    console.log('Length:', data.length);
    
    if (data.includes('积分营销')) {
      console.log('FOUND content in HTML!');
      const imgRegex = /<img[^>]+src=["']([^"']+)["']/g;
      let match;
      const imgs = [];
      while ((match = imgRegex.exec(data)) !== null) {
        imgs.push(match[1]);
      }
      console.log('Image tags:', imgs.length);
      imgs.slice(0, 10).forEach(i => console.log(' ', i.substring(0, 200)));
      
      // Also look for the main content
      const contentMatch = data.match(/<div class="page-content-router"[^>]*>([\s\S]*?)<\/div>/);
      if (contentMatch) {
        console.log('\nContent div found! Length:', contentMatch[1].length);
      }
    } else {
      console.log('No meaningful content - likely JS-rendered app');
      console.log('First 500 chars:', data.substring(0, 500));
    }
  });
}).on('error', (e) => console.log('Error:', e.message));