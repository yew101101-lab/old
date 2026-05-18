import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'fs';
import path from 'path';

/**
 * 접근성 위반 사항이 발견되었을 때, 소스코드를 수정하기 전에 에러 리포트를
 * 'accessibility-violations.json' 파일에 먼저 추출 및 저장한 뒤 테스트를 검증하는 헬퍼 함수
 */
function analyzeAndSaveReport(results, pageName) {
  const violations = results.violations;
  const reportPath = path.resolve(process.cwd(), 'accessibility-violations.json');

  if (violations.length > 0) {
    let existingReports = [];
    
    // 기존에 추출된 에러 리포트 파일이 있으면 읽어와서 병합 준비
    if (fs.existsSync(reportPath)) {
      try {
        existingReports = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
      } catch (e) {
        existingReports = [];
      }
    }

    // 현재 진단한 페이지의 에러 명세 생성
    const newReport = {
      page: pageName,
      scanTime: new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' }),
      violationsCount: violations.length,
      violations: violations.map(violation => ({
        id: violation.id,
        impact: violation.impact,
        description: violation.description,
        helpUrl: violation.helpUrl,
        nodes: violation.nodes.map(node => ({
          html: node.html,
          target: node.target
        }))
      }))
    };

    // 동일 페이지 결과가 리포트에 이미 있으면 갱신하고, 없으면 새로 추가
    const targetIndex = existingReports.findIndex(r => r.page === pageName);
    if (targetIndex > -1) {
      existingReports[targetIndex] = newReport;
    } else {
      existingReports.push(newReport);
    }

    // 파일에 즉각 안전하게 JSON 포맷으로 저장 (들여쓰기 2칸으로 가독성 확보)
    fs.writeFileSync(reportPath, JSON.stringify(existingReports, null, 2), 'utf8');
    
    console.error(`\n💾 [추출 완료] '${pageName}' 페이지의 접근성 위반 건 ${violations.length}개가 ${reportPath} 파일에 먼저 완벽히 추출되어 저장되었습니다.`);
  }

  // 리포트 파일을 우선 추출한 후, 테스트 단언(Assertion)을 수행하여 최종 실패 처리
  expect(violations).toEqual([]);
}

test.describe('웹 접근성 자동화 및 에러 리포트 추출 테스트 (WCAG 2.1 AA 기준)', () => {

  test('1. 메인 페이지 접근성 검사 및 리포트 추출', async ({ page }) => {
    // 1. Given: 사용자가 실행 중인 메인 페이지에 진입한다.
    await page.goto('/old');
    
    // 2. When: 페이지 전체 렌더링이 완료되어 핵심 마크업이 화면에 보일 때
    await page.waitForSelector('#main-content');
    
    // Axe 접근성 정밀 스캔 가동
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
      .analyze();

    // 3. Then: 접근성 결함을 감지하고 에러 파일을 먼저 추출한 뒤 테스트 검증을 완료한다.
    analyzeAndSaveReport(results, '메인 페이지 (/)');
  });

  test('2. 대여(Rental) 페이지 접근성 검사 및 리포트 추출', async ({ page }) => {
    // 1. Given: 대여 신청 페이지에 접속한다.
    await page.goto('/old/rental');
    
    // 2. When: 대여 폼 컴포넌트 렌더링이 완료되었을 때
    await page.waitForSelector('#main-content');
    
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
      .analyze();

    // 3. Then: 에러 리포트를 즉각 파일에 갱신/추출한 후 단언문을 체크한다.
    analyzeAndSaveReport(results, '대여 신청 페이지 (/rental)');
  });

  test('3. 장바구니(Cart) 페이지 접근성 검사 및 리포트 추출', async ({ page }) => {
    // 1. Given: 장바구니 담기 현황 페이지에 접속한다.
    await page.goto('/old/cart');
    
    // 2. When: 장바구니 리스트 마크업이 로드되었을 때
    await page.waitForSelector('#main-content');
    
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
      .analyze();

    // 3. Then: 에러 리포트를 먼저 저장한 후 검증 실패를 발생시킨다.
    analyzeAndSaveReport(results, '장바구니 페이지 (/cart)');
  });

  test('4. 오시는 길(Directions) 페이지 접근성 검사 및 리포트 추출', async ({ page }) => {
    // 1. Given: 오시는 길 오프라인 안내 페이지에 접속한다.
    await page.goto('/old/directions');
    
    // 2. When: 교통편 정보 및 위치 컴포넌트가 안정적으로 로드되었을 때
    await page.waitForSelector('#main-content');
    
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
      .analyze();

    // 3. Then: 위반 건 추출 저장 및 검증 수행
    analyzeAndSaveReport(results, '오시는 길 페이지 (/directions)');
  });

  test('5. FAQ 페이지 접근성 검사 및 리포트 추출', async ({ page }) => {
    // 1. Given: 질문 및 답변 정보 페이지에 접속한다.
    await page.goto('/old/faq');
    
    // 2. When: 아코디언 메뉴 등 FAQ 리스트가 마운트되었을 때
    await page.waitForSelector('#main-content');
    
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
      .analyze();

    // 3. Then: 위반 건이 있다면 먼저 리포트 파일에 내보낸 후 테스트 결과 확정
    analyzeAndSaveReport(results, 'FAQ 페이지 (/faq)');
  });
});
