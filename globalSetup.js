import fs from 'fs';
import path from 'path';

/**
 * Playwright 글로벌 셋업 함수 (테스트 실행 전 전체 프로세스에서 단 1회만 실행됨)
 * 이전 테스트 세션에서 생성된 에러 리포트 파일을 안전하게 초기화합니다.
 */
async function globalSetup() {
  const reportPath = path.resolve(process.cwd(), 'accessibility-violations.json');
  if (fs.existsSync(reportPath)) {
    try {
      fs.unlinkSync(reportPath);
      console.log(`\n🧹 [Global Setup] 새로운 테스트 전체 세션을 시작하므로 기존의 에러 리포트 파일(${reportPath})을 깨끗이 지웠습니다.`);
    } catch (e) {
      console.error('[Global Setup] 기존 리포트 파일 초기화 중 오류 발생:', e);
    }
  }
}

export default globalSetup;
