/* =========================================================
   BizCraft — GA4 conversion events & UTM attribution
   - 유입 UTM 값을 sessionStorage에 보관해 문의 폼 전송과 내부 이동에 연결
   - 연하장 샘플 클릭, BGM 재생, 문의 CTA 클릭 이벤트 발화
   ========================================================= */
(function () {
  'use strict';

  var STORAGE_KEY = 'bz_utm_v1';
  var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

  function fire(name, params) {
    try {
      if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
    } catch (e) { /* noop */ }
  }

  function readStored() {
    try {
      var raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var obj = JSON.parse(raw);
      return (obj && typeof obj === 'object') ? obj : null;
    } catch (e) { return null; }
  }

  function writeStored(obj) {
    try { window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(obj)); } catch (e) { /* noop */ }
  }

  function parseUtm(search) {
    var out = {};
    try {
      var params = new URLSearchParams(search || '');
      for (var i = 0; i < UTM_KEYS.length; i++) {
        var key = UTM_KEYS[i];
        var val = params.get(key);
        if (val) out[key] = String(val).slice(0, 200);
      }
    } catch (e) { /* noop */ }
    return out;
  }

  function hasAny(obj) {
    if (!obj) return false;
    for (var i = 0; i < UTM_KEYS.length; i++) {
      if (obj[UTM_KEYS[i]]) return true;
    }
    return false;
  }

  /* 1) 이번 방문 주소에 utm_* 값이 있으면 sessionStorage에 보관 (새 캠페인 유입이 오면 교체) */
  function captureUtm() {
    var fromUrl = parseUtm(window.location.search);
    if (hasAny(fromUrl)) {
      var fresh = {};
      for (var i = 0; i < UTM_KEYS.length; i++) {
        var key = UTM_KEYS[i];
        if (fromUrl[key]) fresh[key] = fromUrl[key];
      }
      fresh.landing_page = window.location.pathname + window.location.search;
      fresh.captured_at = new Date().toISOString();
      writeStored(fresh);
      return fresh;
    }
    return readStored() || {};
  }

  var currentUtm = captureUtm();

  function getUtm() {
    var stored = readStored();
    if (hasAny(stored)) return stored;
    return currentUtm;
  }

  /* 2) 문의 폼 숨은 필드로 보낼 값 (유입 정보가 없으면 direct / none) */
  function getUtmForForm() {
    var u = getUtm() || {};
    return {
      utm_source: u.utm_source || 'direct',
      utm_medium: u.utm_medium || 'none',
      utm_campaign: u.utm_campaign || '(not set)',
      utm_content: u.utm_content || '',
      utm_term: u.utm_term || ''
    };
  }

  /* 3) 사이트 내부 페이지로 이동할 때 보관된 UTM을 주소에 이어 붙여
        새 탭(target="_blank")으로 열어도 유입 정보가 유지되게 한다 */
  function siteBase() {
    var scripts = document.getElementsByTagName('script');
    for (var i = scripts.length - 1; i >= 0; i--) {
      var src = scripts[i].getAttribute('src') || '';
      if (src.indexOf('assets/js/tracker.js') !== -1) {
        try {
          return new URL(src, window.location.href).pathname.replace(/assets\/js\/tracker\.js.*$/, '');
        } catch (e) { /* noop */ }
      }
    }
    return '/';
  }

  function isInternalPath(pathname) {
    return pathname.indexOf(siteBase()) === 0;
  }

  function decorateUrl(url) {
    var u = getUtm() || {};
    var changed = false;
    for (var i = 0; i < UTM_KEYS.length; i++) {
      var key = UTM_KEYS[i];
      if (u[key] && !url.searchParams.get(key)) {
        url.searchParams.set(key, u[key]);
        changed = true;
      }
    }
    return changed;
  }

  /* 4) 페이지 유형 구분 */
  function pageKind() {
    var path = window.location.pathname;
    if (path.indexOf('newyear-2027-sample') !== -1) return 'classic';
    if (path.indexOf('newyear-2027-trendy') !== -1) return 'trendy';
    return 'main';
  }

  function currentSampleId() {
    var b = document.body;
    if (!b) return '';
    var kind = pageKind();
    if (kind === 'trendy') return b.getAttribute('data-v') || '';
    if (kind === 'classic') {
      var m = /(?:^|\s)cover-(\d{2})(?:\s|$)/.exec(b.className || '');
      return m ? m[1] : '';
    }
    return '';
  }

  function cleanText(el) {
    return (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 100);
  }

  /* 5) 클릭 위임: 샘플 열기·표지 선택, 문의 CTA, 내부 링크 UTM 유지 */
  function onClick(e) {
    var el = e.target;
    while (el && el.nodeType === 1 && el !== document.documentElement) {
      if (el.tagName === 'A' || el.tagName === 'BUTTON') break;
      el = el.parentNode;
    }
    if (!el || el.nodeType !== 1) return;

    if (el.tagName === 'BUTTON') {
      var cls = el.className || '';
      if (cls.indexOf('cover-pick') !== -1) {
        fire('newyear_sample_view', {
          sample_type: 'classic',
          cover: el.getAttribute('data-cover') || '',
          placement: 'cover_pick'
        });
      } else if (el.hasAttribute('data-v') && (cls.indexOf('sw') !== -1 || cls.indexOf('card') !== -1)) {
        fire('newyear_sample_view', {
          sample_type: 'trendy',
          scheme: el.getAttribute('data-v') || '',
          placement: cls.indexOf('sw') !== -1 ? 'scheme_swatch' : 'scheme_card'
        });
      }
      return;
    }

    var rawHref = el.getAttribute('href') || '';
    if (!rawHref || /^(mailto:|tel:|javascript:)/i.test(rawHref)) return;

    if (rawHref.charAt(0) === '#') {
      if (rawHref === '#contact') {
        fire('contact_cta_click', {
          link_text: cleanText(el),
          link_url: window.location.pathname + '#contact',
          page_kind: pageKind()
        });
      }
      return;
    }

    var url;
    try { url = new URL(el.href, window.location.href); } catch (err) { return; }
    if (url.origin !== window.location.origin) return;

    var samePage = (url.pathname === window.location.pathname && url.search === window.location.search);
    var path = url.pathname;

    if (!samePage && path.indexOf('newyear-2027-') !== -1) {
      fire('newyear_sample_view', {
        sample_type: path.indexOf('newyear-2027-trendy') !== -1 ? 'trendy' : 'classic',
        link_text: cleanText(el),
        link_url: path + url.search,
        placement: 'sample_link'
      });
    }

    if (url.hash === '#contact') {
      fire('contact_cta_click', {
        link_text: cleanText(el),
        link_url: path + url.search + url.hash,
        page_kind: pageKind()
      });
    }

    if (!samePage && isInternalPath(path)) {
      if (decorateUrl(url)) el.setAttribute('href', url.href);
    }
  }

  /* 6) 배경음악 재생 이벤트 */
  function bindBgm() {
    var audios = document.querySelectorAll('audio');
    for (var i = 0; i < audios.length; i++) {
      (function (audio) {
        audio.addEventListener('play', function () {
          fire('newyear_bgm_play', {
            sample_type: pageKind(),
            sample_id: currentSampleId()
          });
        });
      })(audios[i]);
    }
  }

  function init() {
    document.addEventListener('click', onClick, false);
    bindBgm();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.bzTrack = fire;
  window.bzGetUtm = getUtmForForm;
})();
