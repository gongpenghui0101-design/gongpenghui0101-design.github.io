// 站内链接访问码透传
// 平台用 sharecode + cookie 做授权。首次打开时 cookie 可能尚未种上，
// 此时点击站内链接（不带 sharecode）会返回 403。此脚本把当前地址里的
// sharecode 自动补到所有站内相对链接上，确保任何入口都能正常打开。
(function () {
    'use strict';
    var m = window.location.search.match(/[?&]sharecode=([^&]+)/);
    if (!m) return; // 本机预览/无码访问时不处理
    var code = m[1];

    function patch() {
        var links = document.querySelectorAll('a[href]');
        for (var i = 0; i < links.length; i++) {
            var a = links[i];
            var href = a.getAttribute('href');
            if (!href) continue;
            // 只处理站内相对 .html 链接，跳过外链、mailto、锚点、已带码的
            if (!/\.html/.test(href)) continue;
            if (/^(https?:)?\/\//.test(href)) continue;
            if (href.indexOf('sharecode=') !== -1) continue;
            // 拆出锚点，查询参数必须放在锚点之前
            var hashIdx = href.indexOf('#');
            var base = hashIdx === -1 ? href : href.slice(0, hashIdx);
            var hash = hashIdx === -1 ? '' : href.slice(hashIdx);
            var sep = base.indexOf('?') !== -1 ? '&' : '?';
            a.setAttribute('href', base + sep + 'sharecode=' + code + hash);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', patch);
    } else {
        patch();
    }
    // 覆盖 JS 动态生成的链接（案例卡片在渲染时创建）
    window.addEventListener('load', patch);
})();
