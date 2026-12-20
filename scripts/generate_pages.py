"""Generate static HTML entry pages, 404.html, sitemap.xml, llms.txt, and llms-full.txt."""

import hashlib
import html
import json
import os

from apps_catalog import APPS, EMAIL, SITE_URL, TODAY
from legal_pages import write_sendio_legal_pages

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VERSIONED_ASSETS = (
    "assets/css/styles.css",
    "assets/js/apps-data.js",
    "assets/js/apps-data-hakim.js",
    "assets/js/hub-renderer.js",
    "assets/js/hub-router.js",
)


def compute_asset_version() -> str:
    h = hashlib.sha256()
    for rel in VERSIONED_ASSETS:
        with open(os.path.join(ROOT_DIR, rel), "rb") as f:
            h.update(f.read())
    return h.hexdigest()[:8]


ASSET_VERSION = compute_asset_version()


def is_store_live(app: dict) -> bool:
    return bool(app.get("android_live") or app.get("ios_live"))


def header_summary_text() -> str:
    live_count = sum(1 for a in APPS if is_store_live(a))
    desktop_count = sum(1 for a in APPS if a.get("is_desktop"))
    soon_count = len(APPS) - live_count - desktop_count
    return f"{len(APPS)} Uygulama • {live_count} Yayında • {desktop_count} Masaüstü • {soon_count} Test"


def build_shell_html(*, initial_slug, title, desc, canonical, og_image, json_ld_obj, prefix, early_redirect_js, noscript_html):
    e = html.escape
    json_ld_str = json.dumps(json_ld_obj, ensure_ascii=False, indent=2)
    pill_text = header_summary_text()
    return f"""<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{e(title)}</title>
  <meta name="description" content="{e(desc)}">
  <link rel="canonical" href="{e(canonical)}">
  <link rel="alternate" hreflang="tr" href="{e(canonical)}">

  <meta property="og:title" content="{e(title)}">
  <meta property="og:description" content="{e(desc)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="{e(canonical)}">
  <meta property="og:image" content="{e(og_image)}">
  <meta property="og:locale" content="tr_TR">

  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="{e(title)}">
  <meta name="twitter:description" content="{e(desc)}">
  <meta name="twitter:image" content="{e(og_image)}">

  <link rel="icon" type="image/png" href="{e(prefix)}icon.png">
  <link rel="apple-touch-icon" href="{e(prefix)}icon.png">
  <link rel="stylesheet" href="{e(prefix)}assets/css/styles.css?v={ASSET_VERSION}">

  <script>
    window.__INITIAL_APP__ = {json.dumps(initial_slug)};
{early_redirect_js}
  </script>

  <script type="application/ld+json">
{json_ld_str}
  </script>
</head>
<body>
  <div class="wrap">
    <header class="topbar">
      <a class="brand" href="{e(prefix)}" data-nav="home">
        <img src="{e(prefix)}assets/icons/akarworks-mark.png" alt="Akarworks Logo">
        <span>Akarworks<span class="brand-sub">Akar Bilişim Teknolojileri</span></span>
      </a>
      <span class="pill">{e(pill_text)}</span>
    </header>

    <nav class="tabbar-wrap" aria-label="Uygulama Sekmeleri">
      <div id="hub-tabs" class="tabbar" role="tablist"></div>
    </nav>

    <main id="hub-content" aria-live="polite">
      <noscript>{noscript_html}</noscript>
    </main>

    <footer>
      <p>Akar Bilişim Teknolojileri (Akarworks) • <a href="mailto:{EMAIL}">{EMAIL}</a> | <a href="{e(prefix)}llms.txt">llms.txt</a> • <a href="{e(prefix)}robots.txt">robots.txt</a> • <a href="{e(prefix)}sitemap.xml">sitemap.xml</a></p>
    </footer>
  </div>

  <div id="hub-toast" class="toast" role="status" aria-live="polite"></div>
  <div id="hub-lightbox" class="lightbox" hidden role="dialog" aria-modal="true" aria-label="Ekran görüntüsü önizleme"></div>
  <script src="{e(prefix)}assets/js/apps-data.js?v={ASSET_VERSION}"></script>
  <script src="{e(prefix)}assets/js/apps-data-hakim.js?v={ASSET_VERSION}"></script>
  <script src="{e(prefix)}assets/js/hub-renderer.js?v={ASSET_VERSION}"></script>
  <script src="{e(prefix)}assets/js/hub-router.js?v={ASSET_VERSION}"></script>
</body>
</html>
"""


