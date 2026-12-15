/* ==========================================================
   render.js — builds the page from the files in /content.
   You normally never need to edit this file.
   To change text, edit the files in the "content" folder.
   ========================================================== */
(function () {
  'use strict';

  var S = window.SITE || {};

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  // Escapes text, then turns **word** into bold.
  function rich(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }
  function icon(name) {
    return '<svg class="icon" aria-hidden="true"><use href="#i-' + esc(name) + '"/></svg>';
  }
  // Small stagger so cards in a row fade in one after another.
  function delay(i, step, cols) {
    var d = (i % (cols || 3)) * step;
    return d ? ' style="--d:' + d + 'ms"' : '';
  }
  function tags(list, cls, label) {
    return '<ul class="' + (cls || 'tags') + '"' + (label ? ' aria-label="' + esc(label) + '"' : '') + '>' +
      (list || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
  }
  function head(d, titleId) {
    return '<header class="section-head reveal">' +
      '<p class="kicker">' + esc(d.kicker) + '</p>' +
      '<h2 id="' + titleId + '">' + rich(d.heading) + '</h2>' +
      (d.intro ? '<p class="sub">' + rich(d.intro) + '</p>' : '') +
      '</header>';
  }
  function setHTML(name, html) {
    var el = document.querySelector('[data-render="' + name + '"]');
    if (el) el.innerHTML = html;
  }
  // If one content file has a typo, only that section shows a message — the rest of the page still works.
  function run(name, fn) {
    try {
      fn();
    } catch (err) {
      if (window.console) console.error('[portfolio] Could not build "' + name + '"', err);
      setHTML(name,
        '<div class="container"><p class="render-error">Could not load <code>content/' + name +
        '.js</code>. Check it for a missing comma, quote or bracket.</p></div>');
    }
  }

  /* ---------- header, menu and footer ---------- */
  run('site', function () {
    var d = S.site;

    // Browser tab title + search/link-preview text
    document.title = d.pageTitle;
    [['meta[name="description"]', d.pageDescription],
     ['meta[property="og:title"]', d.pageTitle],
     ['meta[property="og:description"]', d.pageDescription]].forEach(function (m) {
      var el = document.querySelector(m[0]);
      if (el) el.setAttribute('content', m[1]);
    });

    var brand = document.getElementById('brand');
    brand.innerHTML = '<span class="brand-mark">' + esc(d.brandInitials) + '</span>' +
      '<span class="brand-name">' + esc(d.brandName) + '</span>';
    brand.setAttribute('aria-label', d.brandName + ' — back to top');

    document.getElementById('nav-menu').innerHTML = d.nav.map(function (n) {
      return '<li><a href="' + esc(n.href) + '"' + (n.button ? ' class="nav-cta"' : '') + '>' + esc(n.label) + '</a></li>';
    }).join('');

    setHTML('footer',
      '<div class="container footer-inner">' +
      '<p>© <span id="year">' + new Date().getFullYear() + '</span> ' + esc(d.footerName) + '</p>' +
      '<a href="#top" class="to-top">' + esc(d.backToTop) + '</a></div>');
  });

  /* ---------- hero ---------- */
  // Builds the little Python code window, wrapping long lists onto new lines.
  function codeBlock(c) {
    var indent = '    ', max = 40;
    var out = ['<span class="k">class</span> <span class="v">' + esc(c.className) + '</span>:'];

    c.lines.forEach(function (l) {
      var name = l[0], val = l[1];
      var lead = indent + '<span class="p">' + esc(name) + '</span> = ';

      if (!Array.isArray(val)) {
        out.push(lead + '<span class="s">"' + esc(val) + '"</span>');
        return;
      }
      var plain = indent + name + ' = [';
      var pad = plain.replace(/./g, ' ');
      var line = lead + '[', len = plain.length, first = true;

      val.forEach(function (item, i) {
        var suffix = i === val.length - 1 ? ']' : ',';
        var need = item.length + 2 + suffix.length + (first ? 0 : 1);
        if (!first && len + need > max) {
          out.push(line);
          line = pad; len = pad.length; first = true;
          need = item.length + 2 + suffix.length;
        }
        line += (first ? '' : ' ') + '<span class="s">"' + esc(item) + '"</span>' + suffix;
        len += need; first = false;
      });
      out.push(line);
    });
    return out.join('\n');
  }

  run('hero', function () {
    var h = S.hero, c = S.contact || {};
    var socials = '';
    if (c.email) socials += '<li><a href="mailto:' + esc(c.email) + '" aria-label="Email">' + icon('mail') + '</a></li>';
    if (c.linkedinUrl) socials += '<li><a href="' + esc(c.linkedinUrl) + '" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">' + icon('linkedin') + '</a></li>';
    if (c.phoneLink) socials += '<li><a href="tel:' + esc(c.phoneLink) + '" aria-label="Phone">' + icon('phone') + '</a></li>';
    if (c.location) socials += '<li class="loc">' + icon('pin') + ' ' + esc(c.location) + '</li>';

    setHTML('hero',
      '<div class="container hero-grid">' +
        '<div class="hero-copy">' +
          '<h1 id="hero-title" class="reveal">' + esc(h.greeting) + ' <span class="grad">' + esc(h.name) + '</span>.<br />' +
            esc(h.headlinePrefix) + ' <span class="typed-wrap"><span id="typed" class="typed">' + esc(h.typedPhrases[0]) +
            '</span><span class="caret" aria-hidden="true"></span></span></h1>' +
          '<p class="lead reveal" style="--d:100ms">' + rich(h.intro) + '</p>' +
          '<div class="cta-row reveal" style="--d:180ms">' +
            '<a class="btn btn-primary" href="' + esc(h.primaryButton.href) + '">' + esc(h.primaryButton.label) + ' ' + icon('arrow') + '</a>' +
            '<a class="btn btn-ghost" href="' + esc(h.secondaryButton.href) + '">' + esc(h.secondaryButton.label) + '</a>' +
          '</div>' +
          '<ul class="socials reveal" style="--d:260ms" aria-label="Contact links">' + socials + '</ul>' +
        '</div>' +
        '<div class="hero-visual reveal" style="--d:160ms">' +
          '<div class="code-card" role="img" aria-label="A stylised code snippet listing ' + esc(h.name) + '’s main tools">' +
            '<div class="code-bar" aria-hidden="true"><i></i><i></i><i></i><span>' + esc(h.code.fileName) + '</span></div>' +
            '<pre aria-hidden="true"><code>' + codeBlock(h.code) + '</code></pre>' +
          '</div>' +
          h.chips.slice(0, 3).map(function (t, i) {
            return '<div class="float-chip c' + (i + 1) + '" aria-hidden="true">' + esc(t) + '</div>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="container"><dl class="stats reveal">' +
        h.stats.map(function (s) {
          return '<div><dt>' + esc(s.label) + '</dt><dd>' + esc(s.value) + '</dd></div>';
        }).join('') +
      '</dl></div>');
  });

  /* ---------- about ---------- */
  run('about', function () {
    var d = S.about;
    setHTML('about',
      '<div class="container">' + head(d, 'about-title') +
        '<div class="about-grid">' +
          '<div class="about-text reveal">' +
            d.paragraphs.map(function (p) { return '<p>' + rich(p) + '</p>'; }).join('') +
          '</div>' +
          '<ul class="pillars">' +
            d.cards.map(function (c, i) {
              return '<li class="card reveal" style="--d:' + (60 + i * 80) + 'ms">' +
                '<span class="pill-icon">' + icon(c.icon) + '</span>' +
                '<h3>' + esc(c.title) + '</h3><p>' + rich(c.text) + '</p></li>';
            }).join('') +
          '</ul>' +
        '</div>' +
      '</div>');
  });

  /* ---------- experience ---------- */
  run('experience', function () {
    var d = S.experience;
    setHTML('experience',
      '<div class="container">' + head(d, 'exp-title') +
        '<ol class="timeline">' +
          d.jobs.map(function (j) {
            return '<li class="t-item reveal"><span class="t-dot" aria-hidden="true"></span>' +
              '<article class="card t-card">' +
                '<header class="t-head"><div><h3>' + esc(j.title) + '</h3><p class="org">' + esc(j.company) + '</p></div>' +
                  '<p class="date">' + (j.current ? '<span class="badge-live">Current</span> ' : '') + esc(j.dates) + '</p></header>' +
                '<ul class="bullets">' + j.bullets.map(function (b) { return '<li>' + rich(b) + '</li>'; }).join('') + '</ul>' +
                tags(j.tags, 'tags', 'Technologies') +
              '</article></li>';
          }).join('') +
        '</ol>' +
      '</div>');
  });

  /* ---------- projects ---------- */
  run('projects', function () {
    var d = S.projects;
    setHTML('projects',
      '<div class="container">' + head(d, 'proj-title') +
        '<ul class="project-grid">' +
          d.items.map(function (p, i) {
            return '<li class="card project reveal"' + delay(i, 80) + '>' +
              '<p class="ctx">' + esc(p.context) + '</p>' +
              '<h3>' + esc(p.title) + '</h3>' +
              '<p>' + rich(p.description) + '</p>' +
              tags(p.tags) +
              ((p.facts && p.facts.length) ? '<ul class="facts">' + p.facts.map(function (f) { return '<li>' + rich(f) + '</li>'; }).join('') + '</ul>' : '') +
            '</li>';
          }).join('') +
        '</ul>' +
      '</div>');
  });

  /* ---------- skills ---------- */
  run('skills', function () {
    var d = S.skills;
    setHTML('skills',
      '<div class="container">' + head(d, 'skills-title') +
        '<div class="skills-grid">' +
          d.groups.map(function (g, i) {
            return '<article class="card skill' + (g.wide ? ' skill-wide' : '') + ' reveal"' + delay(i, 60) + '>' +
              '<h3>' + esc(g.title) + '</h3>' + tags(g.items, 'chips') + '</article>';
          }).join('') +
        '</div>' +
      '</div>');
  });

  /* ---------- education ---------- */
  run('education', function () {
    var d = S.education;
    setHTML('education',
      '<div class="container">' + head(d, 'edu-title') +
        '<ul class="edu-grid">' +
          d.items.map(function (e, i) {
            return '<li class="card edu reveal"' + delay(i, 80) + '>' +
              '<span class="pill-icon">' + icon('cap') + '</span>' +
              '<p class="date">' + esc(e.dates) + '</p>' +
              '<h3>' + esc(e.title) + '</h3>' +
              '<p class="org">' + esc(e.school) + '</p>' +
              (e.score ? '<p class="score">' + rich(e.score) + '</p>' : '') +
            '</li>';
          }).join('') +
        '</ul>' +
      '</div>');
  });

  /* ---------- contact ---------- */
  run('contact', function () {
    var c = S.contact;
    function row(href, ic, label, value, extra) {
      var inner = '<span class="pill-icon">' + icon(ic) + '</span><span><small>' + esc(label) + '</small><strong>' + esc(value) + '</strong></span>';
      return '<li>' + (href ? '<a href="' + esc(href) + '"' + (extra || '') + '>' + inner + '</a>' : '<div class="static">' + inner + '</div>') + '</li>';
    }
    setHTML('contact',
      '<div class="container"><div class="contact-card reveal">' +
        '<div class="contact-copy">' +
          '<p class="kicker">' + esc(c.kicker) + '</p>' +
          '<h2 id="contact-title">' + rich(c.heading) + '</h2>' +
          '<p class="sub">' + rich(c.text) + '</p>' +
          '<a class="btn btn-primary" href="mailto:' + esc(c.email) + '">' + esc(c.buttonLabel) + ' ' + icon('arrow') + '</a>' +
        '</div>' +
        '<ul class="contact-list">' +
          row('mailto:' + c.email, 'mail', 'Email', c.email) +
          row('tel:' + c.phoneLink, 'phone', 'Phone', c.phoneDisplay) +
          row(c.linkedinUrl, 'linkedin', 'LinkedIn', c.linkedinText, ' target="_blank" rel="noopener noreferrer"') +
          row('', 'pin', 'Location', c.location) +
        '</ul>' +
      '</div></div>');
  });
})();
