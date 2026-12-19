// =========================================
// 作品详情页 - 渲染逻辑（深色风格版）
// 根据 URL 参数 ?id=产品id 从 PROJECTS 读取数据
// =========================================

(function() {
    'use strict';

    function getQueryParam(name) {
        var params = new URLSearchParams(window.location.search);
        return params.get(name);
    }

    function escapeHtml(str) {
        return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
            .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function normalizeImages(project) {
        return (project.images || []).map(function(item) {
            if (typeof item === 'string') return { src: item, cap: '' };
            return { src: item.src, cap: item.cap || '' };
        });
    }

    function padNum(n) {
        return n < 10 ? '0' + n : String(n);
    }

    function imgBest(src) {
        if (typeof toWebpSrc === 'function') return toWebpSrc(src);
        return src;
    }
    function imgFallback(img) {
        if (typeof tryJpgFallback === 'function') return tryJpgFallback(img);
        return false;
    }

    var projectId = getQueryParam('id');
    var project = (typeof PROJECTS !== 'undefined' ? PROJECTS : []).find(function(p) {
        return p.id === projectId;
    });

    if (!project) {
        document.getElementById('casePage').style.display = 'none';
        document.getElementById('caseNotfound').style.display = 'block';
        document.title = '作品未找到 | Portfolio';
        return;
    }

    var isAmazon = project.type === 'amazon';
    var images = normalizeImages(project);
    var mainCount = Math.max(1, project.mainCount || 1);
    var mainImages = images.slice(0, mainCount);
    var aplusImages = images.slice(mainCount);

    // ===== 页面标题 =====
    document.title = project.title + ' | 作品详情';

    // ===== HERO 区 =====
    var typeLabel = isAmazon ? 'AMAZON / 亚马逊' : 'WEB / 独立站';
    var heroTag = document.getElementById('heroTag');
    heroTag.textContent = typeLabel;
    if (!isAmazon) heroTag.classList.add('web');

    document.getElementById('heroTitle').textContent = project.title;
    document.getElementById('heroSub').textContent = project.subtitle || project.desc || '';

    // 标签
    var tagsHtml = (project.tags || []).map(function(t) {
        return '<span>' + escapeHtml(t) + '</span>';
    }).join('');
    document.getElementById('heroTags').innerHTML = tagsHtml;

    // 水印文字
    var watermark = document.getElementById('heroWatermark');
    watermark.textContent = isAmazon ? 'AMAZON' : 'WEB';

    // 统计信息
    var metaHtml =
        '<div><b>' + images.length + '</b><span>总页数</span></div>' +
        (isAmazon
            ? '<div><b>' + mainImages.length + '</b><span>主图</span></div>' +
              '<div><b>' + aplusImages.length + '</b><span>A+ 页面</span></div>'
            : '<div><b>' + (project.tags ? project.tags.length : 0) + '</b><span>标签</span></div>'
        );
    document.getElementById('heroMeta').innerHTML = metaHtml;

    // 顶栏
    var topbarCat = document.getElementById('topbarCat');
    topbarCat.textContent = typeLabel;
    if (!isAmazon) topbarCat.classList.add('web');

    // ===== 主图区 =====
    var mainGrid = document.getElementById('mainGalleryGrid');
    var showImages = isAmazon ? mainImages : images;

    mainGrid.innerHTML = showImages.map(function(img, i) {
        return '<div class="case-gallery-item" data-img="' + escapeHtml(imgBest(img.src)) + '">' +
            '<div class="case-gallery-imgwrap">' +
                '<img src="' + escapeHtml(imgBest(img.src)) + '" alt="' + escapeHtml(img.cap || '') + '" ' +
                'onerror="if(!imgFallback(this)){this.style.background=\'var(--bg-3)\';this.style.opacity=0.15}">' +
            '</div>' +
            '<div class="case-gallery-meta">' +
                '<span class="case-gallery-num">' + padNum(i + 1) + ' / ' + padNum(showImages.length) + '</span>' +
                (img.cap ? '<span class="case-gallery-cap">' + escapeHtml(img.cap) + '</span>' : '') +
            '</div>' +
        '</div>';
    }).join('');

    // ===== A+ 区 =====
    var aplusSection = document.getElementById('caseAplusSection');
    if (isAmazon && aplusImages.length > 0) {
        var aplusList = document.getElementById('aplusList');
        aplusList.innerHTML = aplusImages.map(function(img, i) {
            return '<div class="case-aplus-item" data-img="' + escapeHtml(imgBest(img.src)) + '">' +
                '<img src="' + escapeHtml(imgBest(img.src)) + '" alt="' + escapeHtml(img.cap || '') + '" ' +
                'onerror="if(!imgFallback(this)){this.style.background=\'var(--bg-3)\';this.style.opacity=0.15}">' +
                (img.cap ? '<span class="case-aplus-cap">' + escapeHtml(img.cap) + '</span>' : '') +
            '</div>';
        }).join('');
    } else if (isAmazon) {
        aplusSection.style.display = 'none';
    } else {
        // 独立站：隐藏 A+ 区，板块编号调整
        aplusSection.style.display = 'none';
        var descSection = document.getElementById('caseDescSection');
        var descHeader = descSection.querySelector('.case-section-num');
        if (descHeader) descHeader.textContent = '02';
    }

    // ===== 项目描述 =====
    var descText = document.getElementById('caseDescText');
    if (project.desc) {
        descText.textContent = project.desc;
    } else {
        document.getElementById('caseDescSection').style.display = 'none';
    }

    // ===== 灯箱（点击图片查看大图） =====
    var lightbox = document.createElement('div');
    lightbox.className = 'case-lightbox';
    lightbox.id = 'caseLightbox';
    lightbox.innerHTML = '<span class="case-lightbox-close" id="lbClose">×</span><img id="lbImg" src="" alt="预览" onerror="imgFallback(this)">';
    document.body.appendChild(lightbox);

    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox || e.target.id === 'lbClose') {
            lightbox.classList.remove('show');
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') lightbox.classList.remove('show');
    });

    document.querySelectorAll('[data-img]').forEach(function(item) {
        item.style.cursor = 'zoom-in';
        item.addEventListener('click', function() {
            var src = this.getAttribute('data-img');
            document.getElementById('lbImg').src = src;
            lightbox.classList.add('show');
        });
    });

})();
