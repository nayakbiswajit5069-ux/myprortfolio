/* Biswajit Nayak portfolio script.
   Order: theme, copy email, effects (progress, cursor, typing, reveal, counters), projects + windows, contact form, 3D scene. */
(function () {
  'use strict';

  var EMAIL = 'nayakbiswajit5069@gmail.com';
  var WEB3FORMS_KEY = ''; // optional: paste your free Web3Forms access key here (web3forms.com) to use it instead of FormSubmit // also change the text inside <code id="addr"> in index.html
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- Theme ---------- */
  var applyScene = function () {};
  var themeBtn = $('#theme');
  function isLight() { return root.getAttribute('data-theme') === 'light'; }
  function syncThemeBtn() {
    themeBtn.setAttribute('aria-label', isLight() ? 'Switch to dark theme' : 'Switch to light theme');
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isLight() ? '#F3F5FC' : '#0B0E1C');
  }
  themeBtn.addEventListener('click', function () {
    var next = isLight() ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    syncThemeBtn(); applyScene();
  });
  syncThemeBtn();

  /* ---------- Copy email ---------- */
  var copyBtn = $('#copy'), addr = $('#addr'), live = $('#live');
  addr.textContent = EMAIL;
  copyBtn.addEventListener('click', function () {
    function done(ok) {
      copyBtn.textContent = ok ? 'Copied' : 'Press Ctrl+C';
      live.textContent = ok ? 'Email copied' : 'Email selected';
      setTimeout(function () { copyBtn.textContent = 'Copy email'; }, 1800);
    }
    function select() {
      var r = document.createRange(); r.selectNodeContents(addr);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); done(false);
    }
    try { navigator.clipboard.writeText(EMAIL).then(function () { done(true); }, select); } catch (e) { select(); }
  });

  /* ---------- Scroll progress bar ---------- */
  var bar = $('#progress');
  function onScrollBar() {
    var h = root.scrollHeight - window.innerHeight;
    bar.style.setProperty('--p', h > 0 ? Math.min(1, window.scrollY / h).toFixed(4) : 0);
  }
  window.addEventListener('scroll', onScrollBar, { passive: true }); onScrollBar();

  /* ---------- Cursor glow ---------- */
  var cur = $('#cursor');
  if (!reduce && window.matchMedia('(pointer: fine)').matches) {
    var cx = 0, cy = 0, tx = 0, ty = 0, on = false;
    window.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!on) { on = true; cx = tx; cy = ty; cur.classList.add('on'); }
    });
    document.addEventListener('mouseleave', function () { cur.classList.remove('on'); on = false; });
    (function loop() {
      cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12;
      cur.style.transform = 'translate(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px)';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Typing effect ---------- */
  var typed = $('#typed');
  if (typed && !reduce) {
    var roles = ['AI Assistant Developer', 'BCA Student', 'Web & IoT Builder'], ri = 0, ci = roles[0].length, del = true;
    (function step() {
      var word = roles[ri], delay = del ? 45 : 90;
      if (del) { ci--; if (ci <= 0) { del = false; ri = (ri + 1) % roles.length; ci = 0; delay = 350; } }
      else { ci++; if (ci >= roles[ri].length) { del = true; delay = 1900; } }
      typed.textContent = roles[ri].slice(0, ci) || '\u00a0';
      setTimeout(step, delay);
    })();
    setTimeout(function () {}, 0);
  }

  /* ---------- Reveal on scroll ---------- */
  var io = null;
  function watch(el, i) {
    if (!io) { el.classList.add('in'); return; }
    el.style.setProperty('--d', (Math.min(i || 0, 6) * 0.08) + 's');
    io.observe(el);
  }
  if ('IntersectionObserver' in window && !reduce) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  }
  $$('.reveal').forEach(function (el, i) { watch(el, 0); });
  setTimeout(function () { $$('.reveal').forEach(function (el) { el.classList.add('in'); }); }, 4000); // safety net

  /* ---------- Count-up numbers ---------- */
  var cio = ('IntersectionObserver' in window && !reduce) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target, end = +el.dataset.count, t0 = performance.now();
      cio.unobserve(el);
      (function f(now) {
        var p = Math.min(1, (now - t0) / 1200);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(f);
      })(t0);
    });
  }, { threshold: 0.6 }) : null;
  if (cio) $$('[data-count]').forEach(function (el) { el.textContent = '0'; cio.observe(el); });

  /* ---------- Marquee: duplicate the list for a seamless loop ---------- */
  var track = $('#track');
  if (track) { track.appendChild(track.firstElementChild.cloneNode(true)); track.lastElementChild.setAttribute('aria-hidden', 'true'); }

  /* ---------- Magnetic buttons ---------- */
  if (!reduce && window.matchMedia('(pointer: fine)').matches) {
    $$('.mag').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * 0.14).toFixed(1) + 'px');
        b.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * 0.2).toFixed(1) + 'px');
      });
      b.addEventListener('pointerleave', function () { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
    });
  }

  /* ---------- Tiny syntax highlighter (works offline) ---------- */
  var KW = {
    php: 'function return if else elseif foreach as while for switch case break default echo include require require_once include_once isset empty die exit true false null new class public private static use and or in throw try catch',
    js: 'const let var function return if else for while switch case break default async await new class true false null undefined of in typeof',
    sql: 'select from where inner join on and or order by group limit insert into values update set delete create table if not exists null default primary key unique constraint foreign references engine charset collate enum'
  };
  function highlight(code, lang) {
    var kw = {}; (KW[lang] || KW.js).split(' ').forEach(function (w) { kw[w] = 1; });
    var parts = ['\\/\\*[\\s\\S]*?\\*\\/', '\\/\\/[^\\n]*'];
    if (lang === 'php') parts.push('#[^\\n]*');
    if (lang === 'sql') parts.push('--[^\\n]*');
    if (lang === 'php') parts.push('<!--[\\s\\S]*?-->');
    parts.push('"(?:\\\\.|[^"\\\\])*"', "'(?:\\\\.|[^'\\\\])*'", '`(?:\\\\.|[^`\\\\])*`');
    if (lang === 'php') parts.push('<\\?php|<\\?=|\\?>', '<\\/?[a-zA-Z][\\w-]*|\\/?>');
    parts.push('\\$[A-Za-z_]\\w*', '\\b\\d+(?:\\.\\d+)?\\b', '[A-Za-z_]\\w*');
    var re = new RegExp(parts.join('|'), lang === 'sql' ? 'gi' : 'g'), out = '', last = 0, m;
    while ((m = re.exec(code))) {
      var t = m[0], c = null, nx = code.charAt(re.lastIndex);
      out += esc(code.slice(last, m.index));
      if (/^(\/\*|\/\/|#|--|<!--)/.test(t)) c = 'c';
      else if (/^["'`]/.test(t)) c = 's';
      else if (/^<\?|^\?>|^<\/?[a-zA-Z]|^\/?>$/.test(t)) c = 't';
      else if (t.charAt(0) === '$') c = 'v';
      else if (/^\d/.test(t)) c = 'n';
      else if (kw[lang === 'sql' ? t.toLowerCase() : t]) c = 'k';
      else if (nx === '(') c = 'f';
      out += c ? '<span class="tk-' + c + '">' + esc(t) + '</span>' : esc(t);
      last = re.lastIndex;
    }
    return out + esc(code.slice(last));
  }

  /* ---------- Projects: cards ---------- */
  var P = window.PROJECTS || [];
  var grid = $('#grid');
  var chipsOf = function (p, n) { return (p.stack || []).slice(0, n).map(function (s) { return '<span>' + esc(s) + '</span>'; }).join(''); };
  P.forEach(function (p, i) {
    var w = document.createElement('div');
    w.className = 'cwrap reveal' + (p.featured ? ' featured' : '');
    w.dataset.cat = p.cat;
    var thumb = p.cover
      ? '<div class="thumb has-img"><img src="' + esc(p.cover) + '" alt="" loading="lazy"><span class="k">' + esc(p.kicker) + '</span></div>'
      : '<div class="thumb" style="--c1:' + p.c1 + ';--c2:' + p.c2 + '"><svg viewBox="0 0 24 24" aria-hidden="true">' +
        p.icon.split('|').map(function (d) { return '<path d="' + d + '"/>'; }).join('') + '</svg><span class="k">' + esc(p.kicker) + '</span></div>';
    w.innerHTML = '<a class="card" href="#project-' + p.id + '" data-id="' + p.id + '">' + thumb +
      '<div class="meta"><h3>' + esc(p.title) + '</h3><p>' + esc(p.summary) + '</p>' +
      (p.stack && p.stack.length ? '<div class="mchips">' + chipsOf(p, 4) + '</div>' : '') +
      '<span class="more">View project</span></div></a>';
    grid.appendChild(w); watch(w, i);
  });

  /* card tilt */
  if (!reduce) {
    $$('.card').forEach(function (c) {
      c.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch') return;
        var r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = 'perspective(900px) rotateY(' + (px * 12).toFixed(2) + 'deg) rotateX(' + (-py * 12).toFixed(2) + 'deg)';
        c.style.setProperty('--gx', ((px + 0.5) * 100).toFixed(1) + '%');
        c.style.setProperty('--gy', ((py + 0.5) * 100).toFixed(1) + '%');
      });
      c.addEventListener('pointerleave', function () { c.style.transform = ''; });
    });
  }

  /* filters */
  $$('.chipbtn').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.chipbtn').forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('on'); b.setAttribute('aria-pressed', 'true');
      var f = b.dataset.filter;
      $$('.cwrap').forEach(function (w) {
        var show = f === 'all' || w.dataset.cat === f;
        w.hidden = !show; if (show) w.classList.add('in');
      });
    });
  });

  /* ---------- Project window ---------- */
  var pm = $('#pm'), tabsEl = $('#pm-tabs'), bodyEl = $('#pm-body'), current = null, lastCard = null;
  function lock(on) { root.classList.toggle('lock', on); }

  function overview(p) {
    var left = '', right = '';
    left += (p.about || []).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('');
    if (p.cover) left += '<img class="cover" src="' + esc(p.cover) + '" alt="' + esc(p.title) + ' screenshot" data-open="0">';
    var btns = '';
    if (p.repo) btns += '<a class="btn solid small" href="' + esc(p.repo) + '" target="_blank" rel="noopener">View on GitHub</a> ';
    if (p.demo) btns += '<a class="btn small" href="' + esc(p.demo) + '" target="_blank" rel="noopener">Live demo</a>';
    left += btns ? '<div class="row">' + btns + '</div>' : '';
    right += '<h4>At a glance</h4><dl class="pfacts">' + (p.facts || []).map(function (f) { return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>';
    if (p.stats && p.stats.length) right += '<div class="pstats">' + p.stats.map(function (s) { return '<div><strong>' + esc(s[0]) + '</strong><span>' + esc(s[1]) + '</span></div>'; }).join('') + '</div>';
    if (p.stack && p.stack.length) right += '<h4>Built with</h4><ul class="chips">' + p.stack.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>';
    if (!p.features.length && !p.code.length && !p.gallery.length) right += '<div class="soon">Screenshots and source code for this project are coming soon.</div>';
    return '<div class="ov"><div>' + left + '</div><div>' + right + '</div></div>';
  }
  function features(p) {
    return '<div class="fgrid">' + p.features.map(function (f) { return '<div class="fitem"><h4>' + esc(f[0]) + '</h4><p>' + esc(f[1]) + '</p></div>'; }).join('') + '</div>';
  }
  function codeTab(p) {
    return '<div class="codebar" role="group" aria-label="Code files">' + p.code.map(function (c, i) {
      return '<button type="button" class="chipbtn' + (i ? '' : ' on') + '" data-ci="' + i + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + esc(c.name) + '</button>';
    }).join('') + '</div><div id="codeview"></div>';
  }
  function showCode(p, i) {
    var c = p.code[i];
    $('#codeview').innerHTML = '<p class="codenote">' + esc(c.note) + '</p><div class="codebox"><div class="codehead"><code>' + esc(c.path) + ' &middot; lines ' + esc(c.lines) +
      '</code><button type="button" class="btn small" id="copycode">Copy code</button></div><pre class="src" tabindex="0"><code>' + highlight(c.code, c.lang) + '</code></pre></div>';
    $('#copycode').addEventListener('click', function () {
      var b = this;
      function ok(t) { b.textContent = t; setTimeout(function () { b.textContent = 'Copy code'; }, 1600); }
      try { navigator.clipboard.writeText(c.code).then(function () { ok('Copied'); }, function () { ok('Select and copy'); }); } catch (e) { ok('Select and copy'); }
    });
  }
  function outputTab(p) {
    return '<div class="shots">' + p.gallery.map(function (g, i) {
      return '<button type="button" class="shot" data-open="' + i + '"><img src="' + esc(g.src) + '" alt="' + esc(g.cap) + '" loading="lazy"><span><em>' +
        (g.kind === 'render' ? 'Rendered from the code' : 'Interface preview') + '</em><br>' + esc(g.cap) + '</span></button>';
    }).join('') + '</div>' + (p.gallery_note ? '<p class="gnote">' + esc(p.gallery_note) + ' Sample data only.</p>' : '');
  }

  function openProject(id, push) {
    var p = P.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    current = p;
    $('#pm-kicker').textContent = p.kicker;
    $('#pm-title').textContent = p.title;
    var defs = [['overview', 'Overview', overview]];
    if (p.features.length) defs.push(['features', 'Features', features]);
    if (p.code.length) defs.push(['code', 'Source code', codeTab]);
    if (p.gallery.length) defs.push(['output', 'Output', outputTab]);
    tabsEl.innerHTML = defs.map(function (d, i) {
      return '<button type="button" role="tab" id="tab-' + d[0] + '" aria-selected="' + (i === 0) + '" aria-controls="pm-body" data-t="' + d[0] + '">' + d[1] + '</button>';
    }).join('');
    tabsEl._defs = defs;
    setTab('overview');
    if (!pm.open) { pm.showModal(); lock(true); }
    pm.scrollTop = 0;
    if (push && location.hash !== '#project-' + id) history.replaceState(null, '', '#project-' + id);
  }
  function setTab(name) {
    var def = tabsEl._defs.filter(function (d) { return d[0] === name; })[0] || tabsEl._defs[0];
    $$('button', tabsEl).forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.t === def[0])); });
    bodyEl.setAttribute('role', 'tabpanel'); bodyEl.setAttribute('aria-labelledby', 'tab-' + def[0]);
    bodyEl.innerHTML = '<div class="pane">' + def[2](current) + '</div>';
    bodyEl.scrollTop = 0;
    if (def[0] === 'code') showCode(current, 0);
  }
  tabsEl.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setTab(b.dataset.t); });
  tabsEl.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var bs = $$('button', tabsEl), i = bs.indexOf(document.activeElement);
    if (i < 0) return;
    var n = bs[(i + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length]; n.focus(); setTab(n.dataset.t);
  });
  bodyEl.addEventListener('click', function (e) {
    var cb = e.target.closest('[data-ci]');
    if (cb) {
      $$('[data-ci]', bodyEl).forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
      cb.classList.add('on'); cb.setAttribute('aria-pressed', 'true'); showCode(current, +cb.dataset.ci); return;
    }
    var op = e.target.closest('[data-open]');
    if (op) openLightbox(+op.dataset.open);
  });
  grid.addEventListener('click', function (e) {
    var a = e.target.closest('a.card');
    if (!a) return;
    e.preventDefault(); lastCard = a; openProject(a.dataset.id, true);
  });
  function closeProject() { if (pm.open) pm.close(); }
  $('#pm-close').addEventListener('click', closeProject);
  pm.addEventListener('click', function (e) { if (e.target === pm) closeProject(); });
  pm.addEventListener('close', function () {
    lock(false);
    if (/^#project-/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search + '#work');
    if (lastCard) lastCard.focus();
  });
  if (/^#project-/.test(location.hash)) setTimeout(function () { openProject(location.hash.slice(9), false); }, 300);

  /* ---------- Image viewer ---------- */
  var lb = $('#lb'), li = 0;
  function showImg() {
    var g = current.gallery[li] || { src: current.cover, cap: current.title };
    $('#lb-img').src = g.src; $('#lb-img').alt = g.cap;
    $('#lb-cap').textContent = g.cap + (current.gallery.length > 1 ? '  (' + (li + 1) + ' of ' + current.gallery.length + ')' : '');
    var many = current.gallery.length > 1;
    $('#lb-prev').hidden = !many; $('#lb-next').hidden = !many;
  }
  function openLightbox(i) { li = i; showImg(); lb.showModal(); }
  function stepImg(d) { var n = current.gallery.length; li = (li + d + n) % n; showImg(); }
  $('#lb-prev').addEventListener('click', function () { stepImg(-1); });
  $('#lb-next').addEventListener('click', function () { stepImg(1); });
  $('#lb-close').addEventListener('click', function () { lb.close(); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') stepImg(1); else if (e.key === 'ArrowLeft') stepImg(-1);
  });

  /* ---------- Contact form: sends the message straight to your inbox (FormSubmit.co) ---------- */
  var form = $('#cform'), note = $('#fnote');
  var sendBtn = form.querySelector('button[type="submit"]');
  function mailtoFallback(f) {
    var subject = 'Portfolio message from ' + f.name.value.trim();
    var body = f.message.value.trim() + '\n\n' + f.name.value.trim() + '\n' + f.email.value.trim();
    window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, ok = true;
    ['name', 'email', 'message'].forEach(function (k) {
      var el = f[k], bad = !el.value.trim() || (k === 'email' && !/^\S+@\S+\.\S+$/.test(el.value.trim()));
      el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
    });
    if (!ok) { note.textContent = 'Please fill in your name, a valid email and a message.'; return; }
    if (f._honey && f._honey.value) return; // spam trap
    var label = sendBtn ? sendBtn.textContent : '';
    if (sendBtn) { sendBtn.disabled = true; sendBtn.textContent = 'Sending...'; }
    note.textContent = '';
    var payload = {
      name: f.name.value.trim(), email: f.email.value.trim(), message: f.message.value.trim(),
      subject: 'Portfolio message from ' + f.name.value.trim(), _subject: 'Portfolio message from ' + f.name.value.trim(), _replyto: f.email.value.trim(), _template: 'table'
    };
    var url = 'https://formsubmit.co/ajax/' + EMAIL;
    if (WEB3FORMS_KEY) { url = 'https://api.web3forms.com/submit'; payload.access_key = WEB3FORMS_KEY; payload.from_name = 'Portfolio website'; }
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (d && (d.success === true || d.success === 'true')) {
        form.reset(); document.dispatchEvent(new Event('msgsent')); note.textContent = 'Thank you. Your message was sent and I will reply soon.';
      } else { throw new Error((d && d.message) || 'failed'); }
    }).catch(function () {
      note.textContent = 'Could not send from here, so I am opening your email app instead.';
      mailtoFallback(f);
    }).then(function () { if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = label; } });
  });

  /* ---------- 3D tilt on the portrait ---------- */
  var portrait = $('#portrait');
  if (portrait && !reduce) {
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var r = portrait.getBoundingClientRect();
      var nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.5)));
      var ny = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight * 0.5)));
      portrait.style.setProperty('--ry', (nx * 14).toFixed(2) + 'deg');
      portrait.style.setProperty('--rx', (-ny * 10).toFixed(2) + 'deg');
    });
    document.addEventListener('mouseleave', function () { portrait.style.setProperty('--ry', '0deg'); portrait.style.setProperty('--rx', '0deg'); });
  }

  /* ---------- Extra features: scroll-spy, back to top, quick jump (Ctrl+K), confetti, 3D switch ---------- */
  var calm = false;
  try { calm = localStorage.getItem('calm') === '1'; } catch (e) {}
  root.classList.toggle('calm', calm);
  window.__calm = function () { return root.classList.contains('calm'); };
  function setCalm(v) {
    root.classList.toggle('calm', v);
    try { localStorage.setItem('calm', v ? '1' : '0'); } catch (e) {}
  }

  // highlight the menu link of the section on screen
  if ('IntersectionObserver' in window) {
    var links = $$('nav.links a');
    var spy = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute('href') === '#' + x.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['about', 'skills', 'work', 'contact'].forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });
  }

  // floating buttons
  var fab = document.createElement('div'); fab.className = 'fab';
  fab.innerHTML = '<button type="button" id="qj" class="fabbtn" aria-label="Quick jump menu (Ctrl+K)"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.2-4.2"/></svg><span>Quick jump</span><kbd>Ctrl K</kbd></button>' +
    '<button type="button" id="totop" class="fabbtn round" aria-label="Back to top" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>';
  document.body.appendChild(fab);
  var totop = $('#totop');
  window.addEventListener('scroll', function () { totop.hidden = window.scrollY < 700; }, { passive: true });
  totop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

  // quick jump palette
  var pal = document.createElement('dialog'); pal.className = 'pal'; pal.setAttribute('aria-label', 'Quick jump');
  pal.innerHTML = '<input id="pq" type="text" placeholder="Jump to a section or project..." autocomplete="off" aria-label="Search"><ul id="pl" role="listbox"></ul>';
  document.body.appendChild(pal);
  var pq = $('#pq'), pl = $('#pl'), items = [], sel = 0;
  function go(id) { var el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }
  function allItems() {
    var a = [
      ['Home', 'Section', function () { go('hero'); }],
      ['About me', 'Section', function () { go('about'); }],
      ['Skills', 'Section', function () { go('skills'); }],
      ['Projects', 'Section', function () { go('work'); }],
      ['Contact', 'Section', function () { go('contact'); }]
    ];
    P.forEach(function (p) { a.push([p.title, 'Project', function () { openProject(p.id, true); }]); });
    a.push(['Switch light / dark theme', 'Action', function () { themeBtn.click(); }]);
    a.push([window.__calm() ? 'Turn 3D effects on' : 'Turn 3D effects off', 'Action', function () { setCalm(!window.__calm()); }]);
    a.push(['Copy my email address', 'Action', function () { copyBtn.click(); }]);
    return a;
  }
  function draw() {
    var q = pq.value.trim().toLowerCase();
    items = allItems().filter(function (x) { return !q || (x[0] + ' ' + x[1]).toLowerCase().indexOf(q) > -1; });
    if (sel >= items.length) sel = 0;
    pl.innerHTML = items.length ? items.map(function (x, i) {
      return '<li role="option" data-i="' + i + '" aria-selected="' + (i === sel) + '"><span>' + esc(x[0]) + '</span><em>' + x[1] + '</em></li>';
    }).join('') : '<li class="none">Nothing found</li>';
  }
  function runItem(i) { var it = items[i]; if (!it) return; pal.close(); setTimeout(it[2], 60); }
  function openPal() { if (pal.open || pm.open || lb.open) return; sel = 0; pq.value = ''; draw(); pal.showModal(); pq.focus(); }
  $('#qj').addEventListener('click', openPal);
  window.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.open ? pal.close() : openPal(); }
  });
  pq.addEventListener('input', function () { sel = 0; draw(); });
  pq.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % Math.max(1, items.length); draw(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + items.length) % Math.max(1, items.length); draw(); }
    else if (e.key === 'Enter') { e.preventDefault(); runItem(sel); }
  });
  pl.addEventListener('click', function (e) { var li = e.target.closest('li[data-i]'); if (li) runItem(+li.dataset.i); });
  pal.addEventListener('click', function (e) { if (e.target === pal) pal.close(); });

  // confetti when a message is sent
  document.addEventListener('msgsent', function () {
    if (reduce) return;
    var cols = ['#3ddbc3', '#8e7cff', '#ffb84d', '#6fc3ff'];
    for (var i = 0; i < 36; i++) {
      var c = document.createElement('i'); c.className = 'confetti';
      c.style.setProperty('--x', ((Math.random() - 0.5) * 520).toFixed(0) + 'px');
      c.style.setProperty('--y', (-120 - Math.random() * 260).toFixed(0) + 'px');
      c.style.setProperty('--r', (Math.random() * 720 - 360).toFixed(0) + 'deg');
      c.style.background = cols[i % 4]; c.style.animationDelay = (Math.random() * 0.15).toFixed(2) + 's';
      document.body.appendChild(c); setTimeout(function (n) { n.remove(); }.bind(null, c), 1800);
    }
  });

  /* ---------- Three.js scene ---------- */
  if (typeof THREE === 'undefined') return; // offline: the page still works without 3D
  var canvas = $('#stage'), renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true }); } catch (e) { canvas.hidden = true; return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  var FOV = 40, CAMZ = 9;
  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100); camera.position.z = CAMZ;

  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  var key = new THREE.DirectionalLight(0xffffff, 1.1); key.position.set(4, 5, 6); scene.add(key);
  var rim = new THREE.PointLight(0x8e7cff, 1.6, 30); rim.position.set(-6, -2, 3); scene.add(rim);
  var warm = new THREE.PointLight(0xffb84d, 1.0, 30); warm.position.set(6, -4, 2); scene.add(warm);

  var coreMat = new THREE.MeshPhysicalMaterial({ color: 0x3ddbc3, roughness: 0.22, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.15, flatShading: true });
  var core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 1), coreMat);
  var shellGeo = new THREE.IcosahedronGeometry(1.75, 2);
  var lineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.14 });
  var nodeMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.07, transparent: true, opacity: 0.9 });
  var shell = new THREE.Group();
  shell.add(new THREE.LineSegments(new THREE.WireframeGeometry(shellGeo), lineMat), new THREE.Points(shellGeo, nodeMat));
  var ringA = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.025, 12, 140), new THREE.MeshBasicMaterial({ color: 0xffb84d })); ringA.rotation.x = 1.2;
  var ringB = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.018, 12, 140), new THREE.MeshBasicMaterial({ color: 0x8e7cff })); ringB.rotation.set(0.4, 0.8, 0);
  var group = new THREE.Group(); group.add(core, shell, ringA, ringB); scene.add(group);

  var geos = [new THREE.IcosahedronGeometry(0.34, 0), new THREE.OctahedronGeometry(0.4), new THREE.TorusGeometry(0.3, 0.11, 16, 40),
    new THREE.BoxGeometry(0.46, 0.46, 0.46), new THREE.SphereGeometry(0.27, 32, 32), new THREE.ConeGeometry(0.3, 0.6, 5)];
  var cols = [0x6fc3ff, 0xffb84d, 0x8e7cff, 0x3ddbc3, 0x6fc3ff, 0xffb84d];
  var NX = [-0.85, -0.55, 0.9, 0.7, -0.95, 0.35, -0.3, 0.95, 0.1, -0.7], NY = [0.7, -0.6, 0.55, -0.75, -0.1, 0.85, -0.9, -0.2, -0.5, 0.3], NZ = [-1, 0.5, -2, 0.3, -3, -1.5, 0.8, -0.5, -2.5, -3.5];
  var shapes = [];
  for (var i = 0; i < 10; i++) {
    var m = new THREE.Mesh(geos[i % 6], new THREE.MeshStandardMaterial({ color: cols[i % 6], roughness: 0.35, metalness: 0.2 }));
    scene.add(m);
    shapes.push({ m: m, nx: NX[i], ny: NY[i], z: NZ[i], rx: 0.2 + (i % 4) * 0.12, ry: 0.25 + (i % 3) * 0.15, sp: 0.6 + (i % 5) * 0.2, ph: i * 1.3, bx: 0, by: 0 });
  }
  var nodeTarget = new THREE.Color(0xffffff);
  applyScene = function () {
    var l = isLight(); lineMat.color.set(l ? 0x0c0f1f : 0xffffff); lineMat.opacity = l ? 0.2 : 0.14; nodeTarget.set(l ? 0x0c0f1f : 0xffffff);
  };
  applyScene();

  var W = 1, H = 1, halfH = Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * CAMZ, halfW = halfH, narrow = false;
  function place() {
    shapes.forEach(function (s) {
      var f = (CAMZ - s.z) / CAMZ; s.bx = s.nx * halfW * f; s.by = s.ny * halfH * f;
      s.m.position.z = s.z; s.m.scale.setScalar(narrow ? 0.7 : 1);
    });
  }
  function resize() {
    W = window.innerWidth; H = window.innerHeight; renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix(); halfW = halfH * camera.aspect; narrow = W < 820; place();
  }
  window.addEventListener('resize', resize); resize();

  function layout(i) {
    if (narrow) return [{ x: 0, y: 0.34 * halfH, z: -2, s: 0.55 }, { x: 0, y: 0.55 * halfH, z: 0, s: 0.45 }, { x: 0, y: 0, z: -4, s: 0.9 }, { x: 0, y: 0.5 * halfH, z: 0, s: 0.5 }][i];
    return [{ x: 0.5 * halfW, y: 0, z: -2, s: 1.1 }, { x: -0.52 * halfW, y: 0, z: 0, s: 0.85 }, { x: 0, y: 0, z: -4, s: 1.2 }, { x: 0, y: 0.32 * halfH, z: 0, s: 0.8 }][i];
  }
  var COLS = [0x3ddbc3, 0x8e7cff, 0xffb84d, 0x6fc3ff].map(function (c) { return new THREE.Color(c); });
  var secs = ['hero', 'about', 'work', 'contact'].map(function (id) { return document.getElementById(id); });
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function smooth(t) { return t * t * (3 - 2 * t); }
  function progress() {
    var y = window.scrollY + H * 0.5, tops = secs.map(function (s) { return s.getBoundingClientRect().top + window.scrollY; }), i = 0, k;
    for (k = 0; k < secs.length; k++) { if (y >= tops[k]) i = k; }
    if (i === secs.length - 1) return { i: i, j: i, e: 0 };
    return { i: i, j: i + 1, e: smooth(clamp(((y - tops[i]) / (tops[i + 1] - tops[i]) - 0.5) / 0.5, 0, 1)) };
  }
  var st = layout(0), pos = { x: st.x, y: st.y, z: st.z, s: st.s, col: COLS[0].clone() };
  var tmpCol = new THREE.Color(), mx = 0, my = 0, tmx = 0, tmy = 0, spin = 0, last = performance.now();
  if (!reduce) window.addEventListener('pointermove', function (e) { tmx = e.clientX / W * 2 - 1; tmy = e.clientY / H * 2 - 1; });

  function tick(now) {
    var dt = Math.min((now - last) / 1000, 0.05); last = now;
    var p = progress(), a = layout(p.i), b = layout(p.j);
    var k = reduce ? 1 : 1 - Math.pow(0.001, dt);
    pos.x += (a.x + (b.x - a.x) * p.e - pos.x) * k; pos.y += (a.y + (b.y - a.y) * p.e - pos.y) * k;
    pos.z += (a.z + (b.z - a.z) * p.e - pos.z) * k; pos.s += (a.s + (b.s - a.s) * p.e - pos.s) * k;
    tmpCol.copy(COLS[p.i]).lerp(COLS[p.j], p.e); pos.col.lerp(tmpCol, k);
    mx += (tmx - mx) * k; my += (tmy - my) * k;
    if (!reduce) spin += dt * 0.35;
    var sy = window.scrollY;
    core.rotation.set(0.35 + my * 0.35 + sy * 0.0006, spin + mx * 0.6, 0);
    shell.rotation.set(-core.rotation.x * 0.6, -spin * 0.5, 0);
    ringA.rotation.z = spin * 0.6; ringB.rotation.z = -spin * 0.4;
    group.position.set(pos.x + mx * 0.18, pos.y - my * 0.12, pos.z); group.scale.setScalar(pos.s);
    coreMat.color.copy(pos.col); nodeMat.color.copy(pos.col).lerp(nodeTarget, 0.5);
    var t = now / 1000, sp = sy / Math.max(1, root.scrollHeight - H);
    shapes.forEach(function (s) {
      if (!reduce) { s.m.rotation.x += dt * s.rx; s.m.rotation.y += dt * s.ry; }
      s.m.position.x = s.bx + mx * 0.3 * (1 + s.z / 6);
      s.m.position.y = s.by + (reduce ? 0 : Math.sin(t * s.sp + s.ph) * 0.15) + sp * halfH * 0.45 * (1 + s.z / 6);
    });
    if (!window.__calm()) renderer.render(scene, camera);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
