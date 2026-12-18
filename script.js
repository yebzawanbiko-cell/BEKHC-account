(function () {
  'use strict';

  /* ========================================================================
     1. የመግቢያ ገጽ አኒሜሽን (Splash Screen Choreography)
     ======================================================================== */
  var splash = document.getElementById('splash');
  var splashGrid = document.getElementById('splashGrid');
  var scenes = document.querySelectorAll('[data-splash-scene]');
  var showcaseItems = document.querySelectorAll('[data-orbit-step]');

  var LIGHT_SCENES = {
    flash: true,
    wave: true,
    finale: true,
    exit: true,
  };

  function setHidden(el, shouldHide) {
    if (!el) return;
    if (shouldHide) {
      el.setAttribute('hidden', '');
    } else {
      el.removeAttribute('hidden');
    }
  }

  function showSplashScene(name) {
    if (!splash) return;

    var isLight = Boolean(LIGHT_SCENES[name]);
    splash.classList.toggle('is-light', isLight);
    if (splashGrid) {
      setHidden(splashGrid, isLight);
    }

    scenes.forEach(function (el) {
      var list = (el.getAttribute('data-splash-scene') || '').split(/\s+/);
      var visible = list.indexOf(name) !== -1;
      setHidden(el, !visible);
    });

    if (name === 'exit') {
      splash.classList.add('is-exit');
    }
  }

  function showOrbitItem(index) {
    showcaseItems.forEach(function (item) {
      var step = Number(item.getAttribute('data-orbit-step'));
      var isCurrent = step === index;
      setHidden(item, !isCurrent);
      if (isCurrent) {
        item.classList.remove('kinetic-pop', 'kinetic-word');
        void item.offsetWidth;
        var anim = item.getAttribute('data-anim');
        if (anim) {
          item.classList.add(anim);
        }
      }
    });
  }

  function startSplash() {
    if (!splash) return;

    var reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      showSplashScene('finale');
      window.setTimeout(function () {
        showSplashScene('exit');
      }, 1600);
      window.setTimeout(function () {
        setHidden(splash, true);
      }, 2050);
      return;
    }

    showSplashScene('ripple');

    var schedule = [
      { delay: 900, fn: function () { showSplashScene('statement'); } },
      { delay: 1900, fn: function () { showSplashScene('highlight'); } },
      { delay: 3350, fn: function () { showSplashScene('flash'); } },
      { delay: 4650, fn: function () { showSplashScene('orbit'); showOrbitItem(0); } },
      { delay: 5850, fn: function () { showOrbitItem(1); } },
      { delay: 7050, fn: function () { showOrbitItem(2); } },
      { delay: 8250, fn: function () { showOrbitItem(3); } },
      { delay: 9450, fn: function () { showSplashScene('wave'); } },
      { delay: 11650, fn: function () { showSplashScene('finale'); } },
      { delay: 13750, fn: function () { showSplashScene('exit'); } },
      { delay: 14300, fn: function () { setHidden(splash, true); } },
    ];

    schedule.forEach(function (step) {
      window.setTimeout(step.fn, step.delay);
    });
  }

  startSplash();

  /* ========================================================================
     2. የቻናሎች መምረጫ (Channels Segmented Switcher)
     ======================================================================== */
  var platformButtons = document.querySelectorAll('[data-platform]');
  var platformCards = document.querySelectorAll('[data-card]');

  function selectPlatform(platformId) {
    platformButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-platform') === platformId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    platformCards.forEach(function (card) {
      var active = card.getAttribute('data-card') === platformId;
      card.hidden = !active;
      if (active) {
        card.classList.remove('panel-animate');
        void card.offsetWidth;
        card.classList.add('panel-animate');
      }
    });
  }

  platformButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectPlatform(btn.getAttribute('data-platform'));
    });
  });

  /* ========================================================================
     3. ቀላል የገጽ አሰሳ (Navigation & Scroll Highlight)
     ======================================================================== */
  var navTargets = document.querySelectorAll('[data-scroll-to]');
  var topLinks = document.querySelectorAll('.top-nav__link');
  var mobileTabs = document.querySelectorAll('.mobile-tab');
  var sectionIds = ['home', 'channels', 'about'];

  function setActiveNav(id) {
    topLinks.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('data-scroll-to') === id);
    });
    mobileTabs.forEach(function (tab) {
      var active = tab.getAttribute('data-scroll-to') === id;
      tab.classList.toggle('is-active', active);
      if (active) {
        tab.setAttribute('aria-current', 'page');
      } else {
        tab.removeAttribute('aria-current');
      }
    });
  }

  navTargets.forEach(function (el) {
    el.addEventListener('click', function (e) {
      var id = el.getAttribute('data-scroll-to');
      var target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveNav(id);
    });
  });

  window.addEventListener(
    'scroll',
    function () {
      var scrollPos = window.scrollY + 140;
      var current = 'home';
      for (var i = 0; i < sectionIds.length; i++) {
        var el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          current = sectionIds[i];
        }
      }
      setActiveNav(current);
    },
    { passive: true },
  );

  /* ========================================================================
     4. አንድሮይድ ላይ መተግበሪያውን በቀጥታ መክፈቻ (Native App Intents)
     ======================================================================== */
  function androidIntentFor(link) {
    var platform = link.getAttribute('data-app');
    var url = link.getAttribute('href') || '';
    var path = url.replace(/^https?:\/\/[^/]+/, '');
    var fallback = 'S.browser_fallback_url=' + encodeURIComponent(url) + ';end';
    var first = path.replace(/^\//, '').split(/[/?#]/)[0];

    if (platform === 'facebook') {
      return 'intent://www.facebook.com' + path + '#Intent;scheme=https;package=com.facebook.katana;' + fallback;
    }
    if (platform === 'tiktok') {
      return 'intent://www.tiktok.com' + path + '#Intent;scheme=https;package=com.zhiliaoapp.musically;' + fallback;
    }
    if (platform === 'instagram') {
      return 'intent://instagram.com/_u/' + first + '/#Intent;scheme=https;package=com.instagram.android;' + fallback;
    }
    if (platform === 'youtube') {
      return 'intent://www.youtube.com' + path + '#Intent;scheme=https;package=com.google.android.youtube;' + fallback;
    }
    if (platform === 'telegram') {
      return 'intent://resolve?domain=' + first + '#Intent;scheme=tg;package=org.telegram.messenger;' + fallback;
    }
    return null;
  }

  if (/Android/i.test(navigator.userAgent)) {
    document.querySelectorAll('a[data-app]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var intent = androidIntentFor(link);
        if (!intent) return;
        e.preventDefault();
        window.location.href = intent;
      });
    });
  }
})();
