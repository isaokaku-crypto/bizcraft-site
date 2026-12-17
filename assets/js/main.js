/* =========================================================
   BizCraft — interactions
   ========================================================= */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     설정: 문의 폼은 Google Forms 공개 응답 URL로 전송합니다.
     - formEndpoint : Google Forms formResponse URL
     - formEntries  : 질문별 entry.<id> (구글 폼 공개 HTML의 FB_PUBLIC_LOAD_DATA_와 동일)
     - kakaoOpenChatUrl : 카카오톡 오픈채팅 링크
     - contactEmail : 대표 이메일(푸터·mailto 폴백 공통)
     --------------------------------------------------------- */
  var CONFIG = {
    formEndpoint: 'https://docs.google.com/forms/d/e/1FAIpQLSfX-U4lVvw0Cuy8madol-9ueGDacX1cuMBxDNQjeg-Sut9IgQ/formResponse',
    formEntries: {
      name: 'entry.581362793',
      org: 'entry.1057713463',
      contact: 'entry.371438799',
      service: 'entry.1712058881',
      budget: 'entry.1499177779',
      memo: 'entry.607620345',
      page: 'entry.1410457319',
      utm: 'entry.2064738080'
    },
    kakaoOpenChatUrl: '',
    contactEmail: 'bizcraft.studio.kr@gmail.com'
  };

  var d = document;
  var $ = function (sel, root) { return (root || d).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || d).querySelectorAll(sel)); };

  /* ---------------------------------------------------------
     언어: html[lang] 으로 문구를 고릅니다 (ko / ja).
     --------------------------------------------------------- */
  var LANG = (d.documentElement.getAttribute('lang') || 'ko').toLowerCase().indexOf('ja') === 0 ? 'ja' : 'ko';

  var I18N = {
    ko: {
      navOpen: '메뉴 열기',
      navClose: '메뉴 닫기',
      tabLabels: { all: '전체', b2b: 'B2B·제안', global: '글로벌·번역·커리어', web: '웹·마케팅·자동화', data: '데이터·리서치', writing: '문서·글쓰기' },
      tabNote: function (label, n) { return label + ' ' + n + '개 항목'; },
      errName: '이름을 입력해 주세요.',
      errContactEmpty: '연락받으실 이메일 또는 전화번호를 입력해 주세요.',
      errContactForm: '이메일 또는 전화번호 형식을 확인해 주세요.',
      errService: '희망 서비스를 선택해 주세요.',
      errAgree: '동의가 필요합니다.',
      summaryTitle: '[비즈크래프트 무료 1차 진단 문의]',
      fName: '이름', fOrg: '회사·소속', fContact: '연락처', fService: '희망 서비스', fBudget: '예산대', fMemo: '요청사항', fDate: '접수일',
      unset: '미정', dash: '—',
      copy: '요약 복사', copied: '복사되었습니다',
      sending: '보내는 중…',
      mailSubject: '[비즈크래프트] 무료 1차 진단 문의 — ',
      submitLabel: '진단 문의 보내기',
      modalNoEndpointTitle: '문의 내용이 정리되었습니다',
      modalNoEndpointDesc: '아래 요약을 복사해 전달해 주시면 접수됩니다. 전송 채널이 연결되면 이 화면에서 바로 발송됩니다.',
      modalNoEndpointNote: '복사한 내용을 문자·카카오톡으로 보내주셔도 접수됩니다.',
      modalOkTitle: '문의가 접수되었습니다',
      modalOkDesc: '확인하는 대로 답변드리겠습니다. 보낸 내용을 아래에 다시 정리해 두었습니다.',
      modalOkNote: '영업일 기준으로 순차 회신드립니다.',
      modalFailTitle: '전송이 완료되지 않았습니다',
      modalFailDesc: '아래 버튼으로 메일 앱에서 바로 보내주시면 접수됩니다.',
      modalFailNote: function (email) { return '메일 앱이 열리지 않으면 요약을 복사해 ' + email + ' 으로 보내주세요.'; },
      locale: 'ko-KR',
      payloadKeys: { name: '이름', org: '회사·소속', contact: '연락처', service: '희망 서비스', budget: '예산대', memo: '요청사항', page: '접수 페이지' }
    },
    ja: {
      navOpen: 'メニューを開く',
      navClose: 'メニューを閉じる',
      tabLabels: { all: 'すべて', b2b: 'B2B・提案', global: 'グローバル・翻訳・キャリア', web: 'Web・マーケティング・自動化', data: 'データ・リサーチ', writing: '文書・ライティング' },
      tabNote: function (label, n) { return label + ' ' + n + '件'; },
      errName: 'お名前をご入力ください。',
      errContactEmpty: 'ご連絡先（メールアドレスまたは電話番号）をご入力ください。',
      errContactForm: 'メールアドレスまたは電話番号の形式をご確認ください。',
      errService: 'ご希望のサービスを選択してください。',
      errAgree: '同意が必要です。',
      summaryTitle: '【ビズクラフト 無料初回診断のお問い合わせ】',
      fName: 'お名前', fOrg: '会社・所属', fContact: 'ご連絡先', fService: 'ご希望のサービス', fBudget: 'ご予算', fMemo: 'ご要望', fDate: '受付日',
      unset: '未定', dash: '—',
      copy: '内容をコピー', copied: 'コピーしました',
      sending: '送信中…',
      mailSubject: '[ビズクラフト] 無料初回診断のお問い合わせ — ',
      submitLabel: '診断を申し込む',
      modalNoEndpointTitle: 'お問い合わせ内容を整理しました',
      modalNoEndpointDesc: '下の内容をコピーしてお送りいただければ受け付けます。送信経路がつながるとこの画面からそのまま送信されます。',
      modalNoEndpointNote: 'コピーした内容をメッセージアプリでお送りいただいても受け付けます。',
      modalOkTitle: 'お問い合わせを受け付けました',
      modalOkDesc: '確認のうえ、順次ご返信いたします。送信内容を以下に整理しました。',
      modalOkNote: '営業日を目安に順次ご返信いたします。',
      modalFailTitle: '送信が完了しませんでした',
      modalFailDesc: '下のボタンからメールアプリでそのまま送信いただければ受け付けます。',
      modalFailNote: function (email) { return 'メールアプリが開かない場合は、内容をコピーして ' + email + ' までお送りください。'; },
      locale: 'ja-JP',
      payloadKeys: { name: 'お名前', org: '会社・所属', contact: 'ご連絡先', service: 'ご希望のサービス', budget: 'ご予算', memo: 'ご要望', page: '送信ページ' }
    }
  };
  var T = I18N[LANG];

  /* ---------------------------------------------------------
     헤더 스크롤 상태
     --------------------------------------------------------- */
  var header = $('#siteHeader');
  var onScroll = function () {
    if (window.scrollY > 12) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------------------------------------------------------
     모바일 메뉴
     --------------------------------------------------------- */
  var navToggle = $('#navToggle');
  var nav = $('#primaryNav');
  var closeNav = function () {
    header.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', T.navOpen);
  };
  navToggle.addEventListener('click', function () {
    var open = header.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? T.navClose : T.navOpen);
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', closeNav); });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) closeNav();
  });
  d.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });

  /* ---------------------------------------------------------
     서비스 카테고리 필터
     --------------------------------------------------------- */
  var tabs = $$('.tab');
  var allCards = $$('.svc');
  var countCards = allCards.filter(function (c) { return !c.classList.contains('svc-cta'); });
  // 시즌 한정 카드는 버튼을 직접 누르게 해 두어 카드 전체 클릭(폼 자동 선택)에서 제외합니다.
  var cards = countCards.filter(function (c) { return !c.classList.contains('svc-season'); });
  var note = $('#tabsNote');
  var LABEL = T.tabLabels;

  // 탭별 개수는 마크업에서 계산해 항상 실제와 맞춥니다.
  $$('[data-count]').forEach(function (el) {
    var key = el.getAttribute('data-count');
    var n = key === 'all' ? countCards.length : countCards.filter(function (c) { return c.getAttribute('data-cat') === key; }).length;
    el.textContent = n;
  });

  function filter(key) {
    var shown = 0;
    allCards.forEach(function (card) {
      var match = key === 'all' || card.getAttribute('data-cat') === key;
      card.classList.toggle('is-hidden', !match);
      if (match) {
        if (!card.classList.contains('svc-cta')) shown++;
        card.classList.add('is-in');
      }
    });
    tabs.forEach(function (t) {
      var active = t.getAttribute('data-filter') === key;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (note) note.textContent = T.tabNote(LABEL[key], shown);
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { filter(tab.getAttribute('data-filter')); });
    tab.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      next.click();
    });
  });

  /* ---------------------------------------------------------
     서비스 카드 → 문의 폼 연결
     --------------------------------------------------------- */
  var serviceSelect = $('#fService');
  function matchOption(name) {
    var opts = Array.prototype.slice.call(serviceSelect.options);
    var exact = opts.filter(function (o) { return o.text.trim() === name; })[0];
    if (exact) return exact;
    return opts.filter(function (o) {
      var t = o.text.trim();
      return t && (name.indexOf(t) === 0 || t.indexOf(name) === 0 || name.indexOf(t) > -1);
    })[0] || null;
  }

  cards.forEach(function (card) {
    var go = function () {
      var name = card.getAttribute('data-service') || '';
      var opt = matchOption(name);
      if (opt) {
        serviceSelect.value = opt.value || opt.text;
        serviceSelect.classList.remove('is-placeholder');
        serviceSelect.closest('.field').classList.remove('invalid');
      }
      var target = $('#contact');
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(function () {
        $('#fName').focus({ preventScroll: true });
      }, 420);
    };
    card.addEventListener('click', go);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
    });
  });

  // 시즌 카드의 "견적 문의" 링크: 폼에서 해당 구성을 미리 골라 둡니다.
  $$('[data-service-select]').forEach(function (link) {
    link.addEventListener('click', function () {
      var opt = matchOption(link.getAttribute('data-service-select') || '');
      if (!opt) return;
      serviceSelect.value = opt.value || opt.text;
      serviceSelect.classList.remove('is-placeholder');
      var field = serviceSelect.closest('.field');
      if (field) field.classList.remove('invalid');
    });
  });

  /* ---------------------------------------------------------
     FAQ 아코디언
     --------------------------------------------------------- */
  $$('.qa').forEach(function (qa) {
    var btn = $('.qa-btn', qa);
    var open = btn.getAttribute('aria-expanded') === 'true';
    qa.classList.toggle('is-open', open);
    btn.addEventListener('click', function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      qa.classList.toggle('is-open', !isOpen);
    });
  });

  /* ---------------------------------------------------------
     스크롤 등장
     --------------------------------------------------------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('.reveal').forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i, 6) * 40) + 'ms';
      io.observe(el);
    });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------------------------------------------------------
     문의 폼
     --------------------------------------------------------- */
  var form = $('#quoteForm');
  var modal = $('#modal');
  var modalTitle = $('#modalTitle');
  var modalDesc = $('#modalDesc');
  var modalNote = $('#modalNote');
  var summaryBox = $('#summaryBox');
  var copyBtn = $('#copyBtn');
  var mailtoFallback = $('#mailtoFallback');
  var lastFocus = null;
  var lastSummary = '';

  function setError(field, msg) {
    var wrap = field.closest('.field');
    var box = $('.err', wrap);
    if (msg) {
      wrap.classList.add('invalid');
      field.setAttribute('aria-invalid', 'true');
      if (box) box.textContent = msg;
    } else {
      wrap.classList.remove('invalid');
      field.removeAttribute('aria-invalid');
      if (box) box.textContent = '';
    }
  }

  var EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
  var PHONE = /^(\+?\d{1,3}[\s-]?)?0?\d{1,2}[-\s]?\d{3,4}[-\s]?\d{4}$/;

  function validate() {
    var ok = true;
    var name = $('#fName');
    var contact = $('#fContact');
    var agree = $('#fAgree');

    if (!name.value.trim()) { setError(name, T.errName); ok = false; }
    else setError(name, '');

    var c = contact.value.trim();
    if (!c) { setError(contact, T.errContactEmpty); ok = false; }
    else if (!EMAIL.test(c) && !PHONE.test(c.replace(/[()]/g, ''))) {
      setError(contact, T.errContactForm); ok = false;
    } else setError(contact, '');

    if (!serviceSelect.value) { setError(serviceSelect, T.errService); ok = false; }
    else setError(serviceSelect, '');

    if (!agree.checked) {
      $('#eAgree').textContent = T.errAgree;
      agree.closest('.field').classList.add('invalid');
      ok = false;
    } else {
      $('#eAgree').textContent = '';
      agree.closest('.field').classList.remove('invalid');
    }
    return ok;
  }

  function buildSummary() {
    var val = function (id) { return ($(id).value || '').trim() || T.dash; };
    var lines = [
      T.summaryTitle,
      T.fName + ': ' + val('#fName'),
      T.fOrg + ': ' + val('#fOrg'),
      T.fContact + ': ' + val('#fContact'),
      T.fService + ': ' + (serviceSelect.value || T.dash),
      T.fBudget + ': ' + (($('#fBudget').value || '').trim() || T.unset),
      T.fMemo + ': ' + val('#fMemo'),
      T.fDate + ': ' + new Date().toLocaleDateString(T.locale, { year: 'numeric', month: 'long', day: 'numeric' })
    ];
    return lines.join('\n');
  }

  function openModal() {
    lastFocus = d.activeElement;
    modal.hidden = false;
    d.body.style.overflow = 'hidden';
    window.setTimeout(function () { copyBtn.focus(); }, 30);
  }

  function closeModal() {
    modal.hidden = true;
    d.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  $$('[data-close]', modal).forEach(function (el) { el.addEventListener('click', closeModal); });

  d.addEventListener('keydown', function (e) {
    if (modal.hidden) return;
    if (e.key === 'Escape') { closeModal(); return; }
    if (e.key !== 'Tab') return;
    var focusables = $$('button, [href], input, select, textarea', modal).filter(function (el) {
      return !el.disabled && el.offsetParent !== null;
    });
    if (!focusables.length) return;
    var first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  copyBtn.addEventListener('click', function () {
    var done = function () {
      copyBtn.textContent = T.copied;
      window.setTimeout(function () { copyBtn.textContent = T.copy; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lastSummary).then(done, fallbackCopy);
    } else fallbackCopy();

    function fallbackCopy() {
      var ta = d.createElement('textarea');
      ta.value = lastSummary;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      d.body.appendChild(ta);
      ta.select();
      try { d.execCommand('copy'); done(); } catch (err) { /* noop */ }
      d.body.removeChild(ta);
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) {
      var firstInvalid = $('.field.invalid input, .field.invalid select, .field.invalid textarea');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    lastSummary = buildSummary();
    summaryBox.textContent = lastSummary;
    mailtoFallback.hidden = true;

    var btn = $('button[type="submit"]', form);
    var btnHTML = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = T.sending;

    function done() {
      btn.disabled = false;
      btn.innerHTML = btnHTML;
    }

    // 이메일 폴백(mailto) 링크를 미리 만들어 둡니다.
    var contact = $('#fContact').value.trim();
    var mailSubject = T.mailSubject + $('#fName').value.trim();
    mailtoFallback.href = 'mailto:' + CONFIG.contactEmail +
      '?subject=' + encodeURIComponent(mailSubject) +
      '&body=' + encodeURIComponent(lastSummary);

    if (!CONFIG.formEndpoint) {
      modalTitle.textContent = T.modalNoEndpointTitle;
      modalDesc.textContent = T.modalNoEndpointDesc;
      modalNote.textContent = T.modalNoEndpointNote;
      done();
      openModal();
      return;
    }

    var serviceValue = serviceSelect.value;
    var nameValue = $('#fName').value.trim();
    var orgValue = $('#fOrg').value.trim() || T.dash;
    var budgetValue = $('#fBudget').value || T.unset;
    var memoValue = $('#fMemo').value.trim() || T.dash;

    // GA4 유입(UTM) 값: 방문 시 sessionStorage에 보관해 둔 값을 숨은 필드로 함께 전송합니다.
    var utm = {
      utm_source: 'direct',
      utm_medium: 'none',
      utm_campaign: '(not set)',
      utm_content: '',
      utm_term: ''
    };
    try {
      var savedUtm = (typeof window.bzGetUtm === 'function')
        ? window.bzGetUtm()
        : JSON.parse(window.sessionStorage.getItem('bz_utm_v1') || 'null');
      if (savedUtm) {
        utm.utm_source = savedUtm.utm_source || utm.utm_source;
        utm.utm_medium = savedUtm.utm_medium || utm.utm_medium;
        utm.utm_campaign = savedUtm.utm_campaign || utm.utm_campaign;
        utm.utm_content = savedUtm.utm_content || '';
        utm.utm_term = savedUtm.utm_term || '';
      }
    } catch (err) { /* 저장된 유입 정보가 없어도 전송은 그대로 진행합니다 */ }

    var utmParts = [
      'utm_source=' + utm.utm_source,
      'utm_medium=' + utm.utm_medium,
      'utm_campaign=' + utm.utm_campaign
    ];
    if (utm.utm_content) utmParts.push('utm_content=' + utm.utm_content);
    if (utm.utm_term) utmParts.push('utm_term=' + utm.utm_term);

    // Google Forms 공개 응답 URL로 각 질문의 entry.<id> 필드를 FormData에 담아 POST합니다.
    // mode:'no-cors'라 응답은 opaque(읽을 수 없음)지만, 네트워크 오류 없이 fetch가 resolve되면
    // 접수된 것으로 보고 성공 모달을 띄웁니다.
    var E = CONFIG.formEntries;
    var formData = new FormData();
    formData.append(E.name, nameValue);
    formData.append(E.org, orgValue);
    formData.append(E.contact, contact);
    formData.append(E.service, serviceValue);
    formData.append(E.budget, budgetValue);
    formData.append(E.memo, memoValue);
    formData.append(E.page, location.href);
    formData.append(E.utm, utmParts.join(' / '));

    fetch(CONFIG.formEndpoint, {
      method: 'POST',
      mode: 'no-cors',
      body: formData
    }).then(function () {
      modalTitle.textContent = T.modalOkTitle;
      modalDesc.textContent = T.modalOkDesc;
      modalNote.textContent = T.modalOkNote;
      form.reset();
      serviceSelect.classList.add('is-placeholder');
      openModal();
      if (typeof window.bzTrack === 'function') {
        window.bzTrack('contact_form_submit', {
          form_id: 'quoteForm',
          service: serviceValue,
          page_location: window.location.href,
          utm_source: utm.utm_source,
          utm_medium: utm.utm_medium,
          utm_campaign: utm.utm_campaign
        });
      }
    }).catch(function () {
      modalTitle.textContent = T.modalFailTitle;
      modalDesc.textContent = T.modalFailDesc;
      modalNote.textContent = T.modalFailNote(CONFIG.contactEmail);
      mailtoFallback.hidden = false;
      openModal();
    }).then(done);
  });

  // 입력 즉시 오류 문구 정리
  $$('input, select, textarea', form).forEach(function (el) {
    el.addEventListener('input', function () {
      if (el.closest('.field').classList.contains('invalid')) {
        if (el.type === 'checkbox') {
          if (el.checked) { $('#eAgree').textContent = ''; el.closest('.field').classList.remove('invalid'); }
        } else if (el.value.trim()) {
          setError(el, '');
        }
      }
    });
    el.addEventListener('change', function () {
      if (el.tagName === 'SELECT' && el.value) setError(el, '');
    });
  });
})();