def write_root_index():
    live_stores = {}
    for app in APPS:
        if is_store_live(app):
            entry = {}
            if app.get("ios_live") and app.get("ios_url"):
                entry["ios"] = app["ios_url"]
            if app.get("android_live") and app.get("android_url"):
                entry["android"] = app["android_url"]
            if entry:
                live_stores[app["slug"]] = entry

    live_stores_js = json.dumps(live_stores, ensure_ascii=False)
    early_js = f"""    (function () {{
      var params = new URLSearchParams(window.location.search);
      if (params.get('go') === 'store' || params.get('redirect') === '1') {{
        var target = (params.get('app') || 'zikirce').toLowerCase();
        var liveStores = {live_stores_js};
        var entry = liveStores[target];
        if (entry) {{
          var ua = navigator.userAgent || navigator.vendor || window.opera || '';
          var isIOS = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
          var dest = isIOS ? (entry.ios || entry.android) : (entry.android || entry.ios);
          if (dest) window.location.replace(dest);
        }}
      }}
    }})();"""

    items = []
    noscript_links = []
    for idx, app in enumerate(APPS, start=1):
        items.append({
            "@type": "ListItem",
            "position": idx,
            "name": app["name"],
            "url": f"{SITE_URL}{app['slug']}/",
        })
        noscript_links.append(
            f'<li><a href="{app["slug"]}/">{html.escape(app["name"])}</a> — {html.escape(app["status_summary"])}</li>'
        )

    json_ld = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Organization",
                "name": "Akarworks (Akar Bilişim Teknolojileri)",
                "url": SITE_URL,
                "email": EMAIL,
            },
            {
                "@type": "ItemList",
                "name": "Akarworks Uygulamaları",
                "itemListElement": items,
            },
        ],
    }

    content = build_shell_html(
        initial_slug="home",
        title="Akarworks Uygulamaları — Akar Bilişim Teknolojileri",
        desc="Akar Bilişim Teknolojileri (Akarworks) uygulamaları: Zikirce, Kaşif, Kilerce, HÂKİM, Hasibu, Cühela, Tahrir, CueDeck, Zamera ve Sendio.",
        canonical=SITE_URL,
        og_image=f"{SITE_URL}icon.png",
        json_ld_obj=json_ld,
        prefix="",
        early_redirect_js=early_js,
        noscript_html="<h1>Akarworks Uygulamaları</h1><ul>" + "".join(noscript_links) + "</ul>",
    )
    with open(os.path.join(ROOT_DIR, "index.html"), "w", encoding="utf-8") as f:
        f.write(content)


def write_app_pages():
    for app in APPS:
        slug = app["slug"]
        canonical = f"{SITE_URL}{slug}/"
        and_url = app.get("android_url") if app.get("android_live") else None
        ios_url = app.get("ios_url") if app.get("ios_live") else None
        if and_url or ios_url:
            ios_dest = ios_url or and_url
            and_dest = and_url or ios_url
            early_js = f"""    (function () {{
      var params = new URLSearchParams(window.location.search);
      if (params.get('go') === 'store' || params.get('redirect') === '1') {{
        var ua = navigator.userAgent || navigator.vendor || window.opera || '';
        var isIOS = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
        window.location.replace(isIOS ? {json.dumps(ios_dest)} : {json.dumps(and_dest)});
      }}
    }})();"""
        else:
            early_js = ""

        json_ld = {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": app["name"],
            "applicationCategory": app["category"],
            "operatingSystem": app["os"],
            "softwareVersion": app["version"],
            "url": canonical,
            "description": app["desc"],
            "publisher": {"@type": "Organization", "name": "Akarworks"},
        }
        download_urls = [u for u in (and_url, ios_url) if u]
        if download_urls:
            json_ld["downloadUrl"] = download_urls

        og_rel = app.get("og_image", app["icon"])
        noscript = f'<h1>{html.escape(app["name"])}</h1><p>{html.escape(app["desc"])}</p><p>{html.escape(app["status_summary"])}</p>'
        content = build_shell_html(
            initial_slug=slug,
            title=app["title"],
            desc=app["desc"],
            canonical=canonical,
            og_image=f"{SITE_URL}{og_rel}",
            json_ld_obj=json_ld,
            prefix="../",
            early_redirect_js=early_js,
            noscript_html=noscript,
        )
        out_dir = os.path.join(ROOT_DIR, slug)
        os.makedirs(out_dir, exist_ok=True)
        with open(os.path.join(out_dir, "index.html"), "w", encoding="utf-8") as f:
            f.write(content)


