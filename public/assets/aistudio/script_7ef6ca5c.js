(function () {
  'use strict';

  var intro = document.getElementById('intro');
  var screens = document.querySelectorAll('[data-screen]');
  var tabs = document.querySelectorAll('[data-tab]');
  var platformButtons = document.querySelectorAll('[data-platform]');
  var cards = document.querySelectorAll('[data-card]');
  var replayButton = document.getElementById('replay');

  /* ---------- Bottom tabs ---------- */
  function showScreen(name) {
    screens.forEach(function (screen) {
      screen.hidden = screen.getAttribute('data-screen') !== name;
    });
    tabs.forEach(function (tab) {
      var active = tab.getAttribute('data-tab') === name;
      tab.classList.toggle('is-active', active);
      if (active) {
        tab.setAttribute('aria-current', 'page');
      } else {
        tab.removeAttribute('aria-current');
      }
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      showScreen(tab.getAttribute('data-tab'));
    });
  });

  /* ---------- Channels: pick a platform ---------- */
  function showPlatform(name) {
    platformButtons.forEach(function (button) {
      var active = button.getAttribute('data-platform') === name;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    cards.forEach(function (card) {
      card.hidden = card.getAttribute('data-card') !== name;
    });
  }

  platformButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      showPlatform(button.getAttribute('data-platform'));
    });
  });

  /* ---------- Splash / intro ---------- */
  var app = document.getElementById('app');
  var appLogo = document.querySelector('.app-bar__logo');
  var stage = document.getElementById('introStage');
  var lockup = document.getElementById('introLockup');
  var tilt = document.getElementById('introTilt');
  var arc = document.getElementById('introArc');
  var head = document.getElementById('introHead');
  var introName = document.getElementById('introName');
  var introLogo = document.getElementById('introLogo');
  var cv = document.getElementById('introFx');
  var ctx = cv.getContext('2d');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Timeline in seconds. Make the splash faster or slower here.
  // "exit" is when the screen opens and the logo flies into the app bar.
  var T = reduceMotion
    ? { prog0: 0, prog1: 0.6, logo: 0, land: 0, exit: 1.4, done: 2.0 }
    : { prog0: 1.2, prog1: 3.8, logo: 1.4, land: 2.6, exit: 4.4, done: 5.5 };

  // Particle colours (light shades so they show on the navy background)
  var PALETTE = [
    ['255,255,255', 0.35],
    ['201,205,235', 0.35],
    ['112,121,214', 0.30]
  ];

  function pickColor() {
    var r = Math.random();
    for (var i = 0; i < PALETTE.length; i++) {
      r -= PALETTE[i][1];
      if (r <= 0) { return PALETTE[i][0]; }
    }
    return PALETTE[0][0];
  }

  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  // Split the church name into words and letters so the letters can animate one by one
  (function splitName() {
    var text = introName.textContent.trim();
    var words = text.split(/\s+/);
    var n = 0;
    introName.setAttribute('aria-label', text);
    introName.textContent = '';
    words.forEach(function (word) {
      var wrap = document.createElement('span');
      wrap.className = 'w';
      wrap.setAttribute('aria-hidden', 'true');
      Array.from(word).forEach(function (letter) {
        var span = document.createElement('span');
        span.className = 'ch';
        span.textContent = letter;
        span.style.setProperty('--i', n++);
        wrap.appendChild(span);
      });
      introName.appendChild(wrap);
      introName.appendChild(document.createTextNode(' '));
    });
  })();

  var W = 0, H = 0, cx = 0, cy = 0, R = 0, parts = [];
  var t0 = 0, raf = 0, timers = [], running = false;
  var px = 0, py = 0, tx = 0, ty = 0, usingPointer = false;

  function buildParticles() {
    var count = W < 420 ? 170 : 280;
    parts = [];
    for (var i = 0; i < count; i++) {
      parts.push({
        a: (i / count) * Math.PI * 2 + Math.random() * 0.02,
        d: Math.max(W, H) * (0.55 + Math.random() * 0.7),
        swirl: 2.4 + Math.random() * 3.2,
        delay: Math.random() * 0.6,
        dur: 0.8 + Math.random() * 0.8,
        off: (Math.random() - 0.5) * 5,
        size: 0.9 + Math.random() * 2.1,
        rgb: pickColor(),
        ph: Math.random() * 6.28,
        sp: 80 + Math.random() * 200,
        al: 0.6 + Math.random() * 0.4,
        px: null, py: null, bx: null, by: 0, dx: 0, dy: 0
      });
    }
  }

  function measure() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = intro.clientWidth;
    H = intro.clientHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // centre of the logo (offsets ignore CSS transforms)
    cx = lockup.offsetLeft + stage.offsetLeft + stage.offsetWidth / 2;
    cy = lockup.offsetTop + stage.offsetTop + stage.offsetHeight / 2;
    R = stage.offsetWidth * 0.55;
    buildParticles();
  }

  function ringPos(p, t, rot) {
    var e = easeOut(clamp((t - p.delay) / p.dur, 0, 1));
    var rad = lerp(p.d, R + p.off + Math.sin(t * 3 + p.ph) * 1.6 * e, e);
    var ang = p.a + (1 - e) * p.swirl + rot * e;
    return { x: cx + Math.cos(ang) * rad, y: cy + Math.sin(ang) * rad, e: e, ang: ang };
  }

  function drawParticles(t) {
    ctx.clearRect(0, 0, W, H);
    var rot = t * 0.5;
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i], x, y, alpha;
      if (t < T.land) {
        var r = ringPos(p, t, rot);
        x = r.x; y = r.y;
        alpha = clamp(r.e * 2.5 + 0.1, 0, 1) * p.al;
        if (r.e < 1 && p.px !== null) {            // streak while flying in
          ctx.strokeStyle = 'rgba(' + p.rgb + ',' + (alpha * 0.45) + ')';
          ctx.lineWidth = p.size * 0.7;
          ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(x, y); ctx.stroke();
        }
        p.px = x; p.py = y;
      } else {
        var dt = t - T.land;
        if (p.bx === null) {                        // burst outwards when the logo lands
          var b = ringPos(p, T.land, T.land * 0.5);
          p.bx = b.x; p.by = b.y;
          p.dx = Math.cos(b.ang) - Math.sin(b.ang) * 0.35;
          p.dy = Math.sin(b.ang) + Math.cos(b.ang) * 0.35;
        }
        var dist = p.sp * (1 - Math.exp(-3 * dt)) / 3;
        x = p.bx + p.dx * dist;
        y = p.by + p.dy * dist;
        alpha = Math.max(0, 1 - dt / 1.2) * p.al;
        if (alpha <= 0) { continue; }
      }
      ctx.fillStyle = 'rgba(' + p.rgb + ',' + alpha + ')';
      ctx.beginPath(); ctx.arc(x, y, p.size, 0, 6.2832); ctx.fill();
    }
  }

  function loop(now) {
    if (!running) { return; }
    var t = (now - t0) / 1000;

    if (!reduceMotion) {
      if (t < T.land + 1.4) { drawParticles(t); } else { ctx.clearRect(0, 0, W, H); }
    }

    // progress ring with a glowing head
    var pe = easeInOut(clamp((t - T.prog0) / (T.prog1 - T.prog0), 0, 1));
    arc.style.strokeDashoffset = 1 - pe;
    var ang = pe * Math.PI * 2;
    head.setAttribute('cx', 50 + 48 * Math.cos(ang));
    head.setAttribute('cy', 50 + 48 * Math.sin(ang));

    // 3D tilt: follows the finger / mouse, otherwise sways by itself
    if (!usingPointer) { tx = Math.sin(t * 1.1) * 0.35; ty = Math.cos(t * 0.8) * 0.3; }
    px += (tx - px) * 0.08;
    py += (ty - py) * 0.08;
    tilt.style.transform = 'perspective(900px) rotateX(' + (-py * 9) + 'deg) rotateY(' + (px * 12) + 'deg)';

    raf = requestAnimationFrame(loop);
  }

  window.addEventListener('pointermove', function (e) {
    if (!running) { return; }
    var box = intro.getBoundingClientRect();
    usingPointer = true;
    tx = (e.clientX - box.left) / box.width - 0.5;
    ty = (e.clientY - box.top) / box.height - 0.5;
  }, { passive: true });

  window.addEventListener('resize', function () {
    if (running) { measure(); }
  });

  // At the end the logo does not disappear: it shrinks and flies
  // into the logo spot of the app bar while the screen opens.
  function flyLogoToAppBar() {
    var target = appLogo.getBoundingClientRect();
    var from = stage.getBoundingClientRect();
    if (!target.width || !target.height || !from.width) { return; }
    var side = from.width;
    var ratio = (introLogo.naturalWidth && introLogo.naturalHeight)
      ? introLogo.naturalWidth / introLogo.naturalHeight : 1;
    var visibleH = ratio >= 1 ? side / ratio : side;
    var scale = target.height / visibleH;
    var dx = (target.left + target.width / 2) - (from.left + from.width / 2);
    var dy = (target.top + target.height / 2) - (from.top + from.height / 2);
    stage.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(' + scale + ')';
  }

  function later(fn, seconds) { timers.push(setTimeout(fn, seconds * 1000)); }

  function playIntro() {
    timers.forEach(clearTimeout);
    timers = [];
    cancelAnimationFrame(raf);

    showScreen('home');
    showPlatform('telegram');

    app.classList.add('is-splashing');
    intro.hidden = false;
    intro.classList.remove('is-in', 'is-logo', 'is-land', 'is-exit');
    stage.style.transition = 'none';
    stage.style.transform = '';
    arc.style.strokeDashoffset = 1;
    usingPointer = false;
    void intro.offsetWidth;                 // restart the CSS animations
    stage.style.transition = '';

    measure();
    running = true;
    t0 = performance.now();
    raf = requestAnimationFrame(loop);

    later(function () { intro.classList.add('is-in'); }, 0.1);
    later(function () { intro.classList.add('is-logo'); }, T.logo);
    later(function () { intro.classList.add('is-land'); }, T.land);
    later(function () {
      intro.classList.add('is-exit');
      usingPointer = true; tx = 0; ty = 0;  // level the tilt before the flight
      if (reduceMotion) {
        app.classList.remove('is-splashing');
      } else {
        flyLogoToAppBar();
      }
    }, T.exit);
    later(function () {
      running = false;
      cancelAnimationFrame(raf);
      app.classList.remove('is-splashing'); // the real logo is now exactly under the flying one
      intro.hidden = true;
    }, T.done);
  }

  replayButton.addEventListener('click', playIntro);

  // Start when the logo and the Amharic font are ready (waits at most 1.5 s for the font)
  var logoReady = (introLogo.decode ? introLogo.decode() : Promise.resolve()).catch(function () {});
  var fontReady = (document.fonts && document.fonts.load)
    ? Promise.race([
        document.fonts.load('700 1em "Noto Sans Ethiopic"', 'ቦኖሻ እናት ቃለ ሕይወት ቤተ ክርስቲያን').catch(function () {}),
        new Promise(function (resolve) { setTimeout(resolve, 1500); })
      ])
    : Promise.resolve();
  Promise.all([logoReady, fontReady]).then(playIntro);

  /* ---------- Open the native app when it is installed ---------- */
  // On Android, an "intent" link opens the installed app and automatically
  // falls back to the website when the app is not installed.
  // On iPhone and iPad, the normal https links are "universal links":
  // iOS opens the app by itself when it is installed, and the website otherwise.
  // On computers the website opens as usual.
  // The account names are read from the links in index.html, so that is the
  // only place you need to edit.
  function androidIntentFor(link) {
    var platform = link.getAttribute('data-app');
    var url = link.getAttribute('href');
    var path = url.replace(/^https?:\/\/[^\/]+/, '');
    var fallback = 'S.browser_fallback_url=' + encodeURIComponent(url) + ';end';
    var first = path.replace(/^\//, '').split(/[\/?#]/)[0];

    if (platform === 'telegram') {
      return 'intent://resolve?domain=' + first + '#Intent;scheme=tg;package=org.telegram.messenger;' + fallback;
    }
    if (platform === 'instagram') {
      return 'intent://instagram.com/_u/' + first + '/#Intent;scheme=https;package=com.instagram.android;' + fallback;
    }
    if (platform === 'youtube') {
      return 'intent://www.youtube.com' + path + '#Intent;scheme=https;package=com.google.android.youtube;' + fallback;
    }
    if (platform === 'tiktok') {
      return 'intent://www.tiktok.com' + path + '#Intent;scheme=https;package=com.zhiliaoapp.musically;' + fallback;
    }
    return null;
  }

  var isAndroid = /Android/i.test(navigator.userAgent);

  if (isAndroid) {
    document.querySelectorAll('a[data-app]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        var intent = androidIntentFor(link);
        if (!intent) { return; }
        event.preventDefault();
        window.location.href = intent;
      });
    });
  }
})();
