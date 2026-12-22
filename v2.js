(function () {
  var raw = (document.documentElement.lang || 'zh-CN').toLowerCase();
  var locale = raw.indexOf('en') === 0 ? 'en' : (raw.indexOf('hant') > -1 || raw.indexOf('tw') > -1 || raw.indexOf('hk') > -1) ? 'zh-Hant' : 'zh-CN';
  var strings = {
    'zh-CN': {
      openMenu: '打开菜单', closeMenu: '关闭菜单',
      expand: '展开', collapse: '收起', copied: '已复制 ✓',
      viewPhoto: '看主持人照片', back3D: '回到 3D',
      takePhoto: '按快门，拍一张照片', retractPhoto: '收回相片',
      light: '浅色', dark: '深色',
      toLight: '切换到浅色模式', toDark: '切换到深色模式',
      language: '切换语言', chooseLanguage: '选择语言', short: '简'
    },
    'zh-Hant': {
      openMenu: '打開菜單', closeMenu: '關閉菜單',
      expand: '展開', collapse: '收起', copied: '已複製 ✓',
      viewPhoto: '看主持人照片', back3D: '回到 3D',
      takePhoto: '按快門，拍一張照片', retractPhoto: '收回相片',
      light: '淺色', dark: '深色',
      toLight: '切換到淺色模式', toDark: '切換到深色模式',
      language: '切換語言', chooseLanguage: '選擇語言', short: '繁'
    },
    'en': {
      openMenu: 'Open menu', closeMenu: 'Close menu',
      expand: 'Expand', collapse: 'Collapse', copied: 'Copied ✓',
      viewPhoto: 'View host photo', back3D: 'Back to 3D',
      takePhoto: 'Take a photo', retractPhoto: 'Retract photo',
      light: 'Light', dark: 'Dark',
      toLight: 'Switch to light mode', toDark: 'Switch to dark mode',
      language: 'Change language', chooseLanguage: 'Choose language', short: 'EN'
    }
  };
  window.CV_LOCALE = locale;
  window.CV_T = function (key) {
    return (strings[locale] && strings[locale][key]) || (strings['zh-CN'] && strings['zh-CN'][key]) || '';
  };
})();

