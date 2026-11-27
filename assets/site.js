  (function () {
    var root = document.documentElement;
    var toggle = document.getElementById('theme-toggle');
    function current() {
      var t = root.getAttribute('data-theme');
      if (t) return t;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    function label() { toggle.setAttribute('aria-label', current() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); }
    label();
    toggle.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      label();
    });

    var menuBtn = document.getElementById('menu-toggle');
    var menu = document.getElementById('mobile-menu');
    function setMenu(open) {
      menu.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });

    var chips = document.querySelectorAll('.chip');
    var items = document.querySelectorAll('#gallery li');
    var status = document.getElementById('gallery-status');
    var count = document.getElementById('archive-count');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var f = chip.getAttribute('data-filter');
        chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        var shown = 0;
        items.forEach(function (li) {
          var match = f === 'all' || li.getAttribute('data-cat') === f;
          li.hidden = !match; if (match) shown++;
        });
        var text = shown + (shown === 1 ? ' piece' : ' pieces');
        count.textContent = text;
        status.textContent = 'Showing ' + text + (f === 'all' ? '' : ' in ' + chip.textContent);
      });
    });

    var bar = document.querySelector('.progress');
    var timeline = document.querySelector('.timeline');
    var fill = document.querySelector('.timeline-fill');
    var entries = document.querySelectorAll('.tl-entry');
    function onScroll() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? window.scrollY / h : 0) + ')';
      if (timeline && fill) {
        var r = timeline.getBoundingClientRect();
        var mark = window.innerHeight * 0.6;
        var p = Math.min(1, Math.max(0, (mark - r.top) / r.height));
        fill.style.transform = 'scaleY(' + p + ')';
        entries.forEach(function (el) {
          el.classList.toggle('is-reached', el.getBoundingClientRect().top < mark);
        });
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  })();
