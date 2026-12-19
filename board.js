/* Shadow board: take a tool down, read its label, hang it back.
   Without this file every tool is a plain link to its label further down the page. */
(function () {
  var dlg = document.getElementById('card');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  // The dialog now carries each label, so the long written-out list is folded away (it stays in /work/).
  document.documentElement.className += ' js';
  var body = dlg.querySelector('.card-body');
  var count = document.getElementById('count');
  var links = document.querySelectorAll('.tool a[data-t]');
  var total = links.length, seen = {}, handled = 0, current = null;

  function say() {
    count.textContent = handled < total
      ? 'Handled ' + handled + ' of ' + total + '.'
      : 'All ' + total + ' handled. The empty outline on the end is yours.';
  }

  Array.prototype.forEach.call(links, function (a) {
    a.addEventListener('click', function (e) {
      var src = document.getElementById(a.getAttribute('data-t'));
      if (!src) return;
      e.preventDefault();
      var copy = src.cloneNode(true);
      copy.removeAttribute('id');
      var h = copy.querySelector('h3');
      body.textContent = '';
      while (copy.firstChild) body.appendChild(copy.firstChild);
      if (h) h.id = 'card-title';
      current = a;
      a.parentNode.classList.add('out');
      dlg.showModal();
      if (!seen[a.getAttribute('data-t')]) { seen[a.getAttribute('data-t')] = 1; handled++; }
      count.hidden = false;
      say();
    });
  });

  dlg.addEventListener('close', function () {
    if (!current) return;
    var li = current.parentNode;
    li.classList.remove('out');
    li.classList.add('done');
    current.focus();
    current = null;
  });

  // Click on the dimmed backdrop hangs the tool back too.
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
})();
