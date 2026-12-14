# 비즈크래프트 (BizCraft) 공식 사이트

정적 사이트입니다. `index.html` 하나와 `assets/`만 있으면 어디서든 바로 열립니다.
(서버 없이 `index.html`을 브라우저로 열어도 동작합니다.)

```
bizcraft-site/
├─ index.html                # 전체 페이지 (Hero · 강점 · 서비스/정찰가 · 샘플 · 절차 · FAQ · 문의) — 한국어
├─ jp/index.html             # 일본어 페이지 (같은 디자인·같은 항목, 일본어 문구와 Noto Sans JP)
├─ assets/
│  ├─ css/style.css          # 디자인 토큰 + 레이아웃 + 반응형
│  ├─ js/main.js             # 필터 · 아코디언 · 폼 검증/모달 · 스크롤 등장
│  ├─ fonts/                 # Pretendard(가변), Instrument Serif (로컬 보관, 외부 CDN 불필요)
│  └─ img/                   # 포트폴리오 이미지
├─ preview-desktop.png       # 1440×900 상단
├─ preview-services.png      # 1440×900 서비스·정찰가 구간
├─ preview-mobile.png        # 390×844 상단
└─ preview-*.png             # 전체 페이지 캡처(참고용)
```

## 오픈 전에 바꿀 것 (3가지)

1. **문의 접수 채널** — `assets/js/main.js` 맨 위 `CONFIG` (2026-12-14 연결 완료)

```js
var CONFIG = {
  formEndpoint: 'https://formsubmit.co/ajax/isao.kaku@gmail.com',
  kakaoOpenChatUrl: '',
  contactEmail: 'isao.kaku@gmail.com'
};
```

- FormSubmit(무료, 가입 없음) AJAX 엔드포인트로 전송합니다. 성공 시 "문의가 접수되었습니다" 모달이 뜨고,
  실패(네트워크·서비스 차단) 시 모달에 **메일로 보내기**(mailto) 버튼이 나타나 요약본이 그대로 메일로 전송됩니다.
- 전송 본문은 `URLSearchParams`(form-urlencoded)로 보냅니다. JSON 본문은 CORS 사전요청(preflight)이 필요한데,
  폼 인코딩은 단순 요청이라 사전요청이 막히는 환경에서도 접수됩니다. (2026-12-14 변경, 같은 날 엔드포인트에 동일 필드로 POST하여 `success:true` 확인)
- 전송 필드(한글 라벨 그대로 메일 표에 표시): `이름, 회사·소속, 연락처, 희망 서비스, 예산대, 요청사항, 접수 페이지`
  + `_subject`(제목), `_template: table`, `_captcha: false`, 연락처가 이메일이면 `_replyto`(바로 답장 가능).
- **FormSubmit 최초 1회 활성화 필요**: 첫 전송 때 `isao.kaku@gmail.com`으로 활성화 메일이 오고, 링크를 눌러야 이후 문의가 실제로 도착합니다.
- 푸터에 대표 메일 한 줄(`isao.kaku@gmail.com`)을 넣었습니다. 개인 이름·전화번호는 넣지 않았습니다.

