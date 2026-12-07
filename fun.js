/* Cute extras for every page: sparkle cursor trail + gentle fade-in on scroll.
   Keep this file in the same folder as the HTML pages. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  var style = document.createElement('style');
  style.textContent =
    '.spark { position: fixed; z-index: 900; pointer-events: none; line-height: 1; }' +
    '.reveal { opacity: 0; transform: translateY(24px); transition: opacity .8s ease, transform .8s ease; }' +
    '.reveal.in { opacity: 1; transform: none; }';
  document.head.appendChild(style);

  /* Sparkle trail (mouse only, not on touch screens) */
  if (window.matchMedia('(pointer: fine)').matches) {
    var chars = ['✦', '♡', '✿', '✦'];
    var colors = ['#d46a88', '#5f7a4f', '#f0a9bc'];
    var last = 0, n = 0;
    document.addEventListener('mousemove', function (e) {
      var now = Date.now();
      if (now - last < 55) return;
      last = now; n++;
      var s = document.createElement('span');
      s.className = 'spark';
      s.textContent = chars[n % chars.length];
      s.style.left = e.clientX + 'px';
      s.style.top = e.clientY + 'px';
      s.style.fontSize = (10 + Math.random() * 9) + 'px';
      s.style.color = colors[n % colors.length];
      document.body.appendChild(s);
      var a = s.animate([
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 0.95 },
        { transform: 'translate(-50%, 18px) scale(.3)', opacity: 0 }
      ], { duration: 800, easing: 'ease-out' });
      a.onfinish = function () { s.remove(); };
    });
  }

  /* Gentle fade-in as sections scroll into view */
  if ('IntersectionObserver' in window) {
    var targets = document.querySelectorAll('main > *:not(.narrow), main > .narrow > *');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
    targets.forEach(function (t) { t.classList.add('reveal'); io.observe(t); });
  }
})();
