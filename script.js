/* ========== YEAR ========== */
document.getElementById('year').textContent = new Date().getFullYear();

/* ========== TYPING EFFECT ========== */
(function typed() {
    const roles = [
        'Building modern web apps',
        'Django • Python • React',
        'Data Visualization Dashboards',
        'Creating fast & accessible UI'
    ];
    let i = 0,
        pos = 0,
        forward = true;
    const el = document.getElementById('typedRole');

    function step() {
        const role = roles[i];
        if (forward) {
            pos++;
            el.textContent = role.slice(0, pos);
            if (pos === role.length) { forward = false;
                setTimeout(step, 1200); return; }
        } else {
            pos--;
            el.textContent = role.slice(0, pos);
            if (pos === 0) { forward = true;
                i = (i + 1) % roles.length; }
        }
        setTimeout(step, forward ? 60 : 30);
    }
    step();
})();

/* ========== SCROLL REVEAL ========== */
const reveals = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible');
            obs.unobserve(e.target); }
    });
}, { threshold: 0.12 });
reveals.forEach(r => obs.observe(r));

/* ========== CONTACT FORM ========== */
function handleContact(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const subject = encodeURIComponent('Portfolio contact from ' + name);
    const body = encodeURIComponent(message + "\n\nContact: " + email);
    window.location.href = `mailto:kumarimuskan8182@gmail.com?subject=${subject}&body=${body}`;
}

/* ========== CV DOWNLOAD ========== */
function downloadCV() {
    const cvName = 'CV_MUSKANSONI_PY.pdf';
    fetch(cvName, { method: 'HEAD' }).then(res => {
        if (res.ok) window.location.href = cvName;
        else alert('CV not found. Place "' + cvName + '" next to index.html.');
    }).catch(() => alert('CV not found.'));
}

/* ========== SCROLL TO CONTACT ========== */
function scrollToContact() {
    document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' });
}

/* ========== ACCESSIBILITY ICON BTN ========== */
document.querySelectorAll('.icon-btn').forEach(btn => {
    btn.setAttribute('tabindex', '0');
    btn.addEventListener('keypress', e => { if (e.key === 'Enter') btn.click(); });
});