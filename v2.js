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
      menuToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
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
      if (text) text.textContent = open ? '收起' : '展开';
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
        label.textContent = '已复制 ✓';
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
      if (label) label.textContent = photo ? '回到 3D' : '看主持人照片';
    });
    var viewer = stage.querySelector('model-viewer');
    var forcePhoto = function () {
      stage.classList.add('show-photo');
      button.setAttribute('aria-pressed', 'true');
      if (label) label.textContent = '回到 3D';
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