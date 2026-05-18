import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright 설정 파일
 * 웹 접근성(A11y) 자동화 테스트를 위해 구성되었습니다.
 */
export default defineConfig({
  testDir: './tests',
  globalSetup: './globalSetup.js',
  /* 하나의 테스트가 완료되는 데 걸리는 최대 시간 제한 (30초) */
  timeout: 30 * 1000,
  expect: {
    timeout: 5000
  },
  /* 테스트를 병렬로 실행할지 여부 */
  fullyParallel: true,
  /* 소스 코드 중 테스트 전용 파일이 아닌 것을 방지하기 위해 파일 패턴 설정 */
  testMatch: /.*\.spec\.js/,
  /* 테스트 실패 시 재시도 횟수 */
  retries: process.env.CI ? 2 : 0,
  /* 병렬 테스트 실행 시 사용할 CPU 코어 수 */
  workers: process.env.CI ? 1 : undefined,
  /* 테스트 보고서 형식 설정. 터미널 출력(list) 및 상세 보고서(html) 제공 */
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }]
  ],
  /* 모든 프로젝트에 공통적으로 적용할 브라우저 옵션 */
  use: {
    /* 테스트 대상 기본 URL */
    baseURL: 'http://localhost:5173',
    /* 테스트 실행 중 스크린샷 캡처 옵션 (실패할 경우에만 캡처) */
    screenshot: 'only-on-failure',
    /* 비디오 녹화 옵션 (실패할 경우에만 녹화) */
    video: 'retain-on-failure',
    /* 상세 추적 로그 (실패할 경우에만 보관) */
    trace: 'retain-on-failure',
  },

  /* 브라우저 테스트 환경 정의 */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  /* 테스트 실행 전 로컬 개발 서버가 켜져 있지 않다면 자동으로 시작하도록 구성
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173/old',
    reuseExistingServer: true,
    timeout: 120 * 1000,
  },
  */
});