(function () {
  'use strict';

  /* header state */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* mobile menu */
  var menuToggle = document.querySelector('.menu-toggle');
  var mobileMenu = document.querySelector('.mobile-menu');
  if (menuToggle && mobileMenu) {
    var setMenu = function (open) {
      document.body.classList.toggle('menu-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? CV_T('closeMenu') : CV_T('openMenu'));
    };
    menuToggle.addEventListener('click', function () {
      setMenu(!document.body.classList.contains('menu-open'));
    });
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setMenu(false);
    });
  }

  /* reveal on scroll */
  var revealItems = document.querySelectorAll('[data-reveal]');
  if (revealItems.length) {
    if ('IntersectionObserver' in window) {
      var revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealIO.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      revealItems.forEach(function (item) { revealIO.observe(item); });
    } else {
      revealItems.forEach(function (item) { item.classList.add('is-visible'); });
    }
  }

  /* accordions (highlights / cases) */
  document.querySelectorAll('[data-acc]').forEach(function (button) {
    button.addEventListener('click', function () {
      var item = button.closest('.acc, .case, .tl-item');
      if (!item) return;
      var open = item.classList.toggle('open');
      button.setAttribute('aria-expanded', String(open));
      var text = button.querySelector('.acc-label, .toggle-label');
      if (text) {
        if (!button.hasAttribute('data-label-closed')) button.setAttribute('data-label-closed', text.textContent.trim());
        text.textContent = open ? CV_T('collapse') : button.getAttribute('data-label-closed');
      }
      if (open) {
        document.querySelectorAll('video').forEach(function (video) {
          if (!item.contains(video) && !video.paused) video.pause();
        });
      } else {
        item.querySelectorAll('video').forEach(function (video) {
          if (!video.paused) video.pause();
        });
      }
    });
  });

  /* filters */
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var buttons = group.querySelectorAll('[data-filter]');
    var scope = group.closest('[data-filter-scope]') || document;
    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        buttons.forEach(function (other) {
          other.classList.remove('is-active');
          other.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('is-active');
        button.setAttribute('aria-pressed', 'true');
        var filter = button.getAttribute('data-filter');
        scope.querySelectorAll('[data-filter-item]').forEach(function (item) {
          var show = filter === 'all' || item.getAttribute('data-filter-item') === filter;
          item.classList.toggle('is-hidden', !show);
          if (!show) {
            item.querySelectorAll('video').forEach(function (video) {
              if (!video.paused) video.pause();
            });
          }
        });
      });
    });
  });

  /* inline film cards */
  document.querySelectorAll('[data-inline-video]').forEach(function (wrap) {
    var video = wrap.querySelector('video');
    var play = wrap.querySelector('[data-play]');
    if (!video) return;
    var sync = function () {
      wrap.classList.toggle('is-playing', !video.paused);
    };
    var toggle = function () {
      if (video.paused) {
        var played = video.play();
        if (played && played.catch) played.catch(function () {});
      } else {
        video.pause();
      }
    };
    video.addEventListener('click', toggle);
    if (play) play.addEventListener('click', function (event) { event.stopPropagation(); toggle(); });
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);
    video.addEventListener('ended', function () { sync(); video.currentTime = 0; });
    if ('IntersectionObserver' in window) {
      var vis = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting && !video.paused) video.pause();
        });
      }, { threshold: 0.2 });
      vis.observe(wrap);
    }
  });

  /* video modal */
  var modal = document.querySelector('#videoModal');
  if (modal) {
    var modalVideo = modal.querySelector('video');
    var openButtons = document.querySelectorAll('[data-video-open]');
    var openModal = function () {
      document.querySelectorAll('[data-voice-audio]').forEach(function (node) { node.pause(); });
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      if (modalVideo) {
        modalVideo.currentTime = 0;
        var played = modalVideo.play();
        if (played && played.catch) played.catch(function () {});
      }
    };
    var closeModal = function () {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      if (modalVideo) modalVideo.pause();
    };
    openButtons.forEach(function (button) {
      button.addEventListener('click', openModal);
    });
    modal.querySelectorAll('[data-modal-close]').forEach(function (button) {
      button.addEventListener('click', closeModal);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });
  }

  /* copy email */
  document.querySelectorAll('[data-copy]').forEach(function (button) {
    button.addEventListener('click', function () {
      var text = button.getAttribute('data-copy');
      var label = button.querySelector('.copy-label') || button;
      var original = label.textContent;
      var done = function () {
        label.textContent = CV_T('copied');
        button.classList.add('is-copied');
        setTimeout(function () {
          label.textContent = original;
          button.classList.remove('is-copied');
        }, 1800);
      };
      var fallback = function () {
        var field = document.createElement('textarea');
        field.value = text;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        try { document.execCommand('copy'); } catch (error) {}
        field.remove();
        done();
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(fallback);
      } else {
        fallback();
      }
    });
  });

  /* 3D / photo toggle */
  document.querySelectorAll('[data-model-stage]').forEach(function (stage) {
    var button = stage.querySelector('[data-model-toggle]');
    var label = button ? button.querySelector('.toggle-label') : null;
    if (!button) return;
    button.addEventListener('click', function () {
      var photo = stage.classList.toggle('show-photo');
      button.setAttribute('aria-pressed', String(photo));
      if (label) label.textContent = photo ? CV_T('back3D') : CV_T('viewPhoto');
    });
    var viewer = stage.querySelector('model-viewer');
    var forcePhoto = function () {
      stage.classList.add('show-photo');
      button.setAttribute('aria-pressed', 'true');
      if (label) label.textContent = CV_T('back3D');
    };
    if (location.protocol === 'file:' || !viewer) forcePhoto();
    if (viewer) {
      viewer.addEventListener('error', function () { if (!viewer.loaded) forcePhoto(); });
    }
  });

  /* hero visual section rail */
  var railLinks = document.querySelectorAll('.rail a');
  if (railLinks.length && 'IntersectionObserver' in window) {
    var targets = [];
    railLinks.forEach(function (link) {
      var id = link.getAttribute('href');
      if (id && id.charAt(0) === '#') {
        var section = document.querySelector(id);
        if (section) targets.push(section);
      }
    });
    var railIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        railLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-42% 0px -52% 0px' });
    targets.forEach(function (target) { railIO.observe(target); });
  }

  /* print button */
  document.querySelectorAll('[data-print]').forEach(function (button) {
    button.addEventListener('click', function () { window.print(); });
  });
})();

