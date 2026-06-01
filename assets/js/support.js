/* ── ASKARINDO GROUP SUPPORT PAGE LOGIC ── */

/* GOOGLE REVIEW */
function openGoogleReview() {
    const WRITE_REVIEW_URL =
        'https://www.google.com/maps/place/Askarindo+Group/@-7.3236696,112.7748167,17z/' +
        'data=!4m6!3m5!1s0x2dd7fb84f9cf161b:0xc13bd5eb7af30dbe!8m2!3d-7.3236696!4d112.777397' +
        '!16s%2Fg%2F11myv2mn1l?entry=ttu&action=write-review';
    const ua = navigator.userAgent;
    if (/Android/i.test(ua)) {
        const intentUrl =
            'intent://maps.google.com/maps?q=place_id:0x2dd7fb84f9cf161b:0xc13bd5eb7af30dbe&action=write-review' +
            '#Intent;scheme=https;package=com.google.android.apps.maps;' +
            'S.browser_fallback_url=' + encodeURIComponent(WRITE_REVIEW_URL) + ';end';
        window.location.href = intentUrl;
    } else if (/iPhone|iPad|iPod/i.test(ua)) {
        const fallback = setTimeout(() => { window.open(WRITE_REVIEW_URL, '_blank'); }, 1200);
        window.location.href =
            'comgooglemaps://?q=place_id:0x2dd7fb84f9cf161b:0xc13bd5eb7af30dbe&action=write-review';
        window.addEventListener('blur', () => clearTimeout(fallback), { once: true });
    } else {
        window.open(WRITE_REVIEW_URL, '_blank');
    }
}

/* FORM VALIDATION */
document.addEventListener('DOMContentLoaded', () => {
    const selectEl      = document.getElementById('csubject');
    const customInput   = document.getElementById('csubject-custom');
    const backBtn       = document.getElementById('lainnya-back');
    const contactForm   = document.getElementById('contactForm');
    const submitBtn      = document.getElementById('submitBtn');
    let   isCustomMode  = false;

    if (!contactForm) return;

    function enterCustomMode() {
        isCustomMode = true;
        selectEl.style.display      = 'none';
        customInput.classList.add('visible');
        backBtn.style.display       = 'flex';
        customInput.focus();
        setFieldState('subject', null);
    }

    function exitCustomMode() {
        isCustomMode = false;
        selectEl.style.display      = '';
        customInput.classList.remove('visible');
        backBtn.style.display       = 'none';
        customInput.value           = '';
        selectEl.value              = '';
        setFieldState('subject', null);
    }

    if (selectEl) {
        selectEl.addEventListener('change', () => {
            if (selectEl.value === '__lainnya__') enterCustomMode();
        });
    }
    if (backBtn) backBtn.addEventListener('click', exitCustomMode);

    function setFieldState(field, state, message) {
        const fg   = document.getElementById('fg-' + field);
        const err  = document.getElementById('err-' + field);
        const icon = document.getElementById('icon-' + field);
        if (!fg) return;

        fg.classList.remove('has-error', 'has-success');
        if (state === 'error') {
            fg.classList.add('has-error');
            if (err) {
                err.querySelector('span').textContent = message || '';
                err.classList.add('show');
            }
            if (icon) icon.className = 'field-icon fas fa-times';
        } else if (state === 'success') {
            fg.classList.add('has-success');
            if (err) err.classList.remove('show');
            if (icon) icon.className = 'field-icon fas fa-check';
        } else {
            if (err) err.classList.remove('show');
            if (icon) icon.className = 'field-icon fas fa-check';
        }
    }

    function validateName() {
        const val = document.getElementById('cname').value.trim();
        if (!val) { setFieldState('name', 'error', 'Nama lengkap wajib diisi.'); return false; }
        if (val.length < 2) { setFieldState('name', 'error', 'Nama minimal 2 karakter.'); return false; }
        if (/\d/.test(val)) { setFieldState('name', 'error', 'Nama tidak boleh mengandung angka.'); return false; }
        setFieldState('name', 'success'); return true;
    }

    function validateEmail() {
        const val = document.getElementById('cemail').value.trim();
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!val) { setFieldState('email', 'error', 'Email wajib diisi.'); return false; }
        if (!emailRe.test(val)) { setFieldState('email', 'error', 'Format email tidak valid.'); return false; }
        setFieldState('email', 'success'); return true;
    }

    function validatePhone() {
        const raw = document.getElementById('cphone').value.trim();
        const digits = raw.replace(/[\s\-\+\(\)]/g, '');
        if (!raw) { setFieldState('phone', 'error', 'Nomor telepon wajib diisi.'); return false; }
        if (!/^[\d\s\-\+\(\)]+$/.test(raw)) { setFieldState('phone', 'error', 'Nomor telepon tidak valid.'); return false; }
        if (digits.length < 9) { setFieldState('phone', 'error', 'Terlalu pendek.'); return false; }
        setFieldState('phone', 'success'); return true;
    }

    function validateSubject() {
        if (isCustomMode) {
            const val = customInput.value.trim();
            if (!val || val.length < 3) { setFieldState('subject', 'error', 'Isi subjek minimal 3 karakter.'); return false; }
        } else {
            if (!selectEl.value || selectEl.value === '__lainnya__') { setFieldState('subject', 'error', 'Pilih subjek.'); return false; }
        }
        setFieldState('subject', 'success'); return true;
    }

    function validateMessage() {
        const val = document.getElementById('cmessage').value.trim();
        if (!val || val.length < 10) { setFieldState('message', 'error', 'Pesan minimal 10 karakter.'); return false; }
        setFieldState('message', 'success'); return true;
    }

    ['cname','cemail','cphone','cmessage'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('blur', () => {
                if(id==='cname') validateName();
                if(id==='cemail') validateEmail();
                if(id==='cphone') validatePhone();
                if(id==='cmessage') validateMessage();
            });
            el.addEventListener('input', () => setFieldState(id.substring(1), null));
        }
    });

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const ok = [validateName(), validateEmail(), validatePhone(), validateSubject(), validateMessage()].every(Boolean);
        if (!ok) return;

        const name    = document.getElementById('cname').value.trim();
        const email   = document.getElementById('cemail').value.trim();
        const phone   = document.getElementById('cphone').value.trim();
        const subject = isCustomMode ? customInput.value.trim() : selectEl.value;
        const message = document.getElementById('cmessage').value.trim();

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';

        const txt = encodeURIComponent(
            `━━━ PERTANYAAN BARU — ASKARINDO GROUP ━━━\n\n` +
            `━━━ DATA DIRI ━━━\n` +
            `Nama      : ${name}\n` +
            `Email     : ${email}\n` +
            `Telepon   : ${phone}\n\n` +
            `━━━ PERIHAL ━━━\n` +
            `Subjek    : ${subject}\n\n` +
            `━━━ PESAN ━━━\n` +
            `${message}\n\n` +
            `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
            `Pesan dikirim otomatis melalui website Askarindo Group.`
        );

        setTimeout(() => {
            window.open(`https://wa.me/6285854542007?text=${txt}`, '_blank');
            const toast = document.getElementById('toast');
            if (toast) {
                toast.classList.add('show');
                setTimeout(() => toast.classList.remove('show'), 3500);
            }
            contactForm.reset();
            if (isCustomMode) exitCustomMode();
            ['name','email','phone','subject','message'].forEach(f => setFieldState(f, null));
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Kirim Pesan';
        }, 600);
    });
});
