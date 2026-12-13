(function () {
  var apps = window.AKARWORKS_APPS || [];
  var appMap = {};
  for (var i = 0; i < apps.length; i++) {
    appMap[apps[i].slug] = apps[i];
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
  var activeSlug = resolveInitialSlug();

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
    if (!app) return false;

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
      : 'Akar Bilişim Teknolojileri (Akarworks) Google Play ve App Store uygulamaları: Zikirce, Kaşif, Hasibu, Cühela, Kilerce, Tahrir, CueDeck ve Zamera.';
    var accent = app ? app.accent : '#10b981';

    document.title = title;
    document.documentElement.style.setProperty('--accent', accent);
    var descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', desc);
    var canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) canonEl.setAttribute('href', canonicalUrl);
  }

  function render(slug) {
    activeSlug = (slug && appMap[slug]) ? slug : 'home';
    var tabEl = document.getElementById('hub-tabs');
    var mainEl = document.getElementById('hub-content');
    if (!tabEl || !mainEl) return;

    tabEl.innerHTML = window.AkarworksRenderer.renderTabs(activeSlug, siteRoot);
    if (activeSlug === 'home') {
      mainEl.innerHTML = window.AkarworksRenderer.renderHome(siteRoot, activeFilter);
    } else {
      mainEl.innerHTML = window.AkarworksRenderer.renderAppDetail(appMap[activeSlug], siteRoot, detectOS());
    }
    updateMeta(activeSlug);

    var activeTabBtn = tabEl.querySelector('.tab-btn.is-active');
    if (activeTabBtn && typeof activeTabBtn.scrollIntoView === 'function') {
      activeTabBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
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

  document.addEventListener('click', function (ev) {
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

  window.addEventListener('popstate', function (ev) {
    var slug = (ev.state && ev.state.slug) || resolveSlugFromUrl() || 'home';
    render(slug);
  });

  if (!maybeSmartRedirect(activeSlug)) {
    render(activeSlug);
  }
})();
