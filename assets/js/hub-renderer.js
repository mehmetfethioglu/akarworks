window.AkarworksRenderer = (function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function appShareUrl(siteRoot, slug) {
    var origin = window.location.origin;
    if (origin && origin !== 'null' && origin.indexOf('http') === 0) {
      return origin + (slug === 'home' ? siteRoot : siteRoot + slug + '/');
    }
    var base = window.AKARWORKS_SITE.rootUrl;
    return slug === 'home' ? base : base + slug + '/';
  }

  function renderTabs(activeSlug, siteRoot) {
    var apps = window.AKARWORKS_APPS || [];
    var homeActive = activeSlug === 'home' ? ' is-active' : '';
    var html = '<button type="button" class="tab-btn' + homeActive + '" role="tab" aria-selected="' + (activeSlug === 'home') + '" data-nav="home">' +
      '<span>🏠 Ana Sayfa</span>' +
      '</button>';

    for (var i = 0; i < apps.length; i++) {
      var app = apps[i];
      var isActive = app.slug === activeSlug;
      var dotClass = app.overallStatus === 'live' ? 'is-live' : 'is-soon';
      html += '<button type="button" class="tab-btn' + (isActive ? ' is-active' : '') + '" role="tab" aria-selected="' + isActive + '" data-nav="' + esc(app.slug) + '">' +
        '<img class="tab-icon" src="' + esc(siteRoot + 'assets/icons/' + app.icon) + '" alt="">' +
        '<span>' + esc(app.shortName) + '</span>' +
        '<span class="status-dot ' + dotClass + '" title="' + esc(app.overallLabel) + '"></span>' +
        '</button>';
    }
    return html;
  }

  function renderShareBar(label, shareUrl, smartRedirectUrl) {
    var html = '<div class="share-bar">' +
      '<div class="share-url"><strong>' + esc(label) + '</strong><span>' + esc(shareUrl) + '</span></div>' +
      '<div class="share-actions">' +
      '<button type="button" class="btn btn-secondary btn-sm" data-share-url="' + esc(shareUrl) + '" data-share-title="' + esc(label) + '">Paylaş / Link Kopyala</button>';
    if (smartRedirectUrl) {
      html += '<button type="button" class="btn btn-secondary btn-sm" data-copy-url="' + esc(smartRedirectUrl) + '">Akıllı Mağaza Linki</button>';
    }
    html += '</div></div>';
    return html;
  }

  function renderHome(siteRoot, activeFilter) {
    var apps = window.AKARWORKS_APPS || [];
    var liveCount = 0;
    var soonCount = 0;
    for (var i = 0; i < apps.length; i++) {
      if (apps[i].overallStatus === 'live') liveCount++;
      else soonCount++;
    }
    var filtered = apps.filter(function (a) {
      if (activeFilter === 'live') return a.overallStatus === 'live';
      if (activeFilter === 'soon') return a.overallStatus !== 'live';
      return true;
    });

    var hubShareUrl = appShareUrl(siteRoot, 'home');
    var html = '<section class="hero">' +
      '<img class="hero-logo" src="' + esc(siteRoot + 'icon.png') + '" alt="Akarworks">' +
      '<h1>Akar Bilişim Teknolojileri • Tüm Uygulamalarımız</h1>' +
      '<p class="lead">Google Play ve App Store Connect üzerindeki tüm uygulamalarımız tek merkezde. Üstteki sekmelerden veya aşağıdaki kartlardan istediğiniz uygulamanın sekmesine geçip paylaşım ve mağaza yönlendirme linkini kullanabilirsiniz.</p>' +
      '<div class="badges">' +
      '<span class="pill">Toplam ' + apps.length + ' Uygulama</span>' +
      '<span class="pill pill-live">' + liveCount + ' Mağazalarda Yayında</span>' +
      '<span class="pill pill-soon">' + soonCount + ' Test Aşamasında (Yakında)</span>' +
      '</div>' +
      renderShareBar('Ortak Hub Bağlantısı', hubShareUrl, null) +
      '</section>';

    html += '<div class="filter-row" role="group" aria-label="Durum filtresi">' +
      '<button type="button" class="chip' + (activeFilter === 'all' ? ' is-active' : '') + '" data-filter="all">Tümü (' + apps.length + ')</button>' +
      '<button type="button" class="chip' + (activeFilter === 'live' ? ' is-active' : '') + '" data-filter="live">Yayında (' + liveCount + ')</button>' +
      '<button type="button" class="chip' + (activeFilter === 'soon' ? ' is-active' : '') + '" data-filter="soon">Test / Yakında (' + soonCount + ')</button>' +
      '</div>';

    html += '<section class="apps-grid" aria-label="Uygulama Kartları">';
    for (var j = 0; j < filtered.length; j++) {
      var app = filtered[j];
      var isLive = app.overallStatus === 'live';
      var pillClass = isLive ? 'pill-live' : 'pill-soon';
      var andLive = app.stores.android.status === 'live';
      var iosLive = app.stores.ios.status === 'live';
      var tabUrl = appShareUrl(siteRoot, app.slug);

      html += '<article class="app-card" style="--card-accent:' + esc(app.accent) + '">' +
        '<div>' +
        '<div class="app-card-head">' +
        '<img class="app-card-icon" src="' + esc(siteRoot + 'assets/icons/' + app.icon) + '" alt="' + esc(app.name) + '">' +
        '<div class="app-card-meta">' +
        '<div class="app-card-title-row"><h2 class="app-card-title">' + esc(app.name) + '</h2>' +
        '<span class="pill ' + pillClass + '">' + esc(app.overallLabel) + '</span></div>' +
        '<div class="app-card-cat">' + esc(app.category) + '</div>' +
        '</div></div>' +
        '<p class="app-card-desc" style="margin-top:12px;">' + esc(app.shortDesc) + '</p>' +
        '</div>' +
        '<div class="store-strip">' +
        '<div class="store-row"><span class="store-name">Google Play</span><span class="store-badge ' + (andLive ? 'is-live' : 'is-soon') + '">' + esc(app.stores.android.label) + '</span></div>' +
        '<div class="store-row"><span class="store-name">App Store / iOS</span><span class="store-badge ' + (iosLive ? 'is-live' : 'is-soon') + '">' + esc(app.stores.ios.label) + '</span></div>' +
        '</div>' +
        '<div class="card-actions">' +
        '<button type="button" class="btn btn-primary btn-sm" data-nav="' + esc(app.slug) + '">Sekmeyi Aç &amp; Detaylar</button>' +
        '<button type="button" class="btn btn-secondary btn-sm" data-share-url="' + esc(tabUrl) + '" data-share-title="' + esc(app.name) + '">Paylaş</button>' +
        '</div></article>';
    }
    html += '</section>';
    return html;
  }

  function renderAppDetail(app, siteRoot, osInfo) {
    var andStore = app.stores.android;
    var iosStore = app.stores.ios;
    var andLive = andStore.status === 'live';
    var iosLive = iosStore.status === 'live';
    var tabUrl = appShareUrl(siteRoot, app.slug);
    var smartUrl = (andLive || iosLive) ? (tabUrl + '?go=store') : null;
    var isLive = app.overallStatus === 'live';

    var ctaHtml = '';
    if (andLive) {
      var andCls = !osInfo.isIOS ? 'btn btn-primary is-highlighted' : 'btn btn-secondary';
      ctaHtml += '<a class="' + andCls + '" href="' + esc(andStore.url) + '" target="_blank" rel="noopener">Google Play\'den İndir (Android)</a>';
    } else {
      ctaHtml += '<span class="btn btn-soon">Google Play: ' + esc(andStore.label) + '</span>';
    }
    if (iosLive) {
      var iosCls = osInfo.isIOS ? 'btn btn-primary is-highlighted' : 'btn btn-secondary';
      ctaHtml += '<a class="' + iosCls + '" href="' + esc(iosStore.url) + '" target="_blank" rel="noopener">App Store\'dan İndir (iOS)</a>';
    } else {
      ctaHtml += '<span class="btn btn-soon">App Store: ' + esc(iosStore.label) + '</span>';
    }
    if (!andLive || !iosLive) {
      var subject = encodeURIComponent(app.name + ' Test Katılım Talebi');
      ctaHtml += '<a class="btn btn-secondary" href="mailto:' + esc(window.AKARWORKS_SITE.email) + '?subject=' + subject + '">Test Kullanıcısı Başvurusu</a>';
    }

    var badgesHtml = '<span class="pill ' + (isLive ? 'pill-live' : 'pill-soon') + '">' + esc(app.overallLabel) + '</span>';
    for (var b = 0; b < app.badges.length; b++) {
      badgesHtml += '<span class="pill">' + esc(app.badges[b]) + '</span>';
    }

    var html = '<section class="hero">' +
      '<img class="hero-logo" src="' + esc(siteRoot + 'assets/icons/' + app.icon) + '" alt="' + esc(app.name) + '">' +
      '<h1>' + esc(app.name) + '</h1>' +
      '<p class="lead">' + esc(app.subtitle) + '</p>' +
      '<div class="badges">' + badgesHtml + '</div>' +
      '<div class="cta-row">' + ctaHtml + '</div>' +
      renderShareBar(app.shortName + ' Paylaşım & Yönlendirme Linki', tabUrl, smartUrl) +
      '</section>';

    html += '<section class="section"><h2>Uygulama Hakkında</h2>' +
      '<div class="summary-box"><p>' + esc(app.about) + '</p></div></section>';

    html += '<section class="section"><h2>Öne Çıkan Özellikler</h2><div class="grid">';
    for (var f = 0; f < app.features.length; f++) {
      var feat = app.features[f];
      html += '<article class="card"><h3>' + esc(feat.title) + '</h3><p>' + esc(feat.desc) + '</p></article>';
    }
    html += '</div></section>';

    html += '<section class="section"><h2>Platform &amp; Mağaza Durumu</h2><div class="table-wrap"><table>' +
      '<thead><tr><th>Platform</th><th>Durum</th><th>Paket / Bundle ID</th><th>Son Güncelleme / Not</th></tr></thead><tbody>' +
      '<tr><td>Google Play (Android)</td><td><span class="store-badge ' + (andLive ? 'is-live' : 'is-soon') + '">' + esc(andStore.label) + '</span></td><td><code>' + esc(andStore.packageId) + '</code></td><td>' + esc(andStore.updatedAt) + '</td></tr>' +
      '<tr><td>App Store Connect (iOS)</td><td><span class="store-badge ' + (iosLive ? 'is-live' : 'is-soon') + '">' + esc(iosStore.label) + '</span></td><td><code>' + esc(iosStore.packageId) + '</code>' + (iosStore.appleId ? ' (ID: <code>' + esc(iosStore.appleId) + '</code>)' : '') + '</td><td>' + esc(iosStore.updatedAt) + '</td></tr>' +
      '</tbody></table></div></section>';

    if (app.calendar && app.calendar.length) {
      html += '<section class="section"><h2>2026–2027 Üç Aylar ve Kandil Takvimi (Diyanet Uyumlu)</h2><div class="table-wrap"><table>' +
        '<thead><tr><th>Mübarek Gün / Dönem</th><th>Hicri Tarih</th><th>Miladi Tarih</th></tr></thead><tbody>';
      for (var c = 0; c < app.calendar.length; c++) {
        var row = app.calendar[c];
        html += '<tr><td>' + esc(row.event) + '</td><td>' + esc(row.hijri) + '</td><td>' + esc(row.gregorian) + '</td></tr>';
      }
      html += '</tbody></table></div></section>';
    }

    if (app.faq && app.faq.length) {
      html += '<section class="section"><h2>Sık Sorulan Sorular</h2>';
      for (var q = 0; q < app.faq.length; q++) {
        html += '<details' + (q === 0 ? ' open' : '') + '><summary>' + esc(app.faq[q].q) + '</summary><p>' + esc(app.faq[q].a) + '</p></details>';
      }
      html += '</section>';
    }
    return html;
  }

  return {
    renderTabs: renderTabs,
    renderHome: renderHome,
    renderAppDetail: renderAppDetail
  };
})();
