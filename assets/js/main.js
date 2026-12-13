/* NeatInk landing page: menu, before/after slider, price estimate, play-on-view.
   No dependencies. Everything on the page still reads fine if this file fails to load. */
(function () {
  'use strict';
  var d = document;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Mobile menu */
  var burger = d.querySelector('.burger');
  var nav = d.getElementById('nav');
  if (burger && nav) {
    var setMenu = function (open) {
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      nav.classList.toggle('open', open);
    };
    burger.addEventListener('click', function () {
      setMenu(burger.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        burger.focus();
      }
    });
    var wide = window.matchMedia('(min-width: 901px)');
    var onWide = function (e) { if (e.matches) setMenu(false); };
    if (wide.addEventListener) wide.addEventListener('change', onWide);
  }

  /* Before / after slider */
  d.querySelectorAll('.cmp').forEach(function (box) {
    var range = box.querySelector('input[type=range]');
    if (!range) return;
    var update = function () { box.style.setProperty('--split', range.value + '%'); };
    range.addEventListener('input', update);
    update();
  });

  /* Quick price estimate */
  var est = d.querySelector('.est');
  if (est) {
    var pages = est.querySelector('#pages');
    var count = est.querySelector('.pg-count');
    var out = est.querySelector('output');
    var note = est.querySelector('.est-note');
    var paper = est.querySelector('input[name=delivery]');
    var deadline = est.querySelector('input[name=deadline]');
    var segs = est.querySelectorAll('.seg button');
    var rush = false;
    var inr = new Intl.NumberFormat('en-IN');

    var calc = function () {
      var n = Number(pages.value);
      var total = Math.round(n * (rush ? 16.8 : 12));
      count.textContent = n + (n === 1 ? ' page' : ' pages');
      out.textContent = '₹' + inr.format(total);
      note.textContent = paper.checked ? '+ courier fee at checkout' : 'PDF scan included';
      deadline.value = rush ? 'rush' : 'standard';
    };
    segs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        rush = btn.getAttribute('data-rush') === '1';
        segs.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        calc();
      });
    });
    pages.addEventListener('input', calc);
    paper.addEventListener('change', calc);
    calc();
  }

  /* Play-on-view: map pins always; scroll reveals only where CSS scroll timelines are missing */
  var scrollTimelines = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
  var targets = Array.prototype.slice.call(d.querySelectorAll('.map'));
  if (!scrollTimelines) targets = targets.concat(Array.prototype.slice.call(d.querySelectorAll('.rv, .rail')));

  var show = function (el) { el.classList.add('in'); };
  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach(show);
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          show(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* Stop the SVG envelope animation for people who prefer less motion */
  if (reduce) {
    d.querySelectorAll('svg').forEach(function (s) { if (s.pauseAnimations) s.pauseAnimations(); });
  }
})();
