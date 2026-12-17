// Sterling Work site behaviour: sticky nav, mobile menu, case-study tabs,
// before/after slider, "Sound familiar?" switcher and form redirect.
(function () {
  var root = document.documentElement;
  var ACCENT = '#FF4F1A';
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var st = { pt: 0, ptPicked: false, sf: 0, sfPicked: false, pdg: 50 };

  function vals() {
    var v = {}, i, on;
    for (i = 0; i < 3; i++) {
      on = st.pt === i;
      v['ptOp' + i] = on ? 1 : 0; v['ptOn' + i] = on ? 'true' : 'false';
      v['ptBg' + i] = on ? '#FFFFFF' : 'transparent'; v['ptFg' + i] = on ? '#111214' : '#FFFFFF';
    }
    for (i = 0; i < 4; i++) {
      on = st.sf === i;
      v['sfOp' + i] = on ? 1 : 0; v['sfHide' + i] = on ? 'false' : 'true'; v['sfTab' + i] = on ? 0 : -1;
      v['sfOn' + i] = on ? 'true' : 'false'; v['sfBg' + i] = on ? '#FFFFFF' : 'transparent';
      v['sfBd' + i] = on ? '#111214' : '#E2E1DC'; v['sfNum' + i] = on ? ACCENT : '#8A8C91';
    }
    v.pdgClip = (100 - st.pdg) + '%'; v.pdgLine = st.pdg + '%'; v.pdgPos = st.pdg;
    return v;
  }

  function render() {
    var v = vals();
    Object.keys(v).forEach(function (k) { root.style.setProperty('--' + k, String(v[k])); });
    document.querySelectorAll('[data-bind]').forEach(function (el) {
      el.getAttribute('data-bind').split(';').forEach(function (pair) {
        var kv = pair.split(':');
        if (kv[0] === 'value') { if (el.value !== String(v[kv[1]])) el.value = v[kv[1]]; }
        else el.setAttribute(kv[0], String(v[kv[1]]));
      });
    });
  }

  var actions = {
    onPdgSlide: function (e) { st.pdg = Number(e.target.value); render(); }
  };
  [0, 1, 2].forEach(function (i) { actions['onPt' + i] = function () { st.pt = i; st.ptPicked = true; render(); }; });
  [0, 1, 2, 3].forEach(function (i) { actions['onSf' + i] = function () { st.sf = i; st.sfPicked = true; render(); }; });

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-click]');
    if (el && actions[el.getAttribute('data-click')]) actions[el.getAttribute('data-click')](e);
  });
  document.addEventListener('input', function (e) {
    var el = e.target.closest('[data-input]');
    if (el && actions[el.getAttribute('data-input')]) actions[el.getAttribute('data-input')](e);
  });

  if (!still) {
    if (document.querySelector('[data-click="onPt0"]')) setInterval(function () {
      if (!st.ptPicked) { st.pt = (st.pt + 1) % 3; render(); }
    }, 3500);
    if (document.querySelector('[data-click="onSf0"]')) setInterval(function () {
      if (!st.sfPicked) { st.sf = (st.sf + 1) % 4; render(); }
    }, 5000);
  }

  // sticky nav goes slightly see-through once you scroll
  var nav = document.querySelector('.nav');
  function onScroll() { if (nav) nav.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // mobile menu
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) { menu.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    });
  }

  // send people to this site's thank-you page (works on preview links too)
  document.querySelectorAll('input[data-redirect]').forEach(function (el) {
    el.value = window.location.origin + '/thank-you';
  });

  render();
})();