/* ---------- hero studio: shutter -> photo, mic -> voice ---------- */
(function () {
  var studio = document.querySelector('[data-studio]');
  if (!studio) return;
  var shutter = studio.querySelector('[data-shutter]');
  var mic = studio.querySelector('[data-mic]');
  var audio = studio.querySelector('[data-voice-audio]');
  var photo = studio.querySelector('[data-photo]');
  var viewer = studio.querySelector('model-viewer');
  var flashTimer;
  var audioCtx;

  function shutterSound() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var now = audioCtx.currentTime;
      var len = Math.floor(audioCtx.sampleRate * 0.09);
      var buffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < len; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
      }
      var src = audioCtx.createBufferSource();
      src.buffer = buffer;
      var hp = audioCtx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1600;
      var g1 = audioCtx.createGain();
      g1.gain.setValueAtTime(0.32, now);
      g1.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      src.connect(hp).connect(g1).connect(audioCtx.destination);
      src.start(now);

      var osc = audioCtx.createOscillator();
      osc.type = 'square';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(70, now + 0.06);
      var g2 = audioCtx.createGain();
      g2.gain.setValueAtTime(0.16, now);
      g2.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(g2).connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.09);

      var osc2 = audioCtx.createOscillator();
      osc2.type = 'square';
      osc2.frequency.setValueAtTime(140, now + 0.09);
      osc2.frequency.exponentialRampToValueAtTime(60, now + 0.16);
      var g3 = audioCtx.createGain();
      g3.gain.setValueAtTime(0.1, now + 0.09);
      g3.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc2.connect(g3).connect(audioCtx.destination);
      osc2.start(now + 0.09);
      osc2.stop(now + 0.18);
    } catch (error) {}
  }

  if (shutter) {
    shutter.addEventListener('click', function () {
      var voice = document.querySelector('[data-voice-audio]');
      if (voice && !voice.paused) voice.pause();
      shutterSound();
      studio.classList.remove('is-flashing');
      void studio.offsetWidth;
      studio.classList.add('is-flashing');
      clearTimeout(flashTimer);
      flashTimer = setTimeout(function () { studio.classList.remove('is-flashing'); }, 450);
      studio.classList.remove('has-photo');
      setTimeout(function () {
        studio.classList.add('has-photo');
        if (photo) {
          photo.classList.remove('is-fresh');
          void photo.offsetWidth;
          photo.classList.add('is-fresh');
        }
      }, 180);
    });
  }

  var closePhoto = studio.querySelector('[data-photo-close]');
  if (closePhoto) {
    closePhoto.addEventListener('click', function (event) {
      event.stopPropagation();
      studio.classList.remove('has-photo');
    });
  }

  if (mic && audio) {
    mic.addEventListener('click', function () {
      if (audio.paused) {
        audio.currentTime = 0;
        var played = audio.play();
        if (played && played.catch) played.catch(function () {});
      } else {
        audio.pause();
      }
    });
    audio.addEventListener('play', function () { studio.classList.add('is-speaking'); });
    audio.addEventListener('pause', function () { studio.classList.remove('is-speaking'); });
    audio.addEventListener('ended', function () {
      studio.classList.remove('is-speaking');
      audio.currentTime = 0;
    });
  }

  var fail = function () { studio.classList.add('model-failed'); };
  if (!viewer || location.protocol === 'file:') {
    fail();
  } else {
    viewer.addEventListener('error', function () { if (!viewer.loaded) fail(); });
    setTimeout(function () { if (!viewer.loaded) fail(); }, 15000);
  }
})();



