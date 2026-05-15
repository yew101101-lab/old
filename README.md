# 🏛️ 국립박물관문화재단 웹사이트 리뉴얼 프로젝트

> **"문화유산의 새로운 가치, 모든 사용자를 위한 디지털 경험의 혁신"**

## 1. 프로젝트 소개

- **설명:** 국립박물관문화재단(NMF)의 공식 웹사이트를 React 기반으로 리뉴얼한 프로젝트입니다. 고해상도 박물관 굿즈(Goods)와 공연/전시 정보를 효과적으로 전달하기 위해 현대적인 디자인 시스템과 반응형 레이아웃을 적용했습니다.
- **진행 기간:** 2026.05.10 ~ 2026.05.15
- **개발 인원:** 개인 프로젝트 (기여도 100%)

## 2. 배포 및 관련 링크

- **Live Demo:** [https://yew101101-lab.github.io/old/](https://yew101101-lab.github.io/old/)
- **GitHub Repository:** [https://github.com/yew101101-lab/old](https://github.com/yew101101-lab/old)

---

## 3. 사용 기술 스택

### Frontend
- **React.js & Vite:** 컴포넌트 기반의 빠른 개발 환경 구축 및 최적화된 빌드 성능 확보
- **React Router:** SPA(Single Page Application) 기반의 매끄러운 페이지 전환 구현
- **Context API:** 전역 상태 관리를 통한 장바구니(Cart) 기능 구현

### DevOps & Tools
- **GitHub Actions:** CI/CD 워크플로우 구축을 통한 자동 배포 프로세스 자동화
- **Vite Build System:** GitHub Pages 배포를 위한 Base Path 설정 및 자산 최적화

### 🤖 AI-Assisted Development (Vibe Coding)
- **Google Deepmind Antigravity:** 
  - **레이아웃 정밀 조정:** 퀵 메뉴와 굿즈 그리드 간의 복잡한 높이 정렬 및 반응형 그리드 설계
  - **배포 트러블슈팅:** GitHub Pages 배포 시 발생하는 경로(Base Path) 오류 및 이미지 404 이슈 해결
  - **코드 리팩토링:** 비효율적인 CSS 구조를 `display: grid` 및 `flexbox` 중심으로 최적화

---

## 4. 핵심 구현 기능

- **정밀 그리드 레이아웃:** 퀵 메뉴와 굿즈 배너 영역의 높이를 1px 오차 없이 일치시킨 데스크탑 그리드 시스템 구현
- **자동 배포 파이프라인:** `main` 브랜치 푸시 시 GitHub Actions를 통해 빌드부터 배포까지 전 과정 자동화
- **반응형 디자인:** 모바일(360px~), 태블릿(720px~), 데스크탑(1024px~) 최적화 브레이크포인트 적용
- **장바구니 시스템:** Context API를 활용하여 상품 상세 페이지에서 장바구니 담기 및 실시간 카운트 반영 기능 구현
- **이미지 최적화:** `public` 폴더 전략 및 `import` 방식을 병행하여 배포 환경에서의 자산 로드 안정성 확보

---

## 5. 트러블 슈팅 (Troubleshooting)

### 🚨 이슈 1: GitHub Pages 배포 시 이미지 404 오류
- **상황:** 로컬에서는 정상적으로 보이던 이미지들이 배포 후 모두 깨져서 보임.
- **원인:** `docs` 폴더가 빌드 프로세스에 포함되지 않는 루트 디렉토리에 있었으며, 베이스 경로(`/old/`) 처리가 미흡했음.
- **해결:** 
  1. `docs` 폴더를 `public/docs`로 이동하여 빌드 시 `dist` 폴더로 자동 복사되도록 조치.
  2. `vite.config.js`의 `base` 경로를 `/old/`로 설정.
  3. 주요 정적 자산은 `import` 방식을 사용하여 빌드 시 해싱된 경로를 정확히 참조하도록 리팩토링.

### 🚨 이슈 2: 비대칭적인 섹션 레이아웃
- **상황:** 퀵 메뉴와 굿즈 배너가 나란히 배치될 때 하단 라인이 맞지 않아 시각적 불균형 발생.
- **해결:** `display: contents`를 활용하여 컴포넌트 간 깊이 한계를 극복하고, 부모 그리드 시스템에서 서브 요소들을 직접 정렬하여 완벽한 수직 정렬 구현.

---

## 6. 디렉토리 구조

```text
old
├── .github/workflows   # GitHub Actions 배포 스크립트
├── public/docs         # 이미지, 아이콘 등 정적 자산 (배포용)
├── src
│   ├── components      # Header, Footer, Banner 등 공통 UI
│   ├── contexts        # CartContext 등 상태 관리
│   ├── pages           # Goods, Performance, Cart 등 페이지 단위
│   ├── styles          # global.css 및 컴포넌트별 스타일
│   ├── App.jsx         # 라우팅 및 레이아웃 구성
│   └── main.jsx        # 엔트리 포인트
└── vite.config.js      # 프로젝트 설정 및 Base Path 구성
```

---

## 7. 회고 및 인사이트

**[사용자 경험을 결정하는 디테일의 힘]**
단순히 기능이 동작하는 것을 넘어, 1px의 정렬과 시원한 여백(White Space)이 사용자에게 주는 신뢰감과 브랜드 이미지가 얼마나 큰지 깨달았습니다. 특히 복잡한 그리드 시스템을 다루며 CSS의 심화 기능들을 실전에서 익힐 수 있었습니다.

**[AI와 함께하는 스마트한 개발 흐름]**
반복적인 이미지 경로 수정이나 복잡한 레이아웃 계산 시 AI(Antigravity)를 페어 프로그래밍 파트너로 활용함으로써, 개발 시간을 단축하고 논리적인 오류를 조기에 발견할 수 있었습니다. 기술적 난관을 해결하는 과정에서 AI에게 명확한 가이드라인을 제시하고 결과를 검증하는 '오케스트레이션' 능력의 중요성을 체감했습니다.
