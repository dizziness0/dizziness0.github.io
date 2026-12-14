(function () {
  var list = document.getElementById('post-list');
  if (!list) return;

  var cards = Array.prototype.slice.call(list.querySelectorAll('.post-card'));
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.cat-tab'));
  var countEl = document.getElementById('post-count');
  var emptyEl = document.getElementById('empty-note');
  var total = cards.length;

  function apply(cat) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = cat === 'all' || card.getAttribute('data-category') === cat;
      card.hidden = !match;
      if (match) shown++;
    });
    tabs.forEach(function (t) {
      t.classList.toggle('active', t.getAttribute('data-filter') === cat);
    });
    if (countEl) {
      countEl.textContent = cat === 'all'
        ? '전체 ' + total + '편'
        : shown + '편 / 전체 ' + total + '편';
    }
    if (emptyEl) emptyEl.hidden = shown > 0;
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function (e) {
      var cat = t.getAttribute('data-filter');
      if (!cat) return;
      e.preventDefault();
      apply(cat);
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', cat === 'all'
          ? window.location.pathname
          : '#' + cat);
      }
    });
  });

  var hash = window.location.hash.replace('#', '');
  if (hash) apply(hash);
})();
