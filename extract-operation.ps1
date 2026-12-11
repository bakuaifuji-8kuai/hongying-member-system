# 运营分类文档提取脚本
# 使用 agent-browser 批量提取灵智帮助文档

$ErrorActionPreference = "Continue"
$baseUrl = "https://account.lzstack.com/help/mall/guide-list?category=56&guide=2"
$outputDir = "d:\天虹会员系统\help-output"
$imageDir = "$outputDir\images"
$docsFile = "$outputDir\operation-docs.json"

# 初始化文档列表
$allDocs = @()

Write-Host "=== 开始提取运营分类文档 ===" -ForegroundColor Cyan

# 第1步：获取所有文档ID和标题
Write-Host "`n[1] 获取文档列表..." -ForegroundColor Yellow

# 访问列表页第1页
npx agent-browser --auto-connect open "$baseUrl" 2>&1 | Out-Null
Start-Sleep -Seconds 2

# 执行JS获取当前页文档
$snapshot = npx agent-browser --auto-connect eval --stdin <<'EVALEOF'
const links = Array.from(document.querySelectorAll('a[href*="guide?id="]'));
const docs = links.map(a => {
  const href = a.getAttribute('href');
  const idMatch = href.match(/id=([^&]+)/);
  return {
    id: idMatch ? idMatch[1] : '',
    title: a.textContent.trim(),
    url: a.href
  };
});
JSON.stringify(docs);
EVALEOF

Write-Host "第1页文档: $snapshot"

# 解析并保存
try {
    $pageDocs = $snapshot | ConvertFrom-Json
    $allDocs = $pageDocs
    Write-Host "  本页获取 $($pageDocs.Count) 篇文档" -ForegroundColor Green
} catch {
    Write-Host "  解析失败: $_" -ForegroundColor Red
}

# 第2步：翻页获取剩余文档
$totalPages = 11
for ($page = 2; $page -le $totalPages; $page++) {
    Write-Host "`n[1.$page] 获取第 $page 页..." -ForegroundColor Yellow
    
    # 点击下一页
    npx agent-browser --auto-connect eval "document.querySelectorAll('.ant-pagination-next')[0]?.click()" 2>&1 | Out-Null
    Start-Sleep -Seconds 2
    
    # 获取当前页文档
    $snapshot = npx agent-browser --auto-connect eval --stdin <<'EVALEOF'
const links = Array.from(document.querySelectorAll('a[href*="guide?id="]'));
const docs = links.map(a => {
  const href = a.getAttribute('href');
  const idMatch = href.match(/id=([^&]+)/);
  return {
    id: idMatch ? idMatch[1] : '',
    title: a.textContent.trim(),
    url: a.href
  };
});
JSON.stringify(docs);
EVALEOF
    
    try {
        $pageDocs = $snapshot | ConvertFrom-Json
        if ($pageDocs.Count -gt 0) {
            $allDocs += $pageDocs
            Write-Host "  本页获取 $($pageDocs.Count) 篇，累计 $($allDocs.Count) 篇" -ForegroundColor Green
        }
    } catch {
        Write-Host "  第${page}页解析失败: $_" -ForegroundColor Red
    }
}

# 保存文档列表
$allDocs | ConvertTo-Json -Depth 3 | Out-File -FilePath $docsFile -Encoding UTF8
Write-Host "`n[完成] 共获取 $($allDocs.Count) 篇文档，已保存到 $docsFile" -ForegroundColor Green

# 第3步：逐篇提取文档详情
Write-Host "`n[2] 开始提取文档详情..." -ForegroundColor Yellow

$detailList = @()
$index = 0

foreach ($doc in $allDocs) {
    $index++
    Write-Host "`n  [$index/$($allDocs.Count)] $($doc.title)" -ForegroundColor Cyan
    
    # 访问文档详情页
    npx agent-browser --auto-connect open $doc.url 2>&1 | Out-Null
    Start-Sleep -Seconds 2
    
    # 提取内容
    $detail = npx agent-browser --auto-connect eval --stdin <<'EVALEOF'
const guideEl = document.querySelector('.guide_index_31_HKZ');
const contentEl = guideEl?.querySelector('.w-e-text_index_RdJali');
const title = document.querySelector('h1')?.textContent?.trim() || '';
let html = '';
let images = [];
let text = '';

if (contentEl) {
  html = contentEl.innerHTML;
  text = contentEl.innerText;
  
  // 提取图片URL
  const imgRegex = /<img[^>]*src=["']([^"']+)["'][^>]*>/g;
  let match;
  while ((match = imgRegex.exec(html)) !== null) {
    images.push(match[1]);
  }
  
  // 过滤logo和图标
  images = images.filter(src => 
    !src.includes('logo') && 
    !src.includes('icon') && 
    !src.includes('svg')
  );
}

JSON.stringify({
  title: title,
  text: text.substring(0, 10000),
  html: html.substring(0, 50000),
  images: images
});
EVALEOF
    
    try {
        $detailObj = $detail | ConvertFrom-Json
        $detailList += [PSCustomObject]@{
            id = $doc.id
            title = $doc.title
            url = $doc.url
            content = $detailObj.text
            html = $detailObj.html
            images = $detailObj.images
        }
        Write-Host "    成功提取，$($detailObj.images.Count) 张图片" -ForegroundColor Green
    } catch {
        Write-Host "    提取失败: $_" -ForegroundColor Red
        $detailList += [PSCustomObject]@{
            id = $doc.id
            title = $doc.title
            url = $doc.url
            content = ""
            html = ""
            images = @()
        }
    }
}

# 保存详细内容
$detailList | ConvertTo-Json -Depth 5 | Out-File -FilePath "$outputDir\operation-details.json" -Encoding UTF8
Write-Host "`n[完成] 文档详情提取完成，已保存到 $outputDir\operation-details.json" -ForegroundColor Green

# 第4步：下载图片
Write-Host "`n[3] 开始下载图片..." -ForegroundColor Yellow

$allImages = $detailList | ForEach-Object { $_.images } | Where-Object { $_ }
$uniqueImages = $allImages | Select-Object -Unique

Write-Host "  共 $($uniqueImages.Count) 张图片需要下载" -ForegroundColor Cyan

$imgIndex = 0
foreach ($imgUrl in $uniqueImages) {
    $imgIndex++
    $imgName = $imgUrl.Split('/')[-1]
    $imgPath = "$imageDir\$imgName"
    
    try {
        Invoke-WebRequest -Uri $imgUrl -OutFile $imgPath -TimeoutSec 10 -ErrorAction Stop
        if ($imgIndex % 10 -eq 0) {
            Write-Host "    已下载 $imgIndex/$($uniqueImages.Count)" -ForegroundColor Green
        }
    } catch {
        Write-Host "    下载失败: $imgName - $_" -ForegroundColor Red
    }
}

Write-Host "`n[完成] 图片下载完成" -ForegroundColor Green
Write-Host "`n=== 全部完成 ===" -ForegroundColor Cyan
