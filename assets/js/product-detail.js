/* ── ASKARINDO GROUP PRODUCT DETAIL LOGIC ── */

function toggleGroup(btn) {
    const body = btn.nextElementSibling;
    const isOpen = body.classList.contains('open');
    // Close other groups if needed (optional)
    // btn.parentElement.parentElement.querySelectorAll('.spec-group-body').forEach(b => b.classList.remove('open'));
    // btn.parentElement.parentElement.querySelectorAll('.spec-group-header').forEach(h => h.classList.remove('active'));
    
    body.classList.toggle('open', !isOpen);
    btn.classList.toggle('active', !isOpen);
}

document.addEventListener('DOMContentLoaded', () => {
    /* ── SPEC ACCORDION INITIALIZATION (if needed beyond inline) ── */
    // This is handled by toggleGroup(btn) inline currently, but can be moved to listeners here.

    /* ── IMAGE SLIDER ── */
    const track    = document.getElementById('sliderTrack');
    const viewport = document.getElementById('sliderViewport');
    const dotsWrap = document.getElementById('sliderDots');
    const btnPrev  = document.getElementById('btnPrev');
    const btnNext  = document.getElementById('btnNext');

    if (!track || !viewport) return;

    const slides = track.querySelectorAll('.slide');
    const total  = slides.length;
    let current  = 0;
    let startX   = 0;
    let isDragging = false;
    let dragDelta  = 0;

    if (dotsWrap) {
        dotsWrap.innerHTML = ''; // Clear existing
        slides.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
            dot.onclick   = () => goTo(i);
            dotsWrap.appendChild(dot);
        });
    }

    function goTo(idx) {
        idx = Math.max(0, Math.min(total - 1, idx));
        current = idx;
        track.style.transform = `translateX(-${current * 100}%)`;
        
        if (dotsWrap) {
            dotsWrap.querySelectorAll('.slider-dot').forEach((d, i) => {
                d.classList.remove('active', 'near', 'near2');
                if (i === current) d.classList.add('active');
                else if (i === current - 1 || i === current + 1) d.classList.add('near');
                else if (i === current - 2 || i === current + 2) d.classList.add('near2');
            });
        }
    }

    if (btnPrev) btnPrev.onclick = () => goTo(current - 1);
    if (btnNext) btnNext.onclick = () => goTo(current + 1);

    function onStart(x) { 
        startX = x; 
        isDragging = true; 
        dragDelta = 0; 
        track.style.transition = 'none'; 
    }
    
    function onMove(x) { 
        if (!isDragging) return; 
        dragDelta = x - startX; 
        track.style.transform = `translateX(calc(-${current * 100}% + ${dragDelta}px))`; 
    }
    
    function onEnd() {
        if (!isDragging) return;
        isDragging = false;
        track.style.transition = 'transform .45s cubic-bezier(.4, 0, .2, 1)';
        const threshold = viewport.offsetWidth * 0.2;
        if (dragDelta < -threshold) goTo(current + 1);
        else if (dragDelta > threshold) goTo(current - 1);
        else goTo(current);
    }

    viewport.addEventListener('mousedown',  e => onStart(e.clientX));
    window.addEventListener('mousemove',    e => onMove(e.clientX));
    window.addEventListener('mouseup',      onEnd);
    
    viewport.addEventListener('touchstart', e => onStart(e.touches[0].clientX), { passive: true });
    viewport.addEventListener('touchmove',  e => onMove(e.touches[0].clientX),  { passive: true });
    viewport.addEventListener('touchend',    onEnd);

    // Keyboard navigation
    document.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') { if (btnPrev) btnPrev.click(); }
        else if (e.key === 'ArrowRight') { if (btnNext) btnNext.click(); }
    });

    // Auto-init
    goTo(0);
});
