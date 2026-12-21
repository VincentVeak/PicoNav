/* Sidebar hover pill: slides between links and squishes when it lands. */
(function () {
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var nav = document.querySelector('.site-nav');
  if (!nav || !document.body.animate) return;

  var pill = document.createElement('span');
  pill.className = 'pn-pill';
  pill.setAttribute('aria-hidden', 'true');
  nav.appendChild(pill);
  document.documentElement.classList.add('pn-js');
  var shown = false;

  function spot(link) {
    var a = link.getBoundingClientRect(), b = nav.getBoundingClientRect();
    return { x: a.left - b.left + nav.scrollLeft, y: a.top - b.top + nav.scrollTop, w: a.width, h: a.height };
  }

  /* The label rocks around a point a third of the way along its text. */
  function pivot(link) {
    var r = document.createRange();
    r.selectNodeContents(link);
    var t = r.getBoundingClientRect(), a = link.getBoundingClientRect();
    link.style.setProperty('--ax', Math.round(t.left - a.left + t.width / 3) + 'px');
  }

  function move(link) {
    pivot(link);
    var to = spot(link);
    var now = pill.getBoundingClientRect(), box = nav.getBoundingClientRect();
    var d = now.top + now.height / 2 - box.top + nav.scrollTop - (to.y + to.h / 2);
    pill.getAnimations().forEach(function (a) { a.cancel(); });
    pill.style.cssText = 'left:' + to.x + 'px;top:' + to.y + 'px;width:' + to.w + 'px;height:' + to.h + 'px;opacity:1';
    if (!calm.matches) {
      if (shown && Math.abs(d) > 2) {
        var s = Math.min(0.55, Math.abs(d) / 130), over = d > 0 ? -4 : 4;
        pill.animate([
          { transform: 'translateY(' + d + 'px)', easing: 'ease-in' },
          { transform: 'translateY(' + d * 0.4 + 'px) scale(' + (1 - s * 0.2) + ',' + (1 + s) + ')', offset: 0.28, easing: 'ease-out' },
          { transform: 'translateY(' + over + 'px) scale(1.04,.8)', offset: 0.52, easing: 'ease-in-out' },
          { transform: 'translateY(0) scale(.98,1.09)', offset: 0.7, easing: 'ease-in-out' },
          { transform: 'scale(1.01,.96)', offset: 0.86, easing: 'ease-in-out' },
          { transform: 'none' }
        ], 480);
      } else if (!shown) {
        pill.animate([
          { transform: 'scale(.7,.5)', opacity: 0 },
          { transform: 'scale(1.04,1.12)', opacity: 1, offset: 0.45 },
          { transform: 'scale(.98,.94)', offset: 0.7 },
          { transform: 'none' }
        ], { duration: 360, easing: 'ease-out' });
      }
    }
    shown = true;
  }

  function hide() { shown = false; pill.style.opacity = 0; }

  nav.addEventListener('mouseover', function (e) {
    var link = e.target.closest('.nav-list-link');
    if (link && !link.contains(e.relatedTarget)) move(link);
  });
  nav.addEventListener('mouseleave', hide);
  nav.addEventListener('focusin', function (e) {
    if (e.target.matches('.nav-list-link:focus-visible')) move(e.target);
  });
  nav.addEventListener('focusout', hide);
  nav.addEventListener('click', hide);
})();
