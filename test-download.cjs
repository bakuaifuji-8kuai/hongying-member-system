const https = require('https');
const fs = require('fs');

const url = process.argv[2] || 'https://saas-ds-1300935209.cos.ap-guangzhou.myqcloud.com/common/20210927/59f84141cebd483e8d850ad37ebfd5a7.png';
const outputPath = process.argv[3] || './test-img.png';

https.get(url, (res) => {
  console.log('Status:', res.statusCode);
  console.log('Content-Type:', res.headers['content-type']);
  console.log('Content-Length:', res.headers['content-length']);
  
  if (res.statusCode === 200) {
    const file = fs.createWriteStream(outputPath);
    res.pipe(file);
    file.on('finish', () => {
      file.close();
      const stat = fs.statSync(outputPath);
      console.log('Downloaded:', outputPath, 'Size:', stat.size, 'bytes');
    });
  } else {
    console.log('Failed to download');
    let data = '';
    res.on('data', chunk => data += chunk);
    console.log('Response:', data.substring(0, 200));
  }
}).on('error', (e) => console.log('Error:', e.message));