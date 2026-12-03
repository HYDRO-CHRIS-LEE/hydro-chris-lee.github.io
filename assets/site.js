/* Shared behaviour: theme, figure mode, clock, nav, mobile menu, data rendering, lightbox, filters. */
(function () {
  'use strict';
  var root = document.documentElement;
  var THEME_KEY = 'jl-theme';
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  };
  var pad2 = function (n) { return String(n).padStart(2, '0'); };

  /* ── theme ── */
  function themeLabel() {
    var isLight = root.classList.contains('light');
    document.querySelectorAll('img[data-src-light][data-src-dark]').forEach(function (im) { var s = im.getAttribute(isLight ? 'data-src-light' : 'data-src-dark'); if (im.getAttribute('src') !== s) im.setAttribute('src', s); });
    document.querySelectorAll('[data-theme-label]').forEach(function (el) { el.textContent = isLight ? 'Dark' : 'Light'; });
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) { b.setAttribute('aria-pressed', String(isLight)); });
  }
  document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      root.classList.toggle('light');
      try { localStorage.setItem(THEME_KEY, root.classList.contains('light') ? 'light' : 'dark'); } catch (e) {}
      themeLabel();
    });
  });
  themeLabel();

  /* ── clock (Irvine, CA) ── */
  var clocks = document.querySelectorAll('[data-clock]');
  if (clocks.length) {
    var fmt = new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/Los_Angeles', timeZoneName: 'short' });
    var tick = function () {
      var s = fmt.format(new Date()).replace(',', '');
      clocks.forEach(function (el) { el.textContent = s; });
    };
    tick(); setInterval(tick, 30000);
  }

  /* ── nav scrolled state ── */
  var nav = document.querySelector('.topnav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 8); };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ── mobile menu ── */
  var menuBtn = document.querySelector('[data-menu-toggle]');
  var menu = document.querySelector('.mobile-menu');
  if (menuBtn && menu) {
    var setMenu = function (open) {
      menu.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };
    menuBtn.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    window.addEventListener('resize', function () { if (window.innerWidth > 800) setMenu(false); });
  }

  /* ── publications (rendered from assets/publications.js) ── */
  var pubRoot = document.getElementById('pubs-root');
  if (pubRoot && window.PUBLICATIONS) {
    var P = window.PUBLICATIONS;
    var linkList = function (links) {
      if (!links || !links.length) return '';
      return '<div class="pub-links">' + links.map(function (l) {
        return '<a class="link" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a>';
      }).join('') + '</div>';
    };
    var group = function (title, idx, rows, emptyText, render) {
      var html = '<section class="section" data-od-id="pubs-' + idx + '">' +
        '<div class="sec-head"><span class="idx">' + esc(idx) + '</span><h2>' + esc(title) + '</h2>' +
        '<span class="ui">' + pad2(rows.length) + '</span></div>';
      if (!rows.length) html += '<p class="empty">' + esc(emptyText) + '</p>';
      else html += '<div class="log">' + rows.map(function (r, i) { return render(r, i > 0 && String(rows[i - 1].year) === String(r.year)); }).join('') + '</div>';
      return html + '</section>';
    };
    var article = function (r, cont) {
      return '<article class="pub' + (cont ? ' pub-cont' : '') + '"><span class="mono muted">' + (cont ? '' : esc(r.year || '')) + '</span>' +
        '<div><h3>' + esc(r.title) + '</h3><p class="pub-meta">' + esc(r.authors) + (r.venue ? ' · ' + esc(r.venue) : '') + '</p>' + linkList(r.links) + '</div>' +
        '<span class="ui muted">' + esc(r.type || '') + '</span></article>';
    };
    var talk = function (r, cont) {
      return '<article class="pub' + (cont ? ' pub-cont' : '') + '"><span class="mono muted">' + (cont ? '' : esc(r.year || '')) + '</span>' +
        '<div><h3>' + esc(r.title) + '</h3><p class="pub-meta">' + esc(r.authors ? r.authors + ' · ' : '') + esc(r.event) + (r.detail ? ' · ' + esc(r.detail) : '') + '</p>' + linkList(r.links) + '</div>' +
        '<span class="ui muted">' + esc(r.code || r.type || '') + '</span></article>';
    };
    var award = function (r, cont) {
      return '<article class="pub' + (cont ? ' pub-cont' : '') + '"><span class="mono muted">' + (cont ? '' : esc(r.year || '')) + '</span>' +
        '<div><h3>' + esc(r.title) + '</h3><p class="pub-meta">' + esc(r.org) + (r.topic ? ' · ' + esc(r.topic) : '') + '</p></div>' +
        '<span class="ui muted">' + esc(r.type || 'Award') + '</span></article>';
    };
    pubRoot.innerHTML =
      group('Journal articles', '01', P.articles || [], 'Nothing listed yet.', article) +
      group('Conference presentations', '02', P.presentations || [], 'Nothing listed yet.', talk) +
      group('Awards', '03', P.awards || [], 'Nothing listed yet.', award);
    document.querySelectorAll('[data-pubs-updated]').forEach(function (el) { el.textContent = P.updated || ''; });
    document.querySelectorAll('[data-pubs-scholar]').forEach(function (el) { if (P.scholar) el.href = P.scholar; });
  }

  /* ── timeline (rendered from assets/moments.js): one group per year, newest first ── */
  var tlRoot = document.getElementById('timeline-root');
  if (tlRoot && window.MOMENTS) {
    var list = window.MOMENTS.slice().sort(function (a, b) { return String(b.sort || '').localeCompare(String(a.sort || '')); });
    var groups = [];
    list.forEach(function (m) {
      var g = groups[groups.length - 1];
      if (!g || g.year !== String(m.year)) { g = { year: String(m.year), items: [] }; groups.push(g); }
      g.items.push(m);
    });
    tlRoot.innerHTML = groups.map(function (g) {
      var prevMonth = null;
      var rows = g.items.map(function (m, i) {
        var showMonth = !!m.month && m.month !== prevMonth;
        if (m.month) prevMonth = m.month;
        var images = m.images || [];
        var imgs = images.map(function (im) {
          return '<figure class="tl-fig"><img src="' + esc(im.src) + '" width="' + esc(im.width) + '" height="' + esc(im.height) + '" alt="' + esc(im.alt || m.title) + '" loading="lazy" data-lightbox data-caption="' + esc(im.caption || m.title) + '"></figure>';
        }).join('');
        var media = imgs ? '<div class="tl-media' + (images.length > 1 ? ' tl-multi' : '') + '">' + imgs + '</div>' : '';
        return '<article class="tl-item' + (imgs ? '' : ' tl-text') + '" data-od-id="moment-' + esc(m.id || (g.year + '-' + (i + 1))) + '">' +
          '<span class="tl-month" aria-label="' + esc(m.month ? m.month + ' ' + g.year : g.year) + '">' + (showMonth ? esc(m.month) : '') + '</span>' +
          '<div class="tl-axis" aria-hidden="true"></div>' + media +
          '<div class="tl-body"><h3>' + esc(m.title) + '</h3>' + (m.text ? '<p>' + esc(m.text) + '</p>' : '') +
          (m.tag ? '<span class="ui muted tl-tag">' + esc(m.tag) + '</span>' : '') + '</div></article>';
      }).join('');
      return '<section class="tl-group" data-od-id="timeline-' + esc(g.year) + '"><h2 class="tl-year">' + esc(g.year) + '</h2><div class="tl-items">' + rows + '</div></section>';
    }).join('');
    document.querySelectorAll('[data-tl-count]').forEach(function (el) { el.textContent = pad2(list.length) + ' entries · ' + pad2(groups.length) + ' years'; });
  }

  /* ── lightbox (after data rendering so generated images are included) ── */
  var items = Array.prototype.slice.call(document.querySelectorAll('img[data-lightbox]'));
  if (items.length) {
    var lb = document.createElement('div');
    lb.className = 'lb';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Image viewer');
    lb.innerHTML =
      '<span class="lb-count mono" data-lb-count></span>' +
      '<button class="lb-btn lb-close" type="button" aria-label="Close" data-lb-close>×</button>' +
      '<button class="lb-btn lb-prev" type="button" aria-label="Previous" data-lb-prev>←</button>' +
      '<div class="lb-stage"><img alt="" data-lb-img><p class="lb-cap" data-lb-cap></p></div>' +
      '<button class="lb-btn lb-next" type="button" aria-label="Next" data-lb-next>→</button>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector('[data-lb-img]');
    var lbCap = lb.querySelector('[data-lb-cap]');
    var lbCount = lb.querySelector('[data-lb-count]');
    var current = 0, lastFocus = null;

    var show = function (i) {
      current = (i + items.length) % items.length;
      var el = items[current];
      lbImg.src = el.currentSrc || el.src;
      lbImg.alt = el.alt || '';
      lbCap.textContent = el.getAttribute('data-caption') || el.alt || '';
      lbCount.textContent = pad2(current + 1) + ' / ' + pad2(items.length);
    };
    var open = function (i) {
      lastFocus = document.activeElement;
      show(i); lb.classList.add('open');
      document.body.style.overflow = 'hidden';
      lb.querySelector('[data-lb-close]').focus();
    };
    var close = function () {
      lb.classList.remove('open');
      document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };
    items.forEach(function (el, i) {
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
      el.addEventListener('click', function () { open(i); });
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); } });
    });
    lb.querySelector('[data-lb-close]').addEventListener('click', close);
    lb.querySelector('[data-lb-prev]').addEventListener('click', function () { show(current - 1); });
    lb.querySelector('[data-lb-next]').addEventListener('click', function () { show(current + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    });
  }

  /* ── scroll-spy for in-page subnav (.subnav a[href^="#"]) ── */
  var spyLinks = Array.prototype.slice.call(document.querySelectorAll('.subnav a[href^="#"]'));
  if (spyLinks.length && 'IntersectionObserver' in window) {
    var spyTargets = spyLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); }).filter(Boolean);
    var setCurrent = function (id) {
      spyLinks.forEach(function (a) {
        if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    };
    var visible = {};
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting ? e.boundingClientRect.top : null; });
      var best = null;
      spyTargets.forEach(function (t) { if (visible[t.id] != null && (best == null || visible[t.id] < visible[best])) best = t.id; });
      if (best) setCurrent(best);
    }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 });
    spyTargets.forEach(function (t) { spy.observe(t); });
    if (spyTargets.length) setCurrent(spyTargets[0].id);
  }

  /* ── panel tabs: [data-tab-for] buttons switch [data-tab-panel] panels inside a [data-tabs] group ── */
  document.querySelectorAll('[data-tabs]').forEach(function (group) {
    var btns = group.querySelectorAll('[data-tab-for]');
    var panels = group.querySelectorAll('[data-tab-panel]');
    var pick = function (id) {
      btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-tab-for') === id)); });
      panels.forEach(function (p) { p.hidden = p.getAttribute('data-tab-panel') !== id; });
    };
    btns.forEach(function (b) { b.addEventListener('click', function () { pick(b.getAttribute('data-tab-for')); }); });
    if (btns.length) pick(btns[0].getAttribute('data-tab-for'));
  });

  /* ── filters (research page) ── */
  var tabs = document.querySelectorAll('[data-filter]');
  if (tabs.length) {
    var targets = document.querySelectorAll('[data-kind]');
    var counted = Array.prototype.filter.call(targets, function (el) { return !el.hasAttribute('data-nocount'); });
    var apply = function (kind) {
      tabs.forEach(function (t) { t.setAttribute('aria-pressed', String(t.getAttribute('data-filter') === kind)); });
      targets.forEach(function (el) { el.hidden = kind !== 'all' && el.getAttribute('data-kind') !== kind; });
      var count = document.querySelector('[data-filter-count]');
      if (count) {
        var n = counted.filter(function (el) { return !el.hidden; }).length;
        count.textContent = pad2(n) + (n === 1 ? ' project' : ' projects');
      }
    };
    tabs.forEach(function (t) { t.addEventListener('click', function () { apply(t.getAttribute('data-filter')); }); });
    apply('all');
  }
  /* ── email links: copy the address and show a toast, then let mailto open the mail app ── */
  var mailLinks = document.querySelectorAll('[data-copy-email]');
  if (mailLinks.length) {
    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.setAttribute('data-od-id', 'email-toast');
    document.body.appendChild(toast);
    var hideTimer;
    var show = function (msg) {
      toast.textContent = msg;
      toast.classList.add('is-on');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(function () { toast.classList.remove('is-on'); }, 2600);
    };
    var copyText = function (text) {
      if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
      return new Promise(function (res, rej) {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy') ? res() : rej(); } catch (e) { rej(e); }
        document.body.removeChild(ta);
      });
    };
    mailLinks.forEach(function (a) {
      a.addEventListener('click', function () {
        var addr = a.getAttribute('href').replace(/^mailto:/, '');
        copyText(addr).then(function () { show(addr + ' copied'); }, function () { show(addr); });
      });
    });
  }
})();
