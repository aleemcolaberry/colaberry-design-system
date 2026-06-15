/* Colaberry DS landing — Three.js hero + GSAP choreography.
   Motion tiers:
   - FULL  (motion OK, rAF alive): masked headline, parallax, scrubs, counters, pin.
   - LITE  (reduced motion, rAF alive): opacity-only fades — reduce, don't remove.
   - STATIC (rAF unavailable, e.g. hidden iframe): final states, zero tweens. */
(function () {
  'use strict';
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Toast ---------- */
  var toastEl = document.getElementById('ltoast');
  var toastT;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 1500);
  }

  /* ---------- Nav scrolled state ---------- */
  var nav = document.querySelector('.lnav');
  function onScroll() { if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Color ramps (generated) ---------- */
  var RAMPS = [
    { name: 'Cherry Red', base: '#FB2832', hex: ['#FFF0F1','#FFDBDD','#FFB8BC','#FE8A90','#FD5760','#FB2832','#E5121D','#C20E1E','#9B0E18','#7A1016'] },
    { name: 'Leaf Green', base: '#77BB4A', hex: ['#F1F9EA','#DEF0CC','#C2E3A1','#A2D375','#8AC759','#77BB4A','#5BA63C','#468A2E','#356A24','#2A521E'] },
    { name: 'Berry Blue', base: '#367895', hex: ['#EAF2F6','#CFE0E9','#A6C5D5','#6F9DB6','#4A86A2','#367895','#2E6A86','#265A72','#20485C','#1A3947'] }
  ];
  var rampsRoot = document.getElementById('ramps');
  if (rampsRoot) {
    RAMPS.forEach(function (r) {
      var block = document.createElement('div');
      block.className = 'lr-block';
      var name = document.createElement('div');
      name.className = 'lr-name';
      name.innerHTML = '<b>' + r.name + '</b><code>' + r.base + '</code>';
      var ramp = document.createElement('div');
      ramp.className = 'lr-ramp';
      r.hex.forEach(function (h) {
        var b = document.createElement('button');
        b.className = 'lr-sw';
        b.style.background = h;
        b.setAttribute('aria-label', 'Copy ' + h);
        b.dataset.hex = h;
        ramp.appendChild(b);
      });
      block.appendChild(name);
      block.appendChild(ramp);
      rampsRoot.appendChild(block);
    });
    rampsRoot.addEventListener('click', function (e) {
      var sw = e.target.closest('.lr-sw');
      if (!sw) return;
      if (navigator.clipboard) navigator.clipboard.writeText(sw.dataset.hex);
      toast('Copied ' + sw.dataset.hex);
    });
  }

  /* ---------- Copy snippets ---------- */
  var SNIPS = {
    prompt: 'Using the Colaberry design system, create a [social post / flyer / email header / slide] at [size] for [topic]. Headline: [your headline]. Add a [call-to-action] button and the logo. Keep it warm and on-brand, no emoji — and give me 3 options.',
    install: '<link rel="stylesheet" href="colaberry/styles.css">\n<scr' + 'ipt src="colaberry/_ds_bundle.js"></scr' + 'ipt>\n/* var(--brand-accent) · window.ColaberryDesignSystem_098454 */'
  };
  document.querySelectorAll('[data-snip]').forEach(function (el) {
    el.addEventListener('click', function () {
      var t = SNIPS[el.dataset.snip] || '';
      if (navigator.clipboard) navigator.clipboard.writeText(t);
      toast('Copied to clipboard');
    });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
    });
  });

  /* ---------- Switch demo ---------- */
  document.querySelectorAll('.r-switch').forEach(function (s) {
    s.addEventListener('click', function () {
      s.setAttribute('aria-checked', s.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
    });
  });

  /* ---------- Card tilt (fine pointers, motion OK) ---------- */
  if (!RM && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.cmp-card').forEach(function (c) {
      c.addEventListener('pointermove', function (e) {
        var r = c.getBoundingClientRect();
        var rx = ((e.clientY - r.top) / r.height - 0.5) * -5;
        var ry = ((e.clientX - r.left) / r.width - 0.5) * 5;
        c.style.transform = 'perspective(900px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateY(-3px)';
      });
      c.addEventListener('pointerleave', function () { c.style.transform = ''; });
    });
  }

  /* ---------- Three.js berry field ---------- */
  var berryLoop = null;
  function initBerries() {
    var canvas = document.getElementById('berry-canvas');
    if (!canvas || !window.THREE) return;
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
    } catch (e) { return; }
    var scene = new THREE.Scene();
    var cam = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    cam.position.z = 17;
    scene.add(new THREE.AmbientLight(0xffffff, 1.05));
    var key = new THREE.DirectionalLight(0xffffff, 1.7);
    key.position.set(4, 7, 9);
    scene.add(key);
    var rim = new THREE.DirectionalLight(0xcfe0e9, 0.7);
    rim.position.set(-6, -4, -5);
    scene.add(rim);

    var group = new THREE.Group();
    scene.add(group);
    var COLS = [0xFB2832, 0x77BB4A, 0x367895, 0xFD5760, 0x8AC759, 0x4A86A2];
    var geo = new THREE.SphereGeometry(1, 40, 40);
    var berries = [];
    var spots = [
      [-7.6,  3.4, -3, 1.30], [ 7.8,  3.8, -4, 1.05], [-8.6, -2.6, -2, 0.85],
      [ 8.4, -3.0, -3, 1.25], [-5.4,  0.6, -6, 0.65], [ 5.8,  1.0, -6, 0.75],
      [-3.2,  4.6, -7, 0.55], [ 3.4, -4.8, -6, 0.6 ], [ 0.4,  5.6, -8, 0.5 ],
      [-1.6, -5.2, -7, 0.45]
    ];
    spots.forEach(function (p, i) {
      var mat = new THREE.MeshStandardMaterial({ color: COLS[i % COLS.length], roughness: 0.32, metalness: 0.04 });
      var m = new THREE.Mesh(geo, mat);
      m.position.set(p[0], p[1], p[2]);
      m.scale.setScalar(p[3]);
      m.userData = { sp: 0.35 + (i % 5) * 0.14, ph: i * 1.7, y0: p[1] };
      group.add(m);
      berries.push(m);
    });

    function size() {
      var w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    }
    size();
    window.addEventListener('resize', function () { size(); renderer.render(scene, cam); });

    // Always render at least one static frame (visible even without rAF / under RM)
    renderer.render(scene, cam);
    window.__berryDebug = { renderer: renderer, count: berries.length };

    if (RM) return; // reduced motion: keep the static berry field, no float/parallax

    var mx = 0, my = 0;
    window.addEventListener('pointermove', function (e) {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    }, { passive: true });

    var visible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(canvas);
    }
    var clock = new THREE.Clock();
    berryLoop = function tick() {
      requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      var t = clock.getElapsedTime();
      for (var i = 0; i < berries.length; i++) {
        var b = berries[i];
        b.position.y = b.userData.y0 + Math.sin(t * b.userData.sp + b.userData.ph) * 0.55;
        b.rotation.y = t * 0.12;
      }
      group.rotation.y += (mx * 0.22 - group.rotation.y) * 0.045;
      group.rotation.x += (-my * 0.14 - group.rotation.x) * 0.045;
      renderer.render(scene, cam);
    };
    berryLoop();
  }
  initBerries();

  /* ---------- Final-state fallback (no animation possible) ---------- */
  function staticFinalize() {
    document.querySelectorAll('.r-prog i').forEach(function (bar) {
      bar.style.width = (bar.dataset.val || 70) + '%';
    });
    document.querySelectorAll('[data-count]').forEach(function (el) {
      el.textContent = Math.round(parseFloat(el.dataset.count)) + (el.dataset.suffix || '');
    });
  }

  /* ---------- FULL motion choreography ---------- */
  function startFull() {
    gsap.registerPlugin(ScrollTrigger);

    // Hero entrance: masked line reveal
    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero__pill', { y: 24, opacity: 0, duration: 0.7 }, 0.05)
      .from('.hl__i', { yPercent: 115, duration: 1.0, stagger: 0.12, ease: 'power4.out' }, 0.15)
      .from('.hero__sub', { y: 26, opacity: 0, duration: 0.8 }, 0.6)
      .from('.hero__cta', { y: 26, opacity: 0, duration: 0.8 }, 0.7)
      .from('.hero__meta', { y: 20, opacity: 0, duration: 0.8 }, 0.8)
      .from('.hero__cue', { opacity: 0, duration: 0.6 }, 1.05);

    // Cursor glow follows pointer in the hero (fine pointers)
    if (window.matchMedia('(pointer: fine)').matches) {
      var glow = document.getElementById('heroGlow');
      var hero = document.querySelector('.hero');
      if (glow && hero) {
        var qx = gsap.quickTo(glow, 'left', { duration: 0.7, ease: 'power3' });
        var qy = gsap.quickTo(glow, 'top', { duration: 0.7, ease: 'power3' });
        hero.addEventListener('pointermove', function (e) { qx(e.clientX); qy(e.clientY); }, { passive: true });
      }
    }

    // Hero blobs parallax out as you scroll away
    [['.hero__blob--r', 26], ['.hero__blob--g', -20], ['.hero__blob--b', 36]].forEach(function (p) {
      gsap.to(p[0], { yPercent: p[1], ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    });
    gsap.to('#berry-canvas', {
      yPercent: 14, opacity: 0.35, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'bottom 92%', end: 'bottom 30%', scrub: true }
    });

    // Generic reveals
    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      gsap.from(el, { y: 48, opacity: 0, duration: 0.95, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%' } });
    });
    document.querySelectorAll('[data-reveal-group]').forEach(function (g) {
      gsap.from(g.children, { y: 48, opacity: 0, scale: 0.97, duration: 0.85, ease: 'power3.out', stagger: 0.09, scrollTrigger: { trigger: g, start: 'top 85%' } });
    });

    // Ramps grow in
    document.querySelectorAll('.lr-ramp').forEach(function (r) {
      gsap.from(r.children, { scaleY: 0, transformOrigin: 'bottom', duration: 0.55, ease: 'power2.out', stagger: 0.045, scrollTrigger: { trigger: r, start: 'top 88%' } });
    });

    // Big type drifts sideways on scrub
    gsap.fromTo('.type-aa', { xPercent: -5 }, { xPercent: 3, ease: 'none', scrollTrigger: { trigger: '.type-stage', start: 'top bottom', end: 'bottom top', scrub: 1 } });

    // Counters
    document.querySelectorAll('[data-count]').forEach(function (el) {
      var end = parseFloat(el.dataset.count);
      var suffix = el.dataset.suffix || '';
      var obj = { v: 0 };
      gsap.to(obj, {
        v: end, duration: 1.6, ease: 'power1.out',
        scrollTrigger: { trigger: el, start: 'top 92%' },
        onUpdate: function () { el.textContent = Math.round(obj.v) + suffix; }
      });
    });

    // Progress bars
    document.querySelectorAll('.r-prog i').forEach(function (bar) {
      gsap.to(bar, { width: (bar.dataset.val || 70) + '%', duration: 1.2, ease: 'power2.out', scrollTrigger: { trigger: bar, start: 'top 92%' } });
    });

    // Horizontal example gallery (desktop)
    var mm = gsap.matchMedia();
    mm.add('(min-width: 961px)', function () {
      var track = document.querySelector('.ex-track');
      if (!track) return;
      var amt = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
      var tween = gsap.to(track, {
        x: function () { return -amt(); }, ease: 'none',
        scrollTrigger: { trigger: '#examples', start: 'top top', end: function () { return '+=' + amt(); }, scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true }
      });
      return function () { if (tween.scrollTrigger) tween.scrollTrigger.kill(); tween.kill(); };
    });

    // CTA band scales in
    gsap.from('.cta__in', { scale: 0.94, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.cta', start: 'top 82%' } });
  }

  /* ---------- LITE motion (reduced motion: opacity-only) ---------- */
  function startLite() {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.hero__in > *', { opacity: 0, duration: 0.7, stagger: 0.08 });
    document.querySelectorAll('[data-reveal], [data-reveal-group]').forEach(function (el) {
      gsap.from(el, { opacity: 0, duration: 0.6, scrollTrigger: { trigger: el, start: 'top 88%' } });
    });
    staticFinalize();
  }

  /* ---------- Boot: probe rAF, then pick a tier ---------- */
  var rafOk = false;
  requestAnimationFrame(function () { rafOk = true; });
  setTimeout(function () {
    if (window.gsap && rafOk) {
      if (RM) startLite(); else startFull();
    } else {
      staticFinalize();
    }
  }, 300);

  /* ---------- Footer year ---------- */
  var y = document.getElementById('yr');
  if (y) y.textContent = String(new Date().getFullYear());
})();
