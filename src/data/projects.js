// 📁 포트폴리오 데이터 — 1교시에 직접 채웁니다.
// 화면(App.jsx)은 이 데이터를 읽어서 그립니다. 내용은 여기서, 모양은 화면 코드에서!
//
// - url:     내 배포 사이트 주소 (GitHub Pages 또는 Netlify) — 직접 접속해서 열리는지 확인한 주소만!
// - code:    내 Fork 저장소 주소 (https://github.com/<내아이디>/<저장소이름>)
// - summary: 이 결과물이 무엇인지 한 줄
// - learned: 이 결과물로 배운 점 한 줄 (그 주차 README 회고를 참고하세요)
// - image:   public/screenshots/ 에 넣은 스크린샷 파일 이름 (예: 'w04-calculator.png')

export const profile = {
  name: '강동훈',
  intro:
    '한국폴리텍대학 강서캠퍼스 사이버보안과 1학년 · AI와 함께 만들고 직접 검증하며 배포한 한 학기 웹콘텐츠 결과물 모음입니다.',
  github: 'https://github.com/ehdgns33',
}

export const projects = [
  {
    week: 4,
    title: '계산기',
    repo: '26-w04-calculator',
    tools: ['Gemini', 'HTML/CSS/JS', 'GitHub Pages'],
    url: 'https://ehdgns33.github.io/26-w04-calculator/',
    code: 'https://github.com/ehdgns33/26-w04-calculator',
    summary: '다크 톤 버튼 레이아웃과 DEL·초기화 기능을 갖춘 사칙연산 웹 계산기',
    learned:
      'HTML·CSS·JS 파일을 역할별로 분리하고 GitHub Pages로 첫 웹 서비스를 직접 배포하는 전체 흐름을 익혔습니다.',
    image: 'w04-calculator.png',
  },
  {
    week: 4,
    title: '반응형 프로필 카드',
    repo: '26-w04-profilecard',
    tools: ['Gemini', 'HTML/CSS/JS', 'GitHub Pages'],
    url: '',
    code: 'https://github.com/ehdgns33/26-w04-profilecard',
    summary: '라이트·다크 테마 전환 토글과 SNS 링크를 담은 개인 반응형 프로필 카드',
    learned:
      'CSS 커스텀 프로퍼티(:root)로 테마 색상을 관리하고 접근성 속성(aria-pressed)으로 상태를 표현하는 법을 배웠습니다.',
    image: '',
  },
  {
    week: 5,
    title: '보안회사 웹사이트 (인라인 생성)',
    repo: '26-w05-web-inline',
    tools: ['Copilot 인라인', 'HTML/CSS/JS', 'GitHub Pages'],
    url: 'https://ehdgns33.github.io/26-w05-web-inline/',
    code: 'https://github.com/ehdgns33/26-w05-web-inline',
    summary: '취약점 진단·모의해킹·보안 컨설팅 서비스를 소개하는 보안회사 AegisGuard 원페이지 웹사이트',
    learned:
      'nav·hero·services·about·contact 섹션을 차례대로 만들고 앵커 내비게이션과 카드 레이아웃을 구성하는 과정을 익혔습니다.',
    image: 'w05-web-inline.png',
  },
  {
    week: 5,
    title: '보안회사 웹사이트 (Plan 모드)',
    repo: '26-w05-web-plan',
    tools: ['Copilot Plan 모드', 'HTML/CSS/JS', 'GitHub Pages'],
    url: '',
    code: '',
    summary: '설계 계획(Plan)을 먼저 세운 뒤 일관된 구조로 제작하는 보안회사 원페이지 웹사이트',
    learned:
      '코드를 바로 작성하기 전에 전체 섹션 구조와 요구사항을 계획하는 방식이 결과물의 일관성을 높여 준다는 점을 이해했습니다.',
    image: '',
  },
  {
    week: 6,
    title: '사과게임',
    repo: '26-w06-apple',
    tools: ['Copilot Agent', 'PRD', 'Vanilla JS', 'GitHub Pages'],
    url: 'https://ehdgns33.github.io/26-w06-apple/',
    code: 'https://github.com/ehdgns33/26-w06-apple',
    summary: '8×8 보드에서 이웃한 숫자 사과를 드래그해 합이 10의 배수가 되도록 수확하는 60초 퍼즐 게임',
    learned:
      'PRD를 바탕으로 마우스·터치 드래그 판정, 중력 낙하 애니메이션, localStorage 최고 기록 저장 로직을 구현했습니다.',
    image: 'w06-apple.png',
  },
  {
    week: 7,
    title: '지뢰찾기',
    repo: '26-w06-minesweeper',
    tools: ['PRD', 'Vanilla JS', 'GitHub Pages'],
    url: '',
    code: 'https://github.com/ehdgns33/26-w06-minesweeper',
    summary: '초급·중급·고급 난이도 선택과 클래식 윈도우 타이틀바 감성을 담은 지뢰찾기 퍼즐',
    learned:
      '2차원 보드 상태 관리와 난이도별 지뢰 배치·탐색 규칙을 설계하며 조건 분기와 이벤트 처리를 다듬었습니다.',
    image: '',
  },
  {
    week: 8,
    title: '투두리스트',
    repo: '26-w08-todo',
    tools: ['Codespaces', 'Tailwind', 'localStorage', 'GitHub Pages'],
    url: 'https://ehdgns33.github.io/26-w08-todo/',
    code: 'https://github.com/ehdgns33/26-w08-todo',
    summary: '마감 날짜 지정, 진행률 표시, 상태 필터(전체·진행 중·완료됨)를 지원하는 반응형 일정 관리 웹앱',
    learned:
      'Bootstrap과 Tailwind 버전을 브랜치별로 비교한 뒤 선택해 보완하고, HTML 입력을 안전하게 텍스트로 출력하는 기본 보안을 지켰습니다.',
    image: 'w08-todo.png',
  },
  {
    week: 9,
    title: '감정 일기',
    repo: '26-w09-diary',
    tools: ['React', 'Supabase', 'Netlify'],
    url: '',
    code: 'https://github.com/ehdgns33/26-w09-diary',
    summary: '5가지 감정 태그와 함께 하루의 생각을 기록하고 Supabase DB에 저장하는 반응형 감정 일기',
    learned:
      '프론트엔드에 publishable key만 사용하고 비밀 키(.env.local)를 분리해야 하는 이유와 RLS 보안 정책의 개념을 배웠습니다.',
    image: '',
  },
  {
    week: 10,
    title: '날씨·미세먼지 대시보드',
    repo: '26-w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: 'https://ehdgns33.github.io/26-w10-weather/',
    code: 'https://github.com/ehdgns33/26-w10-weather',
    summary: '실시간 기상·한국 환경부 기준 미세먼지, 24시간 SVG 차트, 400ms 디바운스 도시 검색을 갖춘 기상 대시보드',
    learned:
      'API 통신 계층(src/api/weather.js)과 UI를 분리하고, Public API와 Secret Key가 필요한 API의 보안 경계를 구분할 수 있게 되었습니다.',
    image: 'w10-weather.png',
  },
  {
    week: 11,
    title: '모바일 OTP',
    repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React', 'TOTP'],
    url: '',
    code: 'https://github.com/ehdgns33/26-w11-mobile-otp',
    summary: 'Web Crypto API 기반의 비밀 키 생성과 30초 주기 TOTP 2단계 인증 시뮬레이터',
    learned:
      '예측 가능한 Math.random() 대신 암호학적으로 안전한 난수(crypto.getRandomValues)와 HMAC 기반 TOTP 검증 흐름을 학습할 예정입니다.',
    image: '',
  },
  {
    week: 12,
    title: '비밀번호 보안 도구',
    repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: '',
    code: 'https://github.com/ehdgns33/26-w12-password',
    summary: '비밀번호 강도 분석 및 SHA-1 해시 접두사 기반 k-익명성 유출 여부 점검 보안 도구',
    learned:
      '원본 비밀번호를 외부 서버로 보내지 않고 k-익명성(해시 앞 5자리만 전송)으로 유출 여부를 안전하게 확인하는 원리를 학습할 예정입니다.',
    image: '',
  },
]