2. **가격** — `index.html`·`jp/index.html`의 `svc-price` 부분. 23개 항목 중 19개는 정찰가, 4개 항목은 `1차 진단 후 견적`으로 표기되어 있습니다.
   (2026-12-14 추가: `데이터·리서치` 탭 3종 — 공개 웹 데이터 수집·엑셀 정제(18), 출처 검증형 시장조사·경쟁사 비교 리포트(19), 구글폼·스프레드시트 신청서·설문 자동화(20))
   (2026-12-14 추가: `웹·마케팅·자동화` — 상세페이지용 움직이는 GIF(움짤) 모션 배너(12): 텍스트·영상 모션 1컷 2.5만 / 핵심 제품 모션 2컷 7.9만 / 풀패키지 19.9만~34.9만 원)
   (2026-12-14 추가: `문서·글쓰기` 탭 1종 — 연말·신년 신년사·송년사·축사 대필·윤문(21): 인사말 300자 1만 / 축사·신년사 A4 0.5~1장 5만 / 연설문 3~5분 8만~15만 / 윤문 A4 1장 1.5만~. JP는 `韓国語の新年挨拶状・祝辞・スピーチ原稿の代筆・添削`)
   (2026-12-14 추가: `문서·글쓰기` 탭 — 전자책(EPUB3·PDF) 편집·표지·변환 대행(22): HWP·워드·PDF 원고 → EPUB3 변환·목차·유효성 검증 5만~ / PDF 전자책 30~50p 편집+표지 7.9만~14.9만 / 표지+EPUB+유통 패키지 30만~. JP는 `電子書籍(EPUB3・PDF)の編集・表紙デザイン・変換代行` / `5万〜30万 ウォンから`)
   (2026-12-14 추가: `웹·마케팅·자동화` 탭 — 매장 메뉴판·전단지·SNS 배너 디자인(23): 단면 메뉴판·가격표·전단 1종(인쇄용 PDF) 2.9만~ / 매장용+SNS용 2~3장 세트 5.9만~ / 메뉴판·전단·SNS 배너 3종 세트 10.9만~(고해상도 인쇄 PDF + 당근·인스타용 이미지 포함). JP는 `店舗メニュー表・チラシ・SNSバナー制作` / `2.9万〜10.9万 ウォンから`)

   > 두 페이지의 서비스 항목·번호·단가는 항상 같게 유지하세요. 탭 개수는 `main.js`가 마크업에서 자동 계산합니다.

3. **이미지 교체** — `assets/img/`
   - `proposal-cover.jpg` : Hero 제안서 표지
   - `deck-slide.jpg` : 입점제안서 PPT 샘플
   - `catalog.jpg` : 한·영·일 카탈로그 샘플
   - `landing.jpg` : 원페이지 랜딩 샘플
   - `notion-dashboard.jpg` : 노션 대시보드 샘플

   > 현재 4장은 모두 **가상 브랜드로 만든 포트폴리오 샘플**이며, 페이지에도 그렇게 명시되어 있습니다.
   > 실제 의뢰처 자료로 바꿀 때는 서면 동의 여부를 먼저 확인하세요.

## 배포

- **운영 URL: https://isaokaku-crypto.github.io/bizcraft-site/** (GitHub Pages, 공개 저장소 `isaokaku-crypto/bizcraft-site`, `main` / root)
- 수정 반영: `work/bizcraft-site/`에서 `git add -A && git commit && git push origin main` → 1~2분 뒤 자동 반영
- **Netlify / Vercel / Cloudflare Pages** : 폴더를 그대로 드래그하거나 업로드하면 끝입니다.
- 도메인을 연결하면 `index.html`의 `og:image`·`og:url`을 새 도메인으로 바꿔 주세요(현재 GitHub Pages 절대 URL로 설정됨).

## 동작 확인 완료

- 운영 URL(2026-12-14): 데스크톱 1896·1440, 모바일 390×844 렌더링 확인
- 카테고리 필터(전체 23 / B2B·제안 4 / 글로벌·번역·커리어 5 / 웹·마케팅·자동화 9 / 데이터·리서치 3 / 문서·글쓰기 2), 서비스 카드 → 문의 폼 자동 선택
- 언어 전환(KR ⇄ JP): `/index.html` 헤더·푸터의 `JP` → `/jp/`, `/jp/index.html`의 `KR` → `/`
- 일본어 페이지: 데스크톱·모바일 렌더링, 폼 검증 문구(일본어), 카드→폼 서비스 자동 선택 확인
- 두 페이지 폼 필드는 같은 엔드포인트로 가되, 라벨만 언어별로 다릅니다(한: `이름…`, 일: `お名前…`).
- 2026-12-14 검증 메모: 이 작업 환경의 브라우저에서는 `formsubmit.co` 로 나가는 요청이 차단되어(Same-origin 밖 POST 불가)
  브라우저 단에서 실제 접수 성공 화면까지는 확인하지 못했습니다. 엔드포인트 자체는 같은 날 `curl`로 사이트와 동일한 필드·JSON 본문을 보내
  `{"success":"true"}` 와 `Access-Control-Allow-Origin: *` 를 확인했습니다. 실패 시 일본어/한국어 mailto 폴백 모달이 정상 동작합니다.
- 폼 검증(이름·연락처·서비스·동의) 4종 오류 문구, FormSubmit 실제 접수(활성화 완료), 실패 시 mailto 폴백
- FAQ 아코디언, 모바일 메뉴, 스크롤 등장 애니메이션(모션 최소화 설정 대응)
