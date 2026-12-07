# 나의 웹콘텐츠 포트폴리오 (`26-w13-portfolio`)

> 이 README는 포트폴리오를 완성한 뒤, 3교시에 직접 채워 넣습니다.
> 실습 안내와 완성 기준은 [`guide.md`](./guide.md)를 참고하세요.

## 소개

한국폴리텍대학 강서캠퍼스 사이버보안과 1학년 **강동훈**의 한 학기 웹콘텐츠 제작 포트폴리오입니다.
4주차 계산기부터 12주차 비밀번호 보안 도구까지 총 11개 결과물을 `src/data/projects.js` 데이터 중심으로 묶어 카드형 갤러리와 성장 타임라인으로 구성했으며, 일반 CSS와 시스템 설정 연동 라이트·다크 모드로 깔끔하게 정리했습니다.

## 배포 링크

- GitHub Pages 배포 URL: https://ehdgns33.github.io/26-w13-portfolio/

## Modern Web Guidance 활용

1. **참고한 가이드 ID**
   - `css-layout`, `card`, `dialog`, `dark-mode`, `optimize-image-priority`, `accessibility`
2. **가이드 적용 후 달라진 점**
   - **`css-layout` & `card` (Subgrid + Container Queries)**: 원래라면 미디어 쿼리 몇 개와 고정 높이로 카드 높이를 맞췄을 텐데, `grid-template-rows: subgrid`로 형제 카드들의 제목·본문·하단 버튼 줄을 나란히 맞추고, 갤러리 영역에 `container: gallery / inline-size`를 적용해 단일 카드 강조 시 `.project-card:has(> img)`가 가로 배치로 자동 전환되도록 구현했습니다.
   - **`dialog` (네이티브 모달 및 스크롤 차단)**: `div` 오버레이와 `body { overflow: hidden }` 대신 네이티브 `<dialog>`와 `.showModal()`을 사용해 포커스 트랩과 `Esc` 닫기를 브라우저에 맡기고, `dialog:modal`과 `dialog::backdrop`에 `overscroll-behavior: contain`을 적용해 모달 뒤 배경 스크롤 전파를 막았습니다.
   - **`dark-mode` (`color-scheme` + `light-dark()`)**: `index.html`의 `<meta name="color-scheme" content="light dark">`와 CSS `:root`의 `light-dark()` 함수를 함께 적용하고, 미지원 브라우저를 위한 `@media (prefers-color-scheme: dark)` 폴백까지 두어 스크롤바와 폼 컨트롤까지 자연스럽게 어두운 테마에 맞췄습니다.
   - **`optimize-image-priority` (LCP 우선순위 & CLS 방지)**: 모든 카드 이미지에 `width`/`height`와 `aspect-ratio: 16 / 10`을 지정해 레이아웃 밀림(CLS)을 없애고, 첫 화면 대표 이미지에만 `fetchPriority="high"`와 `loading="eager"`를, 나머지 아래 카드에는 `loading="lazy"`를, 모달 이미지에는 `fetchPriority="low"`를 적용했습니다.

## 결과물 점검 결과

11개 결과물의 배포 링크와 실제 렌더링 화면을 직접 접속·캡처해 확인했습니다.

- **정상 동작 및 스크린샷 확보 (5개)**
  - 4주차 `26-w04-calculator`: GitHub Pages 정상 동작 (`https://ehdgns33.github.io/26-w04-calculator/`)
  - 5주차 `26-w05-web-inline`: GitHub Pages 정상 동작 (`https://ehdgns33.github.io/26-w05-web-inline/`)
  - 6주차 `26-w06-apple`: GitHub Pages 정상 동작 (`https://ehdgns33.github.io/26-w06-apple/`)
  - 8주차 `26-w08-todo`: GitHub Pages 정상 동작 (`https://ehdgns33.github.io/26-w08-todo/`)
  - 10주차 `26-w10-weather`: 초기에는 Netlify 링크(`kdh-weather.netlify.app`)를 확인했으나 Vite 기본 템플릿 화면이 떠 있는 것을 발견해, 실제 날씨 대시보드가 정상 동작하는 GitHub Pages 링크(`https://ehdgns33.github.io/26-w10-weather/`)로 교체하고 스크린샷을 다시 확보했습니다.
- **준비 중으로 표시한 결과물 (6개)**
  - 4주차 `26-w04-profilecard`, 7주차 `26-w06-minesweeper`: 로컬 파일 구현은 진행되었으나 아직 GitHub Pages로 푸시·배포되지 않아 `url`을 비우고 "준비 중"으로 표시했습니다.
  - 9주차 `26-w09-diary`: `README.md`의 Netlify 주소(`chipper-frangollo-f9be33.netlify.app`)가 401 오류를 반환하고, GitHub 저장소의 `gh-pages` 브랜치는 존재하지만 Pages 설정이 연결되지 않아 404 상태입니다. Settings → Pages에서 `gh-pages` 브랜치를 선택해 복구할 예정입니다.
  - 5주차 `26-w05-web-plan`, 11주차 `26-w11-mobile-otp`, 12주차 `26-w12-password`: 아직 구현·배포를 완료하지 못해 "준비 중"으로 두었으며, 추후 완성 후 `src/data/projects.js`만 갱신해 바로 반영할 수 있도록 구성했습니다.

## 한 학기 회고

1. **가장 기억에 남는 결과물과 이유**
   - 10주차 **날씨·미세먼지 대시보드(`26-w10-weather`)**가 가장 기억에 남습니다. Open-Meteo API를 연동해 실시간 기상과 한국 환경부 기준 미세먼지, SVG 차트를 직접 만들면서 `src/api/weather.js`처럼 API 통신과 UI를 분리하는 구조를 처음 체감했고, 사이버보안과 관점에서 Public API와 Secret Key가 필요한 API를 어떻게 구분하고 보호해야 하는지도 함께 정리할 수 있었습니다.
2. **AI와 일하는 방식의 변화**
   - 학기 초에는 Gemini가 만들어 준 코드를 복사해 붙여넣고 고치는 수준이었지만, Copilot 인라인과 Plan 모드를 거치면서 "무엇을 만들지 먼저 설계(PRD·Plan)하고 구현한다"는 흐름을 배웠습니다. 이후 Antigravity와 Modern Web Guidance를 활용하면서부터는 AI에게 단순히 화면을 맡기기보다 최신 웹 표준·접근성·성능 근거를 먼저 확인하고 검증 결과를 함께 점검하는 방식으로 바뀌었습니다.
3. **4주차의 나와 지금의 나를 비교하면**
   - 4주차에는 `git commit`이나 브랜치 개념도 낯설고 `index.html` 하나를 배포하는 것도 어려웠지만, 지금은 `dev` 브랜치 작업, Vite + React 프로젝트 구성, 외부 API 연동, 정적 린트(`oxlint`)와 빌드(`vite build`) 검증, GitHub Pages 배포 및 PR 제출까지 스스로 진행할 수 있게 되었습니다.
4. **앞으로 포트폴리오에 추가하고 싶은 결과물**
   - 아직 준비 중인 11주차 모바일 OTP(Web Crypto API 기반 TOTP)와 12주차 비밀번호 보안 도구(k-익명성 유출 확인)를 완성해 배포하고, 나아가 간단한 웹 취약점 점검 체크리스트나 패스키(WebAuthn) 실습 결과물도 `src/data/projects.js`에 추가하고 싶습니다.
