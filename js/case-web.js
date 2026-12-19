// =========================================
// 独立站作品详情页脚本 - 产品页式布局
// 主图画廊（缩略图切换）+ 信息栏
// 下方整页滚动模块：入场动效 + 视差 + 进度指示
// =========================================

(function () {
    'use strict';

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function padNum(n) {
        return n < 10 ? '0' + n : String(n);
    }

    function getParam(name) {
        var m = window.location.search.match(new RegExp('[?&]' + name + '=([^&]+)'));
        return m ? decodeURIComponent(m[1]) : null;
    }

    function imgBest(src) {
        if (typeof toWebpSrc === 'function') return toWebpSrc(src);
        return src;
    }
    function imgFallback(img) {
        if (typeof tryJpgFallback === 'function') return tryJpgFallback(img);
        return false;
    }

    function normalizeImages(project) {
        return (project.images || []).map(function (item) {
            if (typeof item === 'string') return { src: item, cap: '' };
            return { src: item.src, cap: item.cap || '' };
        });
    }

    var id = getParam('id');
    var project = (typeof PROJECTS !== 'undefined' ? PROJECTS : []).find(function (p) { return p.id === id; });

    if (!project) {
        document.getElementById('webPage').style.display = 'none';
        document.getElementById('caseNotfound').style.display = 'block';
        document.title = '作品未找到 | Portfolio';
        return;
    }

    var images = normalizeImages(project);
    // 独立站也支持 mainCount：前 N 张为主图，其余为页面模块
    var mainCount = Math.max(1, project.mainCount || 1);
    var mainImages = images.slice(0, mainCount);
    var pageImages = images.slice(mainCount);

    // ===== 页面模块分组 =====
    // 长图切片方案：pageBlocks: [{label, count}] 描述 mainCount 之后
    // 每 count 张切片纵向无缝拼成 1 个"整页模块"；同块内切片之间无间距。
    // 兼容旧数据：没有 pageBlocks 时每张各自成块（原行为）。
    function buildBlocks(prj, rest) {
        var out = [];
        var pbs = prj.pageBlocks;
        if (Array.isArray(pbs) && pbs.length) {
            var idx = 0;
            pbs.forEach(function (b) {
                var count = Math.max(1, parseInt(b.count, 10) || 1);
                var slices = rest.slice(idx, idx + count);
                if (slices.length) out.push({ label: b.label || '', slices: slices });
                idx += count;
            });
            // 未归入任何块的剩余切片：各自成块，保证不漏图
            for (; idx < rest.length; idx++) {
                out.push({ label: rest[idx].cap || '', slices: [rest[idx]] });
            }
        } else {
            rest.forEach(function (im) {
                out.push({ label: im.cap || '', slices: [im] });
            });
        }
        return out;
    }
    var blocks = buildBlocks(project, pageImages);

    document.title = project.title + ' | 独立站作品';

    // ===== 导航与信息栏 =====
    document.getElementById('topbarTitle').textContent = project.title;
    document.getElementById('topbarCat').textContent = 'WEB / 独立站';
    document.getElementById('infoTitle').textContent = project.title;
    document.getElementById('infoSub').textContent = project.subtitle || project.desc || '';

    var tagsEl = document.getElementById('infoTags');
    (project.tags || []).forEach(function (t) {
        var span = document.createElement('span');
        span.textContent = t;
        tagsEl.appendChild(span);
    });

    var metaEl = document.getElementById('infoMeta');
    metaEl.innerHTML =
        '<div><b>' + (mainImages.length + blocks.length) + '</b><span>总页面</span></div>' +
        '<div><b>' + mainImages.length + '</b><span>主图</span></div>' +
        '<div><b>' + blocks.length + '</b><span>整页模块</span></div>';

    var descEl = document.getElementById('infoDesc');
    if (project.desc) {
        descEl.textContent = project.desc;
    } else {
        descEl.style.display = 'none';
    }

    // ===== 原产品跳转按钮（编辑器「原产品链接」字段） =====
    if (project.url) {
        var infoVisit = document.getElementById('infoVisit');
        var ctaVisit = document.getElementById('ctaVisit');
        infoVisit.href = project.url;
        infoVisit.style.display = 'inline-flex';
        ctaVisit.href = project.url;
        ctaVisit.style.display = 'inline-flex';
    }

    // ===== 主图展示（亚马逊式网格平铺） =====
    var mainGrid = document.getElementById('webGalleryGrid');
    if (mainImages.length > 0) {
        mainGrid.innerHTML = mainImages.map(function (img, i) {
            return '<div class="web-gallery-item" data-img="' + escapeHtml(imgBest(img.src)) + '">' +
                '<div class="web-gallery-imgwrap">' +
                    '<img src="' + escapeHtml(imgBest(img.src)) + '" alt="' + escapeHtml(img.cap || project.title) + '" ' +
                    'onerror="if(!imgFallback(this))this.style.opacity=0.15">' +
                '</div>' +
                '<div class="web-gallery-meta">' +
                    '<span class="web-gallery-num">' + padNum(i + 1) + ' / ' + padNum(mainImages.length) + '</span>' +
                    (img.cap ? '<span class="web-gallery-cap">' + escapeHtml(img.cap) + '</span>' : '') +
                '</div>' +
            '</div>';
        }).join('');
    } else {
        document.getElementById('webMainGallery').style.display = 'none';
    }

    // ===== 页面模块 =====
    var sectionsList = document.getElementById('sectionsList');
    var progressEl = document.getElementById('pageProgress');
    var pageItems = [];

    if (blocks.length === 0) {
        document.getElementById('pageSections').style.display = 'none';
        document.getElementById('infoCta').style.display = 'none';
    } else {
        // 动效模式轮换：上浮 / 左滑 / 右滑 / 缩放
        var rvClasses = ['ps-rv-up', 'ps-rv-left', 'ps-rv-right', 'ps-rv-zoom'];

        function sliceImgHtml(im, alt, cls) {
            return '<img' + (cls ? ' class="' + cls + '"' : '') +
                ' src="' + escapeHtml(imgBest(im.src)) + '" alt="' + escapeHtml(alt) + '" ' +
                'onerror="if(!imgFallback(this)){this.style.opacity=0.15; this.style.minHeight=\'260px\'}">';
        }

        blocks.forEach(function (block, i) {
            var slices = block.slices;
            var dispLabel = block.label || slices[0].cap || ('页面 ' + (i + 1));
            var item = document.createElement('div');
            item.className = 'ps-item ' + rvClasses[i % rvClasses.length];
            item.setAttribute('data-img', escapeHtml(imgBest(slices[0].src)));
            item.innerHTML =
                '<div class="ps-label">' +
                    '<span class="ps-label-num">PAGE ' + padNum(i + 1) + ' / ' + padNum(blocks.length) + '</span>' +
                    '<span class="ps-label-cap">' + escapeHtml(dispLabel) + '</span>' +
                '</div>';
            if (slices.length === 1) {
                // 单张：原有展示结构
                var frame = document.createElement('div');
                frame.className = 'ps-frame';
                frame.innerHTML = sliceImgHtml(slices[0], dispLabel, '');
                item.appendChild(frame);
            } else {
                // 多切片：同一 .ps-frame 内多张 img 无缝竖排（.ps-sliced 关闭视差防露缝）
                var frame2 = document.createElement('div');
                frame2.className = 'ps-frame ps-sliced';
                frame2.innerHTML = slices.map(function (im) {
                    return sliceImgHtml(im, dispLabel, 'ps-slice');
                }).join('');
                item.appendChild(frame2);
            }
            sectionsList.appendChild(item);
            pageItems.push(item);
        });

        // 进度指示点
        pageItems.forEach(function (item, i) {
            var dot = document.createElement('button');
            dot.className = 'pp-dot';
            dot.type = 'button';
            dot.setAttribute('aria-label', '页面 ' + (i + 1));
            dot.addEventListener('click', function () {
                item.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
            progressEl.appendChild(dot);
        });
        var dots = Array.prototype.slice.call(progressEl.children);
    }

    // ===== 入场动效（IntersectionObserver） =====
    if ('IntersectionObserver' in window && pageItems.length) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('ps-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0, rootMargin: '0px 0px -5% 0px' });
        pageItems.forEach(function (item) { io.observe(item); });

        // 进度点高亮（超高模块用 threshold 0，避免比例永远达不到）
        var io2 = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    var idx = pageItems.indexOf(entry.target);
                    dots.forEach(function (d, di) { d.classList.toggle('active', di === idx); });
                    progressEl.classList.add('show');
                }
            });
        }, { threshold: 0 });
        pageItems.forEach(function (item) { io2.observe(item); });
    } else {
        pageItems.forEach(function (item) { item.classList.add('ps-visible'); });
    }

    // 隐藏进度条（滚出模块区）+ 入场动效兜底
    // 兜底原因：超高整页模块（如多切片拼接）的交叉比例可能永远达不到阈值，
    // 若 IntersectionObserver 未触发，这里按元素顶部进入视口即强制显示，避免整块空白。
    function revealInView() {
        var vh = window.innerHeight;
        pageItems.forEach(function (item) {
            if (item.classList.contains('ps-visible')) return;
            var r = item.getBoundingClientRect();
            if (r.top < vh * 0.95 && r.bottom > 0) item.classList.add('ps-visible');
        });
    }
    window.addEventListener('scroll', function () {
        if (!pageItems.length) return;
        revealInView();
        var sec = document.getElementById('pageSections');
        var rect = sec.getBoundingClientRect();
        var inView = rect.top < window.innerHeight * 0.6 && rect.bottom > window.innerHeight * 0.4;
        progressEl.classList.toggle('show', inView);
    }, { passive: true });
    revealInView();

    // ===== 轻视差（图片随滚动微移；多切片无缝组不做，避免切片错位露缝） =====
    var ticking = false;
    function updateParallax() {
        ticking = false;
        var vh = window.innerHeight;
        pageItems.forEach(function (item) {
            var frame = item.querySelector('.ps-frame');
            var img = frame && frame.querySelector('img');
            if (!img || (frame.classList.contains('ps-sliced'))) return;
            var rect = item.getBoundingClientRect();
            // 模块在视口内时计算偏移（-30px ~ 30px）
            if (rect.bottom > 0 && rect.top < vh) {
                var progress = (rect.top + rect.height / 2 - vh / 2) / vh; // -1 ~ 1
                var offset = Math.max(-30, Math.min(30, progress * 30));
                img.style.setProperty('--parallax', offset.toFixed(1) + 'px');
            }
        });
    }
    window.addEventListener('scroll', function () {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateParallax);
        }
    }, { passive: true });
    updateParallax();

    // ===== 灯箱（点击看大图） =====
    var lightbox = document.getElementById('webLightbox');

    function openLightbox(src) {
        document.getElementById('lbImg').src = src;
        lightbox.classList.add('show');
    }

    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox || e.target.id === 'lbClose') {
            lightbox.classList.remove('show');
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') lightbox.classList.remove('show');
    });

    // 主图网格项：点击看大图
    document.querySelectorAll('#webGalleryGrid [data-img]').forEach(function (item) {
        item.style.cursor = 'zoom-in';
        item.addEventListener('click', function () {
            openLightbox(this.getAttribute('data-img'));
        });
    });

    document.querySelectorAll('.ps-frame').forEach(function (frame) {
        frame.addEventListener('click', function (e) {
            // 支持点击任意切片看大图（多切片组内点哪张看哪张）
            var img = (e.target && e.target.tagName === 'IMG') ? e.target : frame.querySelector('img');
            if (img && img.src) openLightbox(img.src);
        });
    });

})();
