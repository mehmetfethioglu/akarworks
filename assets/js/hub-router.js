(function () {
  var apps = window.AKARWORKS_APPS || [];
  var liveApps = [];
  var appMap = {};
  for (var i = 0; i < apps.length; i++) {
    appMap[apps[i].slug] = apps[i];
    if (apps[i].overallStatus === 'live') {
      liveApps.push(apps[i]);
    }
  }

  function computeSiteRoot() {
    var path = window.location.pathname || '/';
    var initial = window.__INITIAL_APP__;
    if (initial && initial !== 'home') {
      var re = new RegExp('/' + initial + '/?(index\\.html)?$');
      if (re.test(path)) {
        return path.replace(re, '/');
      }
    }
    path = path.replace(/index\.html$/, '');
    if (path.charAt(path.length - 1) !== '/') {
      path += '/';
    }
    return path;
  }

  var siteRoot = computeSiteRoot();
  var activeFilter = 'all';
  var liveSlideIdx = 0;
  var activeSlug = resolveInitialSlug();
  var activeLightboxIdx = null;
  var touchStartX = null;
  var touchStartY = null;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function detectOS() {
    var ua = navigator.userAgent || navigator.vendor || window.opera || '';
    return {
      isIOS: /iPad|iPhone|iPod/.test(ua) && !window.MSStream
    };
  }

  function resolveSlugFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var qApp = (params.get('app') || '').toLowerCase();
    if (appMap[qApp]) return qApp;

    var hash = (window.location.hash || '').replace(/^#/, '').toLowerCase();
    if (appMap[hash]) return hash;

    var rel = window.location.pathname.slice(siteRoot.length).replace(/\/+$/, '').toLowerCase();
    var seg = rel.split('/')[0];
    if (appMap[seg]) return seg;
    return null;
  }

  function resolveInitialSlug() {
    if (window.__INITIAL_APP__ && (window.__INITIAL_APP__ === 'home' || appMap[window.__INITIAL_APP__])) {
      return window.__INITIAL_APP__;
    }
    return resolveSlugFromUrl() || 'home';
  }

  function maybeSmartRedirect(slug) {
    var params = new URLSearchParams(window.location.search);
    if (params.get('go') !== 'store' && params.get('redirect') !== '1') return false;

    var targetSlug = appMap[slug] ? slug : 'zikirce';
    var app = appMap[targetSlug];
    if (!app || !app.stores) return false;

    var osInfo = detectOS();
    var andLive = app.stores.android.status === 'live';
    var iosLive = app.stores.ios.status === 'live';
    if (!andLive && !iosLive) return false;

    var dest = null;
    if (osInfo.isIOS) {
      dest = iosLive ? app.stores.ios.url : app.stores.android.url;
    } else {
      dest = andLive ? app.stores.android.url : app.stores.ios.url;
    }
    if (dest) {
      var search = window.location.search;
      if (search && search.indexOf('utm_') !== -1 && dest.indexOf('play.google.com') !== -1) {
        dest += '&referrer=' + encodeURIComponent(search.replace(/^\?/, ''));
      }
      window.location.replace(dest);
      return true;
    }
    return false;
  }

  function updateMeta(slug) {
    var app = appMap[slug];
    var rootCanonical = window.AKARWORKS_SITE.rootUrl;
    var canonicalUrl = slug === 'home' ? rootCanonical : rootCanonical + slug + '/';
    var title = app
      ? app.name + ' — Akarworks Uygulama Merkezi'
      : 'Akarworks Uygulamaları — Akar Bilişim Teknolojileri';
    var desc = app
      ? app.shortDesc
      : 'Akar Bilişim Teknolojileri (Akarworks) uygulamaları: Zikirce, Kaşif, Kilerce, HÂKİM, Hasibu, Cühela, Tahrir, CueDeck, Zamera ve Sendio.';

    document.title = title;
    document.documentElement.style.setProperty('--accent', '#236b56');
    var descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', desc);
    var canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) canonEl.setAttribute('href', canonicalUrl);
  }

  function render(slug) {
    closeLightbox();
    activeSlug = (slug && appMap[slug]) ? slug : 'home';
    var tabEl = document.getElementById('hub-tabs');
    var mainEl = document.getElementById('hub-content');
    if (!tabEl || !mainEl) return;

    tabEl.innerHTML = window.AkarworksRenderer.renderTabs(activeSlug, siteRoot);
    if (activeSlug === 'home') {
      mainEl.innerHTML = window.AkarworksRenderer.renderHome(siteRoot, activeFilter, liveSlideIdx, detectOS());
    } else {
      mainEl.innerHTML = window.AkarworksRenderer.renderAppDetail(appMap[activeSlug], siteRoot, detectOS());
    }
    updateMeta(activeSlug);

    var activeTabBtn = tabEl.querySelector('.tab-btn.is-active');
    if (activeTabBtn && typeof activeTabBtn.scrollIntoView === 'function') {
      activeTabBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }

  function stepLiveSlide(delta) {
    if (!liveApps.length) return;
    liveSlideIdx = (liveSlideIdx + delta + liveApps.length) % liveApps.length;
    render('home');
  }

  function navigateTo(slug, pushHistory) {
    var normalized = (slug && appMap[slug]) ? slug : 'home';
    render(normalized);
    if (pushHistory && window.history && window.history.pushState) {
      var targetUrl = normalized === 'home' ? siteRoot : siteRoot + normalized + '/';
      window.history.pushState({ slug: normalized }, '', targetUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showToast(msg) {
    var toast = document.getElementById('hub-toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  function copyOrShare(url, title, allowNativeShare) {
    if (allowNativeShare && navigator.share) {
      navigator.share({ title: title, url: url }).catch(function () {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        showToast('Bağlantı kopyalandı');
      }).catch(function () {
        showToast(url);
      });
    } else {
      showToast(url);
    }
  }

  function getActiveScreenshots() {
    var app = appMap[activeSlug];
    return (app && app.screenshots && app.screenshots.items) || [];
  }

  function renderLightbox() {
    var box = document.getElementById('hub-lightbox');
    if (!box) return;
    var items = getActiveScreenshots();
    if (activeLightboxIdx === null || !items.length) {
      box.hidden = true;
      box.innerHTML = '';
      document.body.classList.remove('lightbox-open');
      return;
    }
    var item = items[activeLightboxIdx];
    box.hidden = false;
    document.body.classList.add('lightbox-open');
    box.innerHTML = '<div class="lightbox-dialog">' +
      '<div class="lightbox-top">' +
      '<strong>' + esc(item.num + ' — ' + item.title) + ' (' + (activeLightboxIdx + 1) + ' / ' + items.length + ')</strong>' +
      '<button type="button" class="lightbox-close" data-lightbox-close="1" aria-label="Kapat">×</button>' +
      '</div>' +
      '<div class="lightbox-stage">' +
      '<button type="button" class="carousel-arrow" data-lightbox-step="-1" aria-label="Önceki ekran">‹</button>' +
      '<img src="' + esc(siteRoot + item.src) + '" alt="' + esc(item.caption) + '">' +
      '<button type="button" class="carousel-arrow" data-lightbox-step="1" aria-label="Sonraki ekran">›</button>' +
      '</div>' +
      '<p class="lightbox-caption">' + esc(item.caption) + '</p>' +
      '</div>';
  }

  function openLightbox(idx) {
    var items = getActiveScreenshots();
    if (!items.length) return;
    activeLightboxIdx = ((idx % items.length) + items.length) % items.length;
    renderLightbox();
  }

  function closeLightbox() {
    if (activeLightboxIdx === null) return;
    activeLightboxIdx = null;
    renderLightbox();
  }

  function stepLightbox(delta) {
    if (activeLightboxIdx === null) return;
    openLightbox(activeLightboxIdx + delta);
  }

  document.addEventListener('click', function (ev) {
    var lbOpen = ev.target.closest('[data-lightbox-idx]');
    if (lbOpen) {
      var lbIdx = parseInt(lbOpen.getAttribute('data-lightbox-idx'), 10);
      if (!isNaN(lbIdx)) openLightbox(lbIdx);
      return;
    }

    var lbStep = ev.target.closest('[data-lightbox-step]');
    if (lbStep) {
      stepLightbox(parseInt(lbStep.getAttribute('data-lightbox-step'), 10) || 0);
      return;
    }

    if (ev.target.closest('[data-lightbox-close]') || (ev.target.id === 'hub-lightbox')) {
      closeLightbox();
      return;
    }

    var liveIdxBtn = ev.target.closest('[data-live-idx]');
    if (liveIdxBtn) {
      var parsed = parseInt(liveIdxBtn.getAttribute('data-live-idx'), 10);
      if (!isNaN(parsed) && parsed >= 0 && parsed < liveApps.length) {
        liveSlideIdx = parsed;
        render('home');
      }
      return;
    }

    var liveStepBtn = ev.target.closest('[data-live-step]');
    if (liveStepBtn) {
      var step = parseInt(liveStepBtn.getAttribute('data-live-step'), 10) || 0;
      stepLiveSlide(step);
      return;
    }

    var navBtn = ev.target.closest('[data-nav]');
    if (navBtn) {
      ev.preventDefault();
      navigateTo(navBtn.getAttribute('data-nav'), true);
      return;
    }

    var filterBtn = ev.target.closest('[data-filter]');
    if (filterBtn) {
      activeFilter = filterBtn.getAttribute('data-filter') || 'all';
      render('home');
      return;
    }

    var shareBtn = ev.target.closest('[data-share-url]');
    if (shareBtn) {
      copyOrShare(shareBtn.getAttribute('data-share-url'), shareBtn.getAttribute('data-share-title'), true);
      return;
    }

    var copyBtn = ev.target.closest('[data-copy-url]');
    if (copyBtn) {
      copyOrShare(copyBtn.getAttribute('data-copy-url'), 'Mağaza Bağlantısı', false);
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (activeLightboxIdx !== null) {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        closeLightbox();
      } else if (ev.key === 'ArrowLeft') {
        ev.preventDefault();
        stepLightbox(-1);
      } else if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        stepLightbox(1);
      }
      return;
    }
    if (activeSlug !== 'home' || !ev.target.closest('.live-showcase')) return;
    if (ev.key === 'ArrowLeft') {
      ev.preventDefault();
      stepLiveSlide(-1);
    } else if (ev.key === 'ArrowRight') {
      ev.preventDefault();
      stepLiveSlide(1);
    }
  });

  document.addEventListener('touchstart', function (ev) {
    if (activeSlug !== 'home' || !ev.target.closest('.live-showcase') || !ev.touches.length) return;
    touchStartX = ev.touches[0].clientX;
    touchStartY = ev.touches[0].clientY;
  }, { passive: true });

  document.addEventListener('touchend', function (ev) {
    if (touchStartX === null || !ev.changedTouches.length) return;
    var dx = ev.changedTouches[0].clientX - touchStartX;
    var dy = ev.changedTouches[0].clientY - touchStartY;
    touchStartX = null;
    touchStartY = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      stepLiveSlide(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  window.addEventListener('popstate', function (ev) {
    var slug = (ev.state && ev.state.slug) || resolveSlugFromUrl() || 'home';
    if (slug === activeSlug) return;
    render(slug);
  });

  if (!maybeSmartRedirect(activeSlug)) {
    render(activeSlug);
  }
})();