/* ---------- opening cover: pointer parallax + shutter ---------- */
(function () {
  var stage = document.querySelector('[data-cover]');
  if (!stage) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var flashTimer;
  var audioCtx;
  var print = stage.querySelector('[data-cover-print]');
  var printClose = stage.querySelector('[data-cover-print-close]');
  var hero = stage.closest('.hero-cover');
  var cameraButton = stage.querySelector('.cover-camera');
  var shutterLabel = stage.querySelector('[data-cover-shutter-text]');
  var shutterArrow = stage.querySelector('[data-cover-shutter-arrow]');

  function setVars(x, y) {
    stage.style.setProperty('--cam-x', (x * 26).toFixed(1) + 'px');
    stage.style.setProperty('--cam-y', (y * 18).toFixed(1) + 'px');
    stage.style.setProperty('--cam-rx', (-y * 7).toFixed(2) + 'deg');
    stage.style.setProperty('--cam-ry', (x * 8).toFixed(2) + 'deg');
    stage.style.setProperty('--word-x', (-x * 16).toFixed(1) + 'px');
    stage.style.setProperty('--word-y', (-y * 10).toFixed(1) + 'px');
    stage.style.setProperty('--sh-x', (x * 10).toFixed(1) + 'px');
    stage.style.setProperty('--sh-y', (y * 7).toFixed(1) + 'px');
  }

  stage.addEventListener('pointermove', function (event) {
    if (reduce.matches || event.pointerType === 'touch') return;
    var rect = stage.getBoundingClientRect();
    var x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    var y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    x = Math.max(-1, Math.min(1, x));
    y = Math.max(-1, Math.min(1, y));
    setVars(x.toFixed(3), y.toFixed(3));
  });
  stage.addEventListener('pointerleave', function () { setVars(0, 0); });

  function shutterSound() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var now = audioCtx.currentTime;
      var len = Math.floor(audioCtx.sampleRate * 0.09);
      var buffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < len; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
      }
      var src = audioCtx.createBufferSource();
      src.buffer = buffer;
      var hp = audioCtx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1600;
      var g1 = audioCtx.createGain();
      g1.gain.setValueAtTime(0.34, now);
      g1.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      src.connect(hp).connect(g1).connect(audioCtx.destination);
      src.start(now);

      var osc = audioCtx.createOscillator();
      osc.type = 'square';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(70, now + 0.06);
      var g2 = audioCtx.createGain();
      g2.gain.setValueAtTime(0.16, now);
      g2.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(g2).connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.09);

      var osc2 = audioCtx.createOscillator();
      osc2.type = 'square';
      osc2.frequency.setValueAtTime(140, now + 0.09);
      osc2.frequency.exponentialRampToValueAtTime(60, now + 0.16);
      var g3 = audioCtx.createGain();
      g3.gain.setValueAtTime(0.1, now + 0.09);
      g3.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc2.connect(g3).connect(audioCtx.destination);
      osc2.start(now + 0.09);
      osc2.stop(now + 0.18);
    } catch (error) {}
  }

  function setPrint(open) {
    stage.classList.toggle('has-print', open);
    if (hero) hero.classList.toggle('is-printing', open);
    if (print) {
      print.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (open) print.removeAttribute('inert');
      else print.setAttribute('inert', '');
    }
    if (shutterLabel) shutterLabel.textContent = open ? 'Put It Back' : 'Press the Shutter';
    if (shutterArrow) shutterArrow.textContent = open ? '←' : '→';
    document.querySelectorAll('[data-cover-shutter]').forEach(function (button) {
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      button.setAttribute('aria-label', open ? CV_T('retractPhoto') : CV_T('takePhoto'));
    });
    if (cameraButton) cameraButton.setAttribute('aria-label', open ? CV_T('retractPhoto') : CV_T('takePhoto'));
    if (!open && cameraButton && print && print.contains(document.activeElement)) {
      cameraButton.focus();
    }
  }

  document.querySelectorAll('[data-cover-shutter]').forEach(function (button) {
    button.addEventListener('click', function (event) {
      event.preventDefault();
      if (stage.classList.contains('has-print')) {
        setPrint(false);
        return;
      }
      shutterSound();
      stage.classList.remove('is-flashing');
      void stage.offsetWidth;
      stage.classList.add('is-flashing');
      clearTimeout(flashTimer);
      flashTimer = setTimeout(function () { stage.classList.remove('is-flashing'); }, 460);
      setPrint(true);
    });
  });

  if (printClose) {
    printClose.addEventListener('click', function (event) {
      event.stopPropagation();
      setPrint(false);
    });
  }

  if (print) {
    print.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setPrint(false); });
    });
  }

  document.addEventListener('keydown', function (event) {
    if ((event.key === 'Escape' || event.key === 'Esc') && stage.classList.contains('has-print')) {
      setPrint(false);
      if (cameraButton) cameraButton.focus();
    }
  });
})();

