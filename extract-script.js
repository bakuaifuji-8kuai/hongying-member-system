// 精简的提取脚本 - 用于在每个标签页的browser_evaluate中直接执行
// 返回 { id, title, url, text, images } 对象
(function() {
  try {
    const url = window.location.href;
    const id = (url.match(/[?&]id=([^&]+)/) || [,''])[1];

    // 提取标题
    let title = '';
    const h1 = document.querySelector('h1');
    if (h1) title = h1.textContent.trim();
    if (!title) {
      title = document.title.replace(/^.*?-/, '').replace(/-灵智数字化方案.*$/, '').trim();
    }

    // 提取正文文本
    // 策略：先尝试找页面上正文的主要容器（排除重复的导航、面包屑、页脚等）
    // 从DOM中提取所有唯一的长文本段（>2字符），但排除导航类重复内容
    const forbiddenPatterns = [
      /^帮助中心$/,/^搜索$/,/^购百数字化解决方案$/,/^概况$/,/^功能更新$/,/^常见问题$/,
      /^操作指引$/,/^企微端功能$/,/^商城$/,/^客户$/,/^商品$/,/^营运$/,/^订单$/,
      /^运营$/,/^数据$/,/^门店$/,/^设置$/,/^钱包$/,/^资金$/,/^超市$/,/^运营 \/$/,
      /^Copyright/,/^深圳市灵智数字科技有限公司/,/^帮助中心\s*$/,/^搜索\s*$/,
      /^20\d{2}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2}$/
    ];
    const seen = new Set();
    const paragraphs = [];
    // 直接遍历 body 下的所有文本节点
    function walk(node) {
      if (node.nodeType === 3) {
        const text = node.textContent.replace(/\u00a0/g,' ').replace(/\s+/g,' ').trim();
        if (text.length > 2 && !seen.has(text)) {
          let ok = true;
          for (const pat of forbiddenPatterns) { if (pat.test(text)) { ok = false; break; } }
          if (ok) { seen.add(text); paragraphs.push(text); }
        }
        return;
      }
      // 跳过 script/style/nav/header/footer 及其子节点
      const tag = node.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NAV' || tag === 'HEADER' || tag === 'FOOTER') return;
      if (node.classList && (node.classList.contains('sidebar') || node.classList.contains('menu') || node.classList.contains('breadcrumb') || node.classList.contains('search-box'))) return;
      for (const child of node.childNodes) walk(child);
    }
    walk(document.body);

    // 提取图片
    const images = [];
    const imgEls = document.querySelectorAll('img');
    for (const img of imgEls) {
      let src = img.src || img.getAttribute('data-src') || '';
      if (src && src.includes('image.lzstack.com') && !images.includes(src)) {
        images.push(src);
      }
    }

    return { id, title, url, text: paragraphs.join('\n\n'), images };
  } catch (e) {
    return { id: 'error', title: 'Error', url: window.location.href, text: String(e), images: [] };
  }
})();
