// =========================================
// E-COMMERCE PORTFOLIO - 交互脚本
// 作品数据见 js/data.js（PROJECTS 数组）
// =========================================

(function() {
    'use strict';

    // =====================================================
    // 【板块显隐开关】关于我 + 工作经历（#about 整个板块）
    //   false = 前端隐藏（数据仍全部保留在 data.js / 编辑器里，随时可恢复）
    //   true  = 恢复显示
    // 想重新放出来：把下面的 false 改成 true，告诉助手重新部署即可
    // =====================================================
    var SHOW_ABOUT_SECTION = false;

    // 平台用 sharecode + cookie 做访问授权：把当前链接里的 sharecode 透传到所有站内链接，
    // 避免用户首次访问时 cookie 未种上导致点进案例页返回 403。
    function shareSuffix() {
        var m = window.location.search.match(/[?&]sharecode=([^&]+)/);
        // 案例链接已带 ?id=...，必须用 & 拼接；写成第二个 ? 会让 id 解析错乱
        return m ? '&sharecode=' + encodeURIComponent(decodeURIComponent(m[1])) : '';
    }

    function applySectionVisibility() {
        if (SHOW_ABOUT_SECTION) return; // 开关打开时不做任何隐藏
        var about = document.getElementById('about');
        if (about) about.style.display = 'none';
        // 导航栏 / 页脚的 About 链接一并隐藏，避免点了滚不到
        document.querySelectorAll('a[href="#about"]').forEach(function(a) {
            a.style.display = 'none';
        });
        // 板块编号顺延，避免出现 04 → 06 跳号
        document.querySelectorAll('.section-tag').forEach(function(tag) {
            var t = (tag.textContent || '').trim();
            if (t === '06 / THE JOURNEY') tag.textContent = '05 / THE JOURNEY';
            else if (t === '07 / CONTACT') tag.textContent = '06 / CONTACT';
        });
    }
    applySectionVisibility();

    function imgBest(src) {
        if (typeof toWebpSrc === 'function') return toWebpSrc(src);
        return src;
    }
    function imgFallback(img) {
        if (typeof tryJpgFallback === 'function') return tryJpgFallback(img);
        return false;
    }

    // ===== 主页文案：data.js 默认值 + 编辑器 localStorage 覆盖 =====
    // 在 editor.html「主页文案」面板修改后，本机预览立即生效；
    // 正式对所有访客生效需导出配置由助手部署。
    function applySiteText() {
        let site = {};
        if (typeof SITE_TEXT !== 'undefined') site = Object.assign({}, SITE_TEXT);
        try {
            const saved = JSON.parse(localStorage.getItem('portfolio_editor_data') || 'null');
            if (saved && typeof saved === 'object' && !Array.isArray(saved) && saved.site) {
                site = Object.assign(site, saved.site);
            }
        } catch (e) { /* ignore */ }

        const set = function(id, text) {
            if (!text) return;
            const el = document.getElementById(id);
            if (el) el.textContent = text;
        };
        set('heroNameEn', site.heroNameEn);
        set('heroNameCn', site.heroNameCn);
        set('heroTagline', site.heroTagline);
        set('heroLocation', site.heroLocation);
        set('heroYears', site.heroYears);
        set('aboutLead', site.aboutLead);
        const aboutBodyEl = document.getElementById('aboutBody');
        if (aboutBodyEl && site.aboutBody) {
            aboutBodyEl.textContent = site.aboutBody;
            aboutBodyEl.style.display = '';
        } else if (aboutBodyEl && !site.aboutBody) {
            aboutBodyEl.style.display = 'none';
        }
        set('contactTitle', site.contactTitle);
        set('contactText', site.contactText);
        set('contactEmail', site.contactEmail);
        set('contactWechat', site.contactWechat);
        set('contactLocation', site.contactLocation);
        if (site.contactEmail) {
            document.querySelectorAll('.js-mail').forEach(function(a) {
                a.setAttribute('href', 'mailto:' + site.contactEmail);
            });
        }
        if (site.heroNameEn) {
            document.title = site.heroNameEn + ' · 电商设计作品集';
        }
    }
    applySiteText();

    // ===== 工作经历渲染 =====
    function renderResume() {
        let experiences = [];
        if (typeof EXPERIENCES !== 'undefined') experiences = EXPERIENCES.slice();
        try {
            const saved = JSON.parse(localStorage.getItem('portfolio_editor_data') || 'null');
            if (saved && saved.experiences && Array.isArray(saved.experiences)) {
                experiences = saved.experiences;
            }
        } catch (e) { /* ignore */ }

        const container = document.getElementById('resumeTimeline');
        if (!container) return;
        if (!experiences.length) {
            container.innerHTML = '';
            return;
        }

        container.innerHTML = experiences.map(function(exp) {
            return '<div class="resume-item">' +
                '<div class="resume-card">' +
                    '<div class="resume-card-top">' +
                        '<div>' +
                            '<div class="resume-company">' + escapeHtml(exp.company || '') + '</div>' +
                            '<div class="resume-role">' + escapeHtml(exp.role || '') + '</div>' +
                        '</div>' +
                        (exp.period ? '<span class="resume-period">' + escapeHtml(exp.period) + '</span>' : '') +
                    '</div>' +
                    (exp.desc ? '<div class="resume-desc">' + escapeHtml(exp.desc) + '</div>' : '') +
                '</div>' +
            '</div>';
        }).join('');
    }
    renderResume();

    // ===== 导航高亮 =====
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(function(section) {
            if (section.style.display === 'none') return; // 被开关隐藏的板块不参与高亮
            const top = section.offsetTop - 200;
            if (window.scrollY >= top) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(function(link) {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // ===== 平滑滚动 =====
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
            }
        });
    });

    // ===== 数字计数动画 =====
    const statNums = document.querySelectorAll('.stat-num');
    let statsAnimated = false;

    function animateStats() {
        if (statsAnimated || !statNums.length) return;
        const aboutSec = document.getElementById('about');
        if (!aboutSec) return;
        const rect = aboutSec.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.7) {
            statsAnimated = true;
            statNums.forEach(function(num) {
                const target = parseInt(num.getAttribute('data-count'));
                const duration = 1500;
                const start = performance.now();
                function tick(now) {
                    const t = Math.min((now - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - t, 3);
                    num.textContent = Math.floor(eased * target);
                    if (t < 1) requestAnimationFrame(tick);
                    else num.textContent = target;
                }
                requestAnimationFrame(tick);
            });
        }
    }

    // ===== 技能条动画 =====
    let skillsAnimated = false;
    function animateSkills() {
        if (skillsAnimated) return;
        const sec = document.querySelector('.skills-section');
        if (!sec) return;
        const rect = sec.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.7) {
            skillsAnimated = true;
            document.querySelectorAll('.skill-bar span').forEach(function(bar) {
                const w = bar.style.getPropertyValue('--w');
                setTimeout(function() { bar.style.width = w; }, 100);
            });
        }
    }

    window.addEventListener('scroll', function() {
        animateStats();
        animateSkills();
    });
    animateStats();
    animateSkills();

    // =====================================================
    // 作品渲染：根据 PROJECTS 生成作品行
    // =====================================================

    const TYPE_META = {
        amazon: {
            label: 'AMAZON / 亚马逊',
            badge: '主图 + A+',
            cta: '查看全套'
        },
        independent: {
            label: 'WEB / 独立站',
            badge: '全站页面',
            cta: '查看网站'
        }
    };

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

    function normalizeImages(project) {
        return (project.images || []).map(function(item) {
            if (typeof item === 'string') {
                return { src: item, cap: '' };
            }
            return { src: item.src, cap: item.cap || '' };
        });
    }

    function renderWorks() {
        const grids = {
            amazon: document.getElementById('amazonGrid'),
            independent: document.getElementById('independentGrid')
        };

        Object.keys(grids).forEach(function(type) {
            const grid = grids[type];
            if (!grid) return;

            const projects = (typeof PROJECTS !== 'undefined' ? PROJECTS : []).filter(function(p) {
                return p.type === type;
            });

            projects.forEach(function(project, idx) {
                const images = normalizeImages(project);
                const cover = images.length > 0 ? images[0].src : '';
                const meta = TYPE_META[type] || { label: '', badge: '', cta: '查看' };

                const row = document.createElement('a');
                row.className = 'work-row reveal';
                row.href = (type === 'amazon'
                    ? 'case.html?id=' + encodeURIComponent(project.id)
                    : 'case-web.html?id=' + encodeURIComponent(project.id)) + shareSuffix();
                row.setAttribute('data-project-id', project.id);

                row.innerHTML =
                    '<div class="work-row-cover">' +
                        (cover
                            ? '<img src="' + escapeHtml(imgBest(cover)) + '" alt="' + escapeHtml(project.title) + '" ' + (idx < 2 ? 'fetchpriority="high"' : '') + ' onerror="if(!imgFallback(this))this.style.opacity=0.2">'
                            : '<div style="width:100%;height:100%;background:var(--bg-3);display:flex;align-items:center;justify-content:center;color:var(--text-3);font-size:13px;letter-spacing:2px">NO IMAGE</div>') +
                    '</div>' +
                    '<div class="work-row-content">' +
                        '<span class="work-row-type">' + escapeHtml(meta.label) + '</span>' +
                        '<h3 class="work-row-title">' + escapeHtml(project.title) + '</h3>' +
                        '<p class="work-row-subtitle">' + escapeHtml(project.subtitle || project.desc || '') + '</p>' +
                        '<div class="work-row-tags">' +
                            (project.tags || []).map(function(t) {
                                return '<span class="work-row-tag">' + escapeHtml(t) + '</span>';
                            }).join('') +
                        '</div>' +
                        '<span class="work-row-cta">' + escapeHtml(meta.cta) + ' <i>→</i></span>' +
                    '</div>';

                grid.appendChild(row);
            });
        });
    }

    // =====================================================
    // 海报展示渲染
    // =====================================================

    var GRADIENTS = [
        'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 50%, #1f1830 100%)',
        'linear-gradient(135deg, #f59e0b 0%, #b45309 50%, #1f1830 100%)',
        'linear-gradient(135deg, #8b5cf6 0%, #fbbf24 100%)',
        'linear-gradient(135deg, #1e3a5f 0%, #8b5cf6 50%, #0a0612 100%)',
        'linear-gradient(135deg, #ec4899 0%, #8b5cf6 50%, #1f1830 100%)',
        'linear-gradient(135deg, #0f172a 0%, #334155 50%, #8b5cf6 100%)',
        'linear-gradient(135deg, #7c2d12 0%, #f59e0b 50%, #1f1830 100%)',
        'linear-gradient(135deg, #312e81 0%, #8b5cf6 50%, #0a0612 100%)',
    ];

    function getPosters() {
        var posters = [];
        if (typeof POSTERS !== 'undefined') posters = POSTERS.slice();
        try {
            var saved = JSON.parse(localStorage.getItem('portfolio_editor_data') || 'null');
            if (saved && saved.posters && Array.isArray(saved.posters)) {
                posters = saved.posters;
            }
        } catch (e) { /* ignore */ }
        return posters;
    }

    function buildPosterCard(poster, index) {
        var ratio = (poster.h && poster.w) ? poster.h / poster.w : 1.4;
        var hasImg = poster.src && poster.src.length > 0;
        var card = document.createElement('div');
        card.className = 'poster-card reveal';
        card.setAttribute('data-poster-index', index);

        var inner = '';
        if (hasImg) {
            inner += '<img class="poster-card-img" src="' + escapeHtml(imgBest(poster.src)) + '" alt="' + escapeHtml(poster.title || '') + '" loading="lazy" onerror="if(!imgFallback(this)){this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'}">';
        }

        // placeholder (hidden if image loads)
        var phStyle = hasImg ? ' style="display:none"' : '';
        var phHeight = Math.round(ratio * 320);
        var grad = GRADIENTS[index % GRADIENTS.length];
        inner += '<div class="poster-card-placeholder"' + phStyle + ' style="background:' + grad + ';min-height:' + phHeight + 'px">' +
            '<div class="poster-card-placeholder-text">' +
                '<div class="poster-card-placeholder-icon">▦</div>' +
                '<div class="poster-card-placeholder-title">' + escapeHtml(poster.title || '海报作品') + '</div>' +
                '<div class="poster-card-placeholder-cat">' + escapeHtml(poster.cat || 'Design') + '</div>' +
            '</div>' +
        '</div>';

        // tag
        inner += '<span class="poster-card-tag">' + escapeHtml(poster.cat || 'Design') + '</span>';

        // hover overlay
        inner += '<div class="poster-card-overlay">' +
            '<div class="poster-card-info">' +
                '<div class="poster-card-title">' + escapeHtml(poster.title || '') + '</div>' +
                '<div class="poster-card-cat">' + escapeHtml(poster.cat || '') + '</div>' +
            '</div>' +
        '</div>';

        card.innerHTML = inner;
        return card;
    }

    function renderPosters() {
        var grid = document.getElementById('postersGrid');
        if (!grid) return;

        var posters = getPosters();
        var maxShow = 6;
        grid.innerHTML = '';

        posters.slice(0, maxShow).forEach(function(poster, i) {
            grid.appendChild(buildPosterCard(poster, i));
        });

        // 如果海报超过 maxShow，显示"查看全部"按钮
        var moreBtn = document.getElementById('btnViewAllPosters');
        if (moreBtn) {
            moreBtn.style.display = posters.length > maxShow ? '' : 'none';
        }

        // observe new reveal elements
        grid.querySelectorAll('.reveal').forEach(function(el) {
            revealObserver.observe(el);
        });
    }

    // reveal observer (reused)
    var revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    // ===== 海报模态框 =====
    function openPosterModal() {
        var modal = document.getElementById('posterModal');
        var grid = document.getElementById('posterModalGrid');
        var countEl = document.getElementById('posterModalCount');
        if (!modal || !grid) return;

        var posters = getPosters();
        grid.innerHTML = '';
        countEl.textContent = posters.length + ' works';

        posters.forEach(function(poster, i) {
            grid.appendChild(buildPosterCard(poster, i));
        });

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // observe reveal in modal
        grid.querySelectorAll('.reveal').forEach(function(el) {
            el.classList.add('visible'); // modal内直接显示
        });
    }

    function closePosterModal() {
        var modal = document.getElementById('posterModal');
        if (!modal) return;
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    var btnViewAll = document.getElementById('btnViewAllPosters');
    if (btnViewAll) {
        btnViewAll.addEventListener('click', openPosterModal);
    }
    var btnClose = document.getElementById('posterModalClose');
    if (btnClose) {
        btnClose.addEventListener('click', closePosterModal);
    }
    var backdrop = document.getElementById('posterModalBackdrop');
    if (backdrop) {
        backdrop.addEventListener('click', closePosterModal);
    }
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closePosterModal();
    });

    // ===== 滚动渐显（IntersectionObserver） =====
    function setupReveal() {
        const els = document.querySelectorAll('.reveal');
        const obs = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        els.forEach(function(el) { obs.observe(el); });

        // 监听动态生成的元素
        const dynObs = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    dynObs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.work-row.reveal').forEach(function(el) {
            dynObs.observe(el);
        });
    }

    // ===== 启动 =====
    renderWorks();
    renderPosters();
    setupReveal();

    // ===== 后台预加载所有产品详情页图片 =====
    // 用户打开主页后，静默下载所有产品的全部图片到浏览器缓存
    // 这样点击进入任何产品详情页时图片秒开
    function preloadAllImages() {
        if (typeof PROJECTS === 'undefined') return;
        // 使用 requestIdleCallback 在浏览器空闲时预加载，避免阻塞首屏渲染
        var preload = function() {
            PROJECTS.forEach(function(project) {
                (project.images || []).forEach(function(img) {
                    var src = typeof img === 'string' ? img : img.src;
                    if (src) {
                        var link = document.createElement('link');
                        link.rel = 'prefetch';
                        link.href = imgBest(src);
                        document.head.appendChild(link);
                    }
                });
            });
        };
        if ('requestIdleCallback' in window) {
            requestIdleCallback(preload, { timeout: 3000 });
        } else {
            setTimeout(preload, 1500);
        }
    }
    preloadAllImages();

})();
