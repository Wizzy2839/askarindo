/* ── ASKARINDO GROUP GLOBAL LOGIC ── */

document.addEventListener('DOMContentLoaded', () => {
    /* ── COMPONENT LOADER ── */
    const loadComponent = async (selector, url) => {
        const el = document.querySelector(selector);
        if (el && el.innerHTML.trim() === "") {
            try {
                const response = await fetch(url);
                const data = await response.text();
                el.innerHTML = data;
                initWhatsAppCTA(); // WA links in header/footer
                // Re-initialize logic that depends on these components
                if (selector === 'header') {
                    initTheme();
                    initHamburger();
                    initActiveNav();
                    initTabs();
                    initFAQ();
                }
            } catch (err) {
                console.error(`Error loading ${url}:`, err);
            }
        } else {
            // Already there, just init
            if (selector === 'header') {
                initTheme();
                initHamburger();
                initActiveNav();
                initTabs();
                initFAQ();
            }
        }
    };

    /* ── THEME ── */
    function initTheme() {
        const body  = document.body;
        const sysMQ = window.matchMedia('(prefers-color-scheme: dark)');
        const btns  = document.querySelectorAll('.appearance-btn');
        
        if (btns.length === 0) return;

        function applyTheme(pref) {
            const eff = pref === 'system' ? (sysMQ.matches ? 'dark' : 'light') : pref;
            body.classList.remove('dark','light');
            body.classList.add(eff);
            btns.forEach(b => b.classList.toggle('active', b.dataset.theme === pref));
        }
        
        function setTheme(pref) { 
            localStorage.setItem('theme', pref); 
            applyTheme(pref); 
        }
        
        btns.forEach(b => b.addEventListener('click', () => setTheme(b.dataset.theme)));
        
        applyTheme(localStorage.getItem('theme') || 'system');
        
        sysMQ.addEventListener('change', () => {
            if ((localStorage.getItem('theme') || 'system') === 'system') applyTheme('system');
        });
    }

    /* ── PARTICLES ── */
    const pc = document.querySelector('.particles') || document.getElementById('particles');
    if (pc && pc.children.length === 0) {
        const count = window.innerWidth < 640 ? 20 : 60;
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            p.style.left              = Math.random() * 100 + '%';
            p.style.animationDelay    = Math.random() * 25 + 's';
            p.style.animationDuration = (Math.random() * 15 + 20) + 's';
            pc.appendChild(p);
        }
    }

    /* ── HAMBURGER ── */
    function initHamburger() {
        const hamburger = document.getElementById('hamburger');
        const navMenu   = document.getElementById('navMenu');
        
        if (hamburger && navMenu) {
            function toggleMenu(f) {
                const open = f !== undefined ? f : !navMenu.classList.contains('open');
                hamburger.classList.toggle('open', open);
                navMenu.classList.toggle('open', open);
                document.body.style.overflow = open ? 'hidden' : '';
            }
            // Remove existing to avoid duplicates
            hamburger.replaceWith(hamburger.cloneNode(true));
            const newHamburger = document.getElementById('hamburger');
            
            newHamburger.addEventListener('click', () => toggleMenu());
            newHamburger.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' ') toggleMenu(); });
            navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
        }
    }

    /* ── ACTIVE NAV ── */
    function initActiveNav() {
        const page = window.location.pathname.split('/').pop() || 'index.html';
        document.querySelectorAll('.nav-links a').forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href') === page) a.classList.add('active');
        });
    }

    /* ── SMOOTH SCROLL ── */
    const initSmoothScroll = () => {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#' || !href.startsWith('#')) return;
                const el = document.querySelector(href);
                if (el) { 
                    e.preventDefault(); 
                    el.scrollIntoView({ behavior:'smooth', block:'start' }); 
                }
            });
        });
    };

    /* ── SCROLL REVEAL ── */
    const initReveal = () => {
        const revealObs = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (en.isIntersecting) {
                    en.target.style.opacity   = '1';
                    en.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        const revealSelector = '.section-header, .timeline-item, .value-card, .program-card, .cert-card, .support-card, .cat-prod-card, .paket-card, .faq-item, .warranty-card, .contact-channel, .support-extra-item, .portfolio-item, .stat-card, .service-card, .vm-card, .about-layout, .cta-banner';

        document.querySelectorAll(revealSelector).forEach(el => {
            el.style.opacity    = '0';
            el.style.transform  = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease';
            revealObs.observe(el);
        });

        // stagger delays per container
        [
            ['.services-grid', 0.08],
            ['.values-grid',  0.08],
            ['.vm-layout',    0.12],
            ['.timeline',     0.12],
            ['.stats-grid',   0.1 ]
        ].forEach(function(pair) {
            document.querySelectorAll(pair[0]).forEach(function(c) {
                Array.from(c.children).forEach(function(el, i) {
                    el.style.transitionDelay = (i * pair[1]) + 's';
                });
            });
        });
    };

    /* ── SLIDER NAV (DRAG TRACK) ── */
    const initSlider = () => {
        const dragTracks = document.querySelectorAll('.portofolio-drag-track, .portofolio-drag-track-alt');
        
        dragTracks.forEach(track => {
            const container = track.closest('.portofolio-pelanggan') || track.parentElement;
            const slidePrev = container.querySelector('#slidePrev, .slidePrev');
            const slideNext = container.querySelector('#slideNext, .slideNext');
            
            if (slidePrev) slidePrev.addEventListener('click', () => track.scrollBy({ left:-380, behavior:'smooth' }));
            if (slideNext) slideNext.addEventListener('click', () => track.scrollBy({ left: 380, behavior:'smooth' }));
            
            let isDown = false, startX, scrollLeft;
            track.addEventListener('mousedown',  e  => { isDown=true;  track.classList.add('dragging');    startX=e.pageX-track.offsetLeft; scrollLeft=track.scrollLeft; });
            track.addEventListener('mouseleave', () => { isDown=false; track.classList.remove('dragging'); });
            track.addEventListener('mouseup',    () => { isDown=false; track.classList.remove('dragging'); });
            track.addEventListener('mousemove',  e  => { if(!isDown)return; e.preventDefault(); track.scrollLeft=scrollLeft-(e.pageX-track.offsetLeft-startX)*1.5; });
            track.addEventListener('touchstart', e  => { startX=e.touches[0].pageX-track.offsetLeft; scrollLeft=track.scrollLeft; });
            track.addEventListener('touchmove',  e  => { track.scrollLeft=scrollLeft-(e.touches[0].pageX-track.offsetLeft-startX)*1.5; });
        });
    };

    /* ── TABS ── */
    function initTabs() {
        const tabs = document.querySelectorAll('.cat-tab');
        const panels = document.querySelectorAll('.cat-panel');
        
        if (tabs.length > 0 && panels.length > 0) {
            tabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    const target = tab.dataset.tab;
                    tabs.forEach(t => t.classList.toggle('active', t === tab));
                    panels.forEach(p => p.classList.toggle('active', p.dataset.panel === target));
                });
            });
        }
    }

    /* ── FAQ ── */
    function initFAQ() {
        const faqItems = document.querySelectorAll('.faq-item');
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            if (question) {
                question.addEventListener('click', () => {
                    item.classList.toggle('active');
                    question.classList.toggle('active');
                });
            }
        });
    }

    /* ── WHATSAPP CTA — wrap all static ?text= with new template ── */
    function initWhatsAppCTA() {
        document.querySelectorAll('a[href*="wa.me/6285854542007"]:not([data-wa-ready])').forEach(function(a) {
            var href = a.getAttribute('href');
            var idx  = href.indexOf('?text=');
            if (idx === -1) return;
            a.setAttribute('data-wa-ready', '1');
            a.addEventListener('click', function(e) {
                e.preventDefault();
                var msg = decodeURIComponent(href.substring(idx + 6)).replace(/\+/g, ' ');
                var txt = encodeURIComponent(
                    '\u2501\u2501\u2501 ASKARINDO GROUP \u2501\u2501\u2501\n\n' +
                    msg + '\n\n' +
                    '\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\n' +
                    'Dari website Askarindo Group'
                );
                window.open('https://wa.me/6285854542007?text=' + txt, '_blank');
            });
        });
    }
    function initMarquee() {
        const track = document.querySelector('.logo-marquee-track');
        if (!track) return;
        const speed = 0.5;
        let pos = 0;
        function frame() {
            pos -= speed;
            const w = track.scrollWidth / 2;
            if (pos <= -w) pos = 0;
            track.style.transform = 'translateX(' + pos + 'px)';
            requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
    }

    /* ── RESIZE: close mobile nav when expanding past 860px ── */
    const initResizeNav = () => {
        let prevWidth = window.innerWidth;
        window.addEventListener('resize', () => {
            const w = window.innerWidth;
            if (prevWidth <= 860 && w > 860) {
                const navMenu = document.getElementById('navMenu');
                const hamburger = document.getElementById('hamburger');
                if (navMenu && navMenu.classList.contains('open')) {
                    navMenu.classList.remove('open');
                    if (hamburger) hamburger.classList.remove('open');
                    document.body.style.overflow = '';
                }
            }
            prevWidth = w;
        });
    };

    // Initial run
    loadComponent('header', 'assets/components/header.html');
    loadComponent('footer', 'assets/components/footer.html');
    initSmoothScroll();
    initReveal();
    initSlider();
    initMarquee();
    initWhatsAppCTA();
    initResizeNav();
});
