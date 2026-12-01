// Mobile menu and publication filters
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  }

  var filters = document.querySelectorAll('.filter');
  if (!filters.length) return;
  var count = document.getElementById('count');
  function apply(topic) {
    var shown = 0;
    document.querySelectorAll('.pub').forEach(function (li) {
      var ok = topic === 'all' || li.getAttribute('data-topic') === topic;
      li.hidden = !ok;
      if (ok) shown++;
    });
    document.querySelectorAll('.year').forEach(function (y) {
      y.hidden = !y.querySelector('.pub:not([hidden])');
    });
    filters.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-filter') === topic ? 'true' : 'false');
    });
    if (count) count.textContent = 'Showing ' + shown + ' publication' + (shown === 1 ? '' : 's') + '.';
  }
  filters.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-filter')); });
  });
  apply('all');
})();
