/**
 * 图片路径优化：仅当 webp-map.js 标记"WebP 比 JPG 小"的图才使用 WebP，
 * 否则使用原 JPG。加载失败自动回退 JPG（onerror 兜底）。
 * 依赖：js/webp-map.js（由 prune_webp.py 生成）
 */
(function () {
    'use strict';

    function hasWebp(p) {
        if (typeof window.WEBP_MAP === 'object' && window.WEBP_MAP) {
            return !!window.WEBP_MAP[p];
        }
        return false; // map 缺失时保守回退 JPG
    }

    window.imgBest = function (p) {
        if (!p) return p;
        p = String(p);
        if (hasWebp(p)) {
            return p.replace(/\.jpe?g$/i, '.webp');
        }
        return p;
    };

    // img 标签的 onerror 回退：webp 加载失败时切回 jpg（只切一次，避免死循环）
    window.imgFallback = function (el) {
        var src = el && el.getAttribute && el.getAttribute('src');
        if (src && /\.webp(\?|$)/i.test(src)) {
            el.onerror = null;
            el.src = src.replace(/\.webp(?=\?|$)/i, '.jpg');
            return true;
        }
        return false;
    };
})();