def write_404():
    slugs_js = json.dumps([a["slug"] for a in APPS])
    content = f"""<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Akarworks Uygulama Merkezi — Yönlendiriliyor</title>
  <script>
    (function () {{
      var slugs = {slugs_js};
      var path = (window.location.pathname || '').toLowerCase();
      var base = '/akarworks/';
      for (var i = 0; i < slugs.length; i++) {{
        if (path.indexOf('/' + slugs[i]) !== -1) {{
          window.location.replace(base + slugs[i] + '/' + window.location.search);
          return;
        }}
      }}
      window.location.replace(base + window.location.search);
    }})();
  </script>
</head>
<body style="background:#ecf3f0;color:#1e2b27;font-family:sans-serif;text-align:center;padding-top:15%;margin:0;">
  <p>Akarworks Uygulama Merkezi'ne yönlendiriliyorsunuz... <a href="{SITE_URL}" style="color:#236b56;font-weight:700;">Ana Sayfaya Git</a></p>
</body>
</html>
"""
    with open(os.path.join(ROOT_DIR, "404.html"), "w", encoding="utf-8") as f:
        f.write(content)


def write_sitemap():
    urls = [f"  <url>\n    <loc>{SITE_URL}</loc>\n    <lastmod>{TODAY}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>"]
    for app in APPS:
        if is_store_live(app):
            prio = "0.95"
        elif app.get("is_desktop"):
            prio = "0.9"
        else:
            prio = "0.8"
        urls.append(f"  <url>\n    <loc>{SITE_URL}{app['slug']}/</loc>\n    <lastmod>{TODAY}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>{prio}</priority>\n  </url>")
    for legal_path in ("sendio/privacy.html", "sendio/terms.html"):
        urls.append(f"  <url>\n    <loc>{SITE_URL}{legal_path}</loc>\n    <lastmod>{TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>")
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "\n".join(urls) + "\n</urlset>\n"
    with open(os.path.join(ROOT_DIR, "sitemap.xml"), "w", encoding="utf-8") as f:
        f.write(xml)


def write_llms():
    lines = [
        "# Akarworks (Akar Bilişim Teknolojileri) — App Hub",
        "",
        f"> Official landing hub for mobile and desktop applications by Akarworks / Akar Bilişim Teknolojileri ({EMAIL}).",
        "",
        "## Live on Stores (Google Play / Apple App Store)",
    ]
    for app in APPS:
        if is_store_live(app):
            store_parts = []
            if app.get("android_live") and app.get("android_url"):
                store_parts.append(f"Google Play: {app['android_url']}")
            if app.get("ios_live") and app.get("ios_url"):
                store_parts.append(f"App Store: {app['ios_url']}")
            lines.append(f"- [{app['name']}]({SITE_URL}{app['slug']}/): {app['desc']} ({'; '.join(store_parts)} | {app['status_summary']})")

    lines.extend(["", "## Desktop / Institutional (macOS & Windows)"])
    for app in APPS:
        if app.get("is_desktop"):
            lines.append(f"- [{app['name']}]({SITE_URL}{app['slug']}/): {app['desc']} ({app['status_summary']})")

    lines.extend(["", "## In Testing / Coming Soon (Yakında)"])
    for app in APPS:
        if not is_store_live(app) and not app.get("is_desktop"):
            lines.append(f"- [{app['name']}]({SITE_URL}{app['slug']}/): {app['desc']} ({app['status_summary']})")

    lines.extend([
        "",
        "## Full Documentation",
        f"- [Hub Root]({SITE_URL})",
        f"- [Full AI Context]({SITE_URL}llms-full.txt)",
    ])
    with open(os.path.join(ROOT_DIR, "llms.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")

    full_lines = [
        "# Akarworks (Akar Bilişim Teknolojileri) — Complete App Directory",
        "",
        f"Developer Account: AkarWorks / Akar Bilişim Teknolojileri ({EMAIL})",
        f"Hub URL: {SITE_URL}",
        "",
    ]
    for app in APPS:
        full_lines.extend([
            f"## {app['name']} ({SITE_URL}{app['slug']}/)",
            f"- Status: {app['status_summary']}",
        ])
        if app.get("is_desktop"):
            full_lines.append(f"- Platform: {app['os']} (v{app['version']})")
        else:
            full_lines.append(f"- Android Package: `{app['android_pkg']}`" + (f" — {app['android_url']}" if app.get("android_live") else ""))
            full_lines.append(f"- Apple App ID: `{app['ios_id']}`" + (f" — {app['ios_url']}" if app.get("ios_live") else ""))
        full_lines.extend([f"- Summary: {app['desc']}", ""])
    with open(os.path.join(ROOT_DIR, "llms-full.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(full_lines))


if __name__ == "__main__":
    write_root_index()
    write_app_pages()
    write_sendio_legal_pages(ROOT_DIR, SITE_URL, EMAIL)
    write_404()
    write_sitemap()
    write_llms()
    print("Generated hub pages for", len(APPS), "apps.")
