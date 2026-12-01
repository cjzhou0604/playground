/* Qoder Workshop — 合集页交互 */
(function () {
  'use strict';

  var TOOLS = window.QW_TOOLS || [];
  var CATS = { game: '益智游戏', study: '学习工具', tool: '效率工具' };
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };

  /* ---------- theme ---------- */
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('qw-theme'); } catch (e) {}
  if (saved !== 'dark' && saved !== 'light') {
    saved = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  applyTheme(saved);

  function applyTheme(mode) {
    root.dataset.theme = mode;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = mode === 'light' ? '#f6f7fb' : '#0b0d14';
  }

  $('theme-btn').addEventListener('click', function () {
    var next = root.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(next);
    try { localStorage.setItem('qw-theme', next); } catch (e) {}
  });

  /* ---------- thumbnails ---------- */
  function art(spec) {
    if (spec.kind === 'eq') {
      return '<div class="thumb-art art-eq">' + spec.cells.map(function (c) {
        return '<i' + (c.s ? ' class="' + c.s + '"' : '') + '>' + esc(c.v) + '</i>';
      }).join('') + '</div>';
    }
    if (spec.kind === 'mines') {
      return '<div class="thumb-art art-mn">' + spec.cells.map(function (c) {
        if (c.f) return '<span class="flag">' + esc(c.f) + '</span>';
        if (c.v) return '<span>' + esc(c.v) + '</span>';
        return '<span class="op"></span>';
      }).join('') + '</div>';
    }
    if (spec.kind === 'matrix') {
      var body = spec.rows.map(function (r) {
        return '<tr>' + r.map(function (v) {
          return '<td' + (v === spec.pivot ? ' class="pv"' : '') + '>' + esc(v) + '</td>';
        }).join('') + '</tr>';
      }).join('');
      return '<div class="thumb-art art-mx"><span class="bars"></span><table>' + body +
             '</table><span class="bars"></span></div>';
    }
    if (spec.kind === 'word') {
      return '<div class="thumb-art art-word">' +
        '<div class="wcard"><b>' + esc(spec.word) + '</b>' +
          '<span>' + esc(spec.pos) + ' ' + esc(spec.cn) + '</span></div>' +
        '<div class="wacts"><i class="w-no">' + esc(spec.unknown) + '</i>' +
          '<i class="w-yes">' + esc(spec.known) + '</i></div>' +
        '</div>';
    }
    return '';
  }

  /* ---------- render ---------- */
  var grid = $('grid');
  var state = { q: '', cat: 'all' };

  var cards = TOOLS.map(function (t, i) {
    var el = document.createElement('article');
    el.className = 'card';
    el.tabIndex = 0;
    el.dataset.i = i;
    el.style.setProperty('--acc', t.accent);
    el.dataset.search = [t.name, t.en, t.desc, (t.feats || []).join(' '), (t.tags || []).join(' '), CATS[t.category]]
      .join(' ').toLowerCase();

    el.innerHTML =
      '<div class="thumb">' +
        '<span class="badge-cat">' + esc(CATS[t.category] || t.category) + '</span>' +
        '<span class="meta-date">' + esc(t.updated) + '</span>' +
        art(t.art || {}) +
      '</div>' +
      '<div class="card-body">' +
        '<div class="card-title"><h2>' + esc(t.name) + '</h2>' +
          (t.en ? '<span class="en">' + esc(t.en) + '</span>' : '') + '</div>' +
        '<p class="card-desc">' + esc(t.desc) + '</p>' +
        '<ul class="card-feats">' + (t.feats || []).map(function (f) {
          return '<li>' + esc(f) + '</li>';
        }).join('') + '</ul>' +
        '<div class="card-foot">' +
          '<span class="tags">' + (t.tags || []).map(function (g) {
            return '<span class="tag">' + esc(g) + '</span>';
          }).join('') + '</span>' +
          '<span class="go">打开 <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>' +
        '</div>' +
      '</div>';

    el.addEventListener('click', function () { open(t); });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(t); }
    });
    return el;
  });

  function paint() {
    var q = state.q.trim().toLowerCase();
    var shown = cards.filter(function (el) {
      var t = TOOLS[+el.dataset.i];
      if (state.cat !== 'all' && t.category !== state.cat) return false;
      return !q || el.dataset.search.indexOf(q) !== -1;
    });
    grid.textContent = '';
    shown.forEach(function (el) { grid.appendChild(el); });
    $('empty').hidden = shown.length > 0;
  }

  /* ---------- filters ---------- */
  var usedCats = Object.keys(CATS).filter(function (c) {
    return TOOLS.some(function (t) { return t.category === c; });
  });
  var filters = $('filters');
  [['all', '全部']].concat(usedCats.map(function (c) { return [c, CATS[c]]; }))
    .forEach(function (pair) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = pair[1];
      b.dataset.cat = pair[0];
      b.setAttribute('aria-pressed', pair[0] === 'all' ? 'true' : 'false');
      b.addEventListener('click', function () {
        state.cat = pair[0];
        filters.querySelectorAll('.chip').forEach(function (c) {
          c.setAttribute('aria-pressed', String(c.dataset.cat === state.cat));
        });
        paint();
      });
      filters.appendChild(b);
    });

  $('q').addEventListener('input', function (e) { state.q = e.target.value; paint(); });
  $('stat-count').textContent = TOOLS.length;
  paint();

  /* ---------- viewer ---------- */
  var viewer = $('viewer'), frame = $('viewer-frame'), current = null, lastFocus = null;

  function open(tool) {
    current = tool;
    frame.src = tool.file;
    $('viewer-name').textContent = tool.name;
    $('viewer-file').textContent = tool.file;
    $('viewer-dot').style.setProperty('--acc', tool.accent);
    $('viewer-open').href = tool.file;
    viewer.hidden = false;
    document.body.style.overflow = 'hidden';
    setUrl(tool.slug);
    lastFocus = document.activeElement;
    $('viewer-close').focus();
  }

  function close() {
    if (viewer.hidden) return;
    viewer.hidden = true;
    frame.removeAttribute('src');
    document.body.style.overflow = '';
    current = null;
    setUrl(null);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function setUrl(slug) {
    var url = new URL(location.href);
    if (slug) url.searchParams.set('tool', slug); else url.searchParams.delete('tool');
    history.pushState({ tool: slug }, '', url);
  }

  $('viewer-close').addEventListener('click', close);
  $('viewer-reload').addEventListener('click', function () { if (current) frame.src = current.file; });
  addEventListener('popstate', function (e) {
    var slug = e.state && e.state.tool ? e.state.tool : param('tool');
    var tool = TOOLS.filter(function (t) { return t.slug === slug; })[0];
    if (tool && current !== tool) open(tool);
    else if (!tool) close();
  });

  function param(key) { return new URLSearchParams(location.search).get(key); }

  var initial = TOOLS.filter(function (t) { return t.slug === param('tool'); })[0];
  if (initial) open(initial);
  else history.replaceState({ tool: null }, '', location.href);

  addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
    if (e.key === '/' && document.activeElement !== $('q') && viewer.hidden) {
      e.preventDefault();
      $('q').focus();
    }
  });

  /* ---------- site links ---------- */
  var repo = window.QW_SITE && window.QW_SITE.repo && /^https:\/\//.test(window.QW_SITE.repo)
    ? window.QW_SITE.repo : null;
  document.querySelectorAll('[data-src="repo"]').forEach(function (a) {
    if (repo) a.href = repo; else a.hidden = true;
  });
  document.querySelectorAll('[data-src="year"]').forEach(function (n) {
    var years = TOOLS.map(function (t) { return t.updated.slice(0, 4); }).concat(new Date().getFullYear());
    n.textContent = Math.min.apply(null, years.map(Number));
  });
})();