/* ---------- theme + language controls ---------- */
(function () {
  var root = document.documentElement;
  var themeBtn = document.querySelector('[data-theme-toggle]');
  var langBtn = document.querySelector('[data-lang-toggle]');
  var langMenu = document.querySelector('[data-lang-menu]');
  var langWrap = document.querySelector('[data-lang-switch]');

  function syncTheme() {
    var light = root.getAttribute('data-theme') === 'light';
    if (themeBtn) {
      var label = themeBtn.querySelector('[data-theme-label]');
      if (label) label.textContent = CV_T(light ? 'dark' : 'light');
      var action = CV_T(light ? 'toDark' : 'toLight');
      themeBtn.setAttribute('aria-label', action);
      themeBtn.setAttribute('title', action);
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', light ? '#f2eee3' : '#0a0a0b');
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var light = root.getAttribute('data-theme') !== 'light';
      if (light) root.setAttribute('data-theme', 'light');
      else root.removeAttribute('data-theme');
      try { localStorage.setItem('cv-theme', light ? 'light' : 'dark'); } catch (error) {}
      syncTheme();
    });
    syncTheme();
  }

  if (langBtn && langMenu) {
    var langLabel = langBtn.querySelector('[data-lang-label]');
    if (langLabel) langLabel.textContent = CV_T('short');
    langBtn.setAttribute('aria-label', CV_T('language'));
    langBtn.setAttribute('title', CV_T('language'));
    langMenu.setAttribute('aria-label', CV_T('chooseLanguage'));
    var locale = window.CV_LOCALE;
    var options = langMenu.querySelectorAll('[data-lang-option]');
    options.forEach(function (option) {
      var same = option.getAttribute('data-lang-option') === locale;
      option.classList.toggle('is-current', same);
      if (same) option.setAttribute('aria-current', 'true');
      else option.removeAttribute('aria-current');
    });
    var setOpen = function (open) {
      langMenu.hidden = !open;
      langBtn.setAttribute('aria-expanded', String(open));
    };
    langBtn.addEventListener('click', function (event) {
      event.stopPropagation();
      setOpen(langMenu.hidden);
    });
    options.forEach(function (option) {
      option.addEventListener('click', function (event) {
        event.stopPropagation();
        var targetLocale = option.getAttribute('data-lang-option');
        if (targetLocale === locale) {
          setOpen(false);
          langBtn.focus();
          return;
        }
        var file = location.pathname.split('/').pop() || 'index.html';
        var base = file.replace(/\.en\.html$/i, '').replace(/\.zh-hant\.html$/i, '').replace(/\.html$/i, '');
        if (!base) base = 'index';
        var suffix = targetLocale === 'en' ? '.en.html' : targetLocale === 'zh-Hant' ? '.zh-hant.html' : '.html';
        var target = location.pathname.replace(/[^/]*$/, base + suffix) + location.search + location.hash;
        window.location.href = target;
      });
    });
    document.addEventListener('click', function (event) {
      if (!langMenu.hidden && langWrap && !langWrap.contains(event.target)) setOpen(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !langMenu.hidden) {
        setOpen(false);
        langBtn.focus();
      }
    });
  }
})();
