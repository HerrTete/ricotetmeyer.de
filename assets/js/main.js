(function () {
  'use strict';

  // Theme toggle
  var themeToggle = document.querySelector('[data-theme-toggle]');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
    });
  }

  // Mobile navigation
  var menuToggle = document.querySelector('[data-menu-toggle]');
  var nav = document.getElementById('site-nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open', !expanded);
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuToggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      });
    });
  }

  // Filter buttons (Projects / Gallery / Blog)
  function initFilter(containerSelector, itemSelector) {
    var bars = document.querySelectorAll(containerSelector);
    bars.forEach(function (bar) {
      var buttons = bar.querySelectorAll('[data-filter]');
      var items = document.querySelectorAll(itemSelector);
      var search = document.querySelector('[data-post-search]');
      var activeFilter = 'all';

      function apply() {
        var query = search ? search.value.trim().toLowerCase() : '';
        items.forEach(function (item) {
          var cat = (item.getAttribute('data-category') || '').toLowerCase();
          var text = (item.getAttribute('data-search') || '').toLowerCase();
          var matchesCat = activeFilter === 'all' || cat === activeFilter;
          var matchesQuery = !query || text.indexOf(query) !== -1;
          item.hidden = !(matchesCat && matchesQuery);
        });
      }

      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeFilter = (btn.getAttribute('data-filter') || 'all').toLowerCase();
          buttons.forEach(function (b) { b.classList.remove('is-active'); });
          btn.classList.add('is-active');
          apply();
        });
      });

      if (search) {
        search.addEventListener('input', apply);
      }
    });
  }

  initFilter('[data-project-filters]', '[data-project-item]');
  initFilter('[data-gallery-filters]', '[data-gallery-item]');
  initFilter('[data-post-filters]', '[data-post-item]');

  // Lightbox
  var lightbox = document.querySelector('[data-lightbox]');
  var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox-trigger]'));
  if (lightbox && triggers.length > 0) {
    var imgEl = lightbox.querySelector('[data-lightbox-img]');
    var captionEl = lightbox.querySelector('[data-lightbox-caption]');
    var closeBtn = lightbox.querySelector('[data-lightbox-close]');
    var prevBtn = lightbox.querySelector('[data-lightbox-prev]');
    var nextBtn = lightbox.querySelector('[data-lightbox-next]');
    var currentIndex = 0;

    function show(index) {
      currentIndex = (index + triggers.length) % triggers.length;
      var t = triggers[currentIndex];
      imgEl.src = t.getAttribute('data-src') || '';
      var img = t.querySelector('img');
      imgEl.alt = img ? img.alt : '';
      captionEl.textContent = t.getAttribute('data-caption') || '';
    }

    function open(index) {
      show(index);
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function close() {
      lightbox.hidden = true;
      document.body.style.overflow = '';
    }

    triggers.forEach(function (trigger, index) {
      trigger.addEventListener('click', function () {
        open(index);
      });
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', function () { show(currentIndex - 1); });
    nextBtn.addEventListener('click', function () { show(currentIndex + 1); });

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) close();
    });

    document.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(currentIndex - 1);
      if (e.key === 'ArrowRight') show(currentIndex + 1);
    });
  }

  // Demo contact form
  var form = document.querySelector('[data-demo-form]');
  if (form) {
    var status = form.querySelector('[data-form-status]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (status) {
        status.textContent = 'Lorem ipsum dolor sit amet — consectetur adipiscing elit.';
      }
      form.reset();
    });
  }
})();
