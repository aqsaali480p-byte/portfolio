var EMAIL = 'aqsaali380p@gmail.com';
var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var pages = Array.prototype.slice.call(document.querySelectorAll('.page'));
var wipe = document.getElementById('wipe');

/* ---------- Loader ---------- */
function hideLoader() { document.getElementById('loader').classList.add('done'); }
window.addEventListener('load', function () { setTimeout(hideLoader, 350); });
setTimeout(hideLoader, 4000);

/* ---------- Light / dark theme ---------- */
var root = document.documentElement;
var themeBtn = document.getElementById('theme');
function paintThemeIcon() {
  var dark = root.getAttribute('data-theme') === 'dark';
  themeBtn.innerHTML = '<i class="bi ' + (dark ? 'bi-sun' : 'bi-moon-stars') + '"></i>';
}
themeBtn.addEventListener('click', function () {
  var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch (e) {}
  paintThemeIcon();
});
paintThemeIcon();

/* ---------- Page router with wipe transition ---------- */
function currentId() {
  var id = (location.hash || '#home').slice(1);
  return document.getElementById('page-' + id) ? id : 'home';
}
function showPage() {
  var id = currentId();
  var el = document.getElementById('page-' + id);
  pages.forEach(function (p) { p.hidden = (p !== el); });
  document.title = el.getAttribute('data-title') + ' | Aqsa Ali';
  document.querySelectorAll('[data-page]').forEach(function (a) {
    a.classList.toggle('active', a.getAttribute('data-page') === id);
  });
  document.querySelectorAll('.nav-group').forEach(function (g) {
    g.querySelector('.nav-link').classList.toggle('active', !!g.querySelector('.dropdown-item.active'));
  });
  var menu = document.getElementById('menu');
  if (menu && menu.classList.contains('show') && window.bootstrap) {
    bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }
  window.scrollTo(0, 0);
  setTimeout(checkReveal, 60);
}
var first = true;
window.addEventListener('hashchange', function () {
  if (reduce) { showPage(); return; }
  wipe.classList.remove('go');
  void wipe.offsetWidth;
  wipe.classList.add('go');
  setTimeout(showPage, 330);
});
showPage();
first = false;

/* ---------- Reveal on scroll ---------- */
var io = null;
function checkReveal() {
  var els = document.querySelectorAll('.page:not([hidden]) .rv:not(.in)');
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); startCounters(); return; }
  if (!io) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); startCounters(); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  }
  els.forEach(function (e) { io.observe(e); });
}
checkReveal();

/* ---------- Counters ---------- */
function startCounters() {
  document.querySelectorAll('.page:not([hidden]) .rv.in .count:not(.done)').forEach(function (c) {
    c.classList.add('done');
    var to = parseInt(c.getAttribute('data-to'), 10), n = 0;
    if (reduce) { c.textContent = to; return; }
    var step = Math.max(1, Math.ceil(to / 30));
    var t = setInterval(function () { n += step; if (n >= to) { n = to; clearInterval(t); } c.textContent = n; }, 45);
  });
}

/* ---------- Typing effect ---------- */
var roles = ['Web Developer', 'Freelancer', 'Software Engineering Student', 'Front-end Builder'];
var typed = document.getElementById('typed');
(function type() {
  if (reduce) { typed.textContent = roles[0]; return; }
  var ri = 0, ci = 0, del = false;
  function tick() {
    var word = roles[ri];
    typed.textContent = word.slice(0, ci);
    if (!del && ci < word.length) { ci++; setTimeout(tick, 85); }
    else if (!del) { del = true; setTimeout(tick, 1400); }
    else if (ci > 0) { ci--; setTimeout(tick, 45); }
    else { del = false; ri = (ri + 1) % roles.length; setTimeout(tick, 300); }
  }
  tick();
})();

/* ---------- 3D tilt on cards ---------- */
if (!reduce && window.matchMedia('(hover: hover)').matches) {
  document.addEventListener('mousemove', function (e) {
    var t = e.target.closest && e.target.closest('.tilt');
    document.querySelectorAll('.tilt.on').forEach(function (x) { if (x !== t) { x.classList.remove('on'); x.classList.add('leave'); x.style.setProperty('--rx', '0deg'); x.style.setProperty('--ry', '0deg'); } });
    if (!t) return;
    var r = t.getBoundingClientRect();
    var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    t.classList.add('on'); t.classList.remove('leave');
    t.style.setProperty('--ry', (px * 8).toFixed(2) + 'deg');
    t.style.setProperty('--rx', (-py * 8).toFixed(2) + 'deg');
  });
}

/* ---------- Project filter ---------- */
var fwrap = document.getElementById('filters');
if (fwrap) fwrap.addEventListener('click', function (e) {
  var b = e.target.closest('.fbtn'); if (!b) return;
  fwrap.querySelectorAll('.fbtn').forEach(function (x) { x.classList.toggle('on', x === b); });
  var f = b.getAttribute('data-f');
  document.querySelectorAll('#pgrid .pcol').forEach(function (c, i) {
    var show = f === 'all' || c.getAttribute('data-cat') === f;
    c.classList.toggle('off', !show);
    if (show) { c.classList.remove('pop'); void c.offsetWidth; c.style.animationDelay = (i * 0.06) + 's'; c.classList.add('pop'); c.querySelector('.rv').classList.add('in'); }
  });
});

/* ---------- Scroll: progress bar, navbar shadow, back to top ---------- */
var bar = document.getElementById('progress'), nav = document.querySelector('.navbar'), totop = document.getElementById('totop');
function onScroll() {
  var h = document.documentElement;
  var max = h.scrollHeight - h.clientHeight;
  bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
  nav.classList.toggle('scrolled', h.scrollTop > 10);
  totop.classList.toggle('show', h.scrollTop > 500);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
totop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

/* ---------- Footer year ---------- */
document.getElementById('yr').textContent = new Date().getFullYear();

/* ---------- Copy helpers ---------- */
function copyText(text, btn, done) {
  var reset = btn.textContent;
  function ok() { btn.textContent = done || 'Copied!'; setTimeout(function () { btn.textContent = reset; }, 2000); }
  function fail() { btn.textContent = 'Select and copy'; setTimeout(function () { btn.textContent = reset; }, 2500); }
  try { navigator.clipboard.writeText(text).then(ok, fail); } catch (e) { fail(); }
}
document.querySelectorAll('.copy-email').forEach(function (b) {
  b.addEventListener('click', function () { copyText(EMAIL, b); });
});

/* ---------- Contact form (no server: prepares your message) ---------- */
var form = document.getElementById('contact-form');
form.addEventListener('submit', function (e) {
  e.preventDefault();
  var name = form.elements.name.value.trim();
  var from = form.elements.email.value.trim();
  var topic = form.elements.topic.value;
  var msg = form.elements.message.value.trim();
  var text = 'To: ' + EMAIL + '\nSubject: ' + topic + ' (from ' + name + ')\n\n' + msg + '\n\nReply to: ' + from;
  document.getElementById('prepared-text').value = text;
  document.getElementById('prepared').hidden = false;
  var link = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(topic + ' (from ' + name + ')') +
             '&body=' + encodeURIComponent(msg + '\n\nReply to: ' + from);
  document.getElementById('open-mail').setAttribute('href', link);
  document.getElementById('prepared').scrollIntoView({ behavior: 'smooth', block: 'center' });
});
document.getElementById('copy-msg').addEventListener('click', function () {
  copyText(document.getElementById('prepared-text').value, this);
});
