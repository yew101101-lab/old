# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: accessibility.spec.js >> 웹 접근성 자동화 및 에러 리포트 추출 테스트 (WCAG 2.1 AA 기준) >> 1. 메인 페이지 접근성 검사 및 리포트 추출
- Location: tests\accessibility.spec.js:63:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForSelector: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#main-content') to be visible

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - text: The server is configured with a public base URL of /old/ - did you mean to visit
  - link /old/ [ref=e2] [cursor=pointer]:
    - /url: /old/
  - text: instead?
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | import AxeBuilder from '@axe-core/playwright';
  3   | import fs from 'fs';
  4   | import path from 'path';
  5   | 
  6   | /**
  7   |  * 접근성 위반 사항이 발견되었을 때, 소스코드를 수정하기 전에 에러 리포트를
  8   |  * 'accessibility-violations.json' 파일에 먼저 추출 및 저장한 뒤 테스트를 검증하는 헬퍼 함수
  9   |  */
  10  | function analyzeAndSaveReport(results, pageName) {
  11  |   const violations = results.violations;
  12  |   const reportPath = path.resolve(process.cwd(), 'accessibility-violations.json');
  13  | 
  14  |   if (violations.length > 0) {
  15  |     let existingReports = [];
  16  |     
  17  |     // 기존에 추출된 에러 리포트 파일이 있으면 읽어와서 병합 준비
  18  |     if (fs.existsSync(reportPath)) {
  19  |       try {
  20  |         existingReports = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
  21  |       } catch (e) {
  22  |         existingReports = [];
  23  |       }
  24  |     }
  25  | 
  26  |     // 현재 진단한 페이지의 에러 명세 생성
  27  |     const newReport = {
  28  |       page: pageName,
  29  |       scanTime: new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' }),
  30  |       violationsCount: violations.length,
  31  |       violations: violations.map(violation => ({
  32  |         id: violation.id,
  33  |         impact: violation.impact,
  34  |         description: violation.description,
  35  |         helpUrl: violation.helpUrl,
  36  |         nodes: violation.nodes.map(node => ({
  37  |           html: node.html,
  38  |           target: node.target
  39  |         }))
  40  |       }))
  41  |     };
  42  | 
  43  |     // 동일 페이지 결과가 리포트에 이미 있으면 갱신하고, 없으면 새로 추가
  44  |     const targetIndex = existingReports.findIndex(r => r.page === pageName);
  45  |     if (targetIndex > -1) {
  46  |       existingReports[targetIndex] = newReport;
  47  |     } else {
  48  |       existingReports.push(newReport);
  49  |     }
  50  | 
  51  |     // 파일에 즉각 안전하게 JSON 포맷으로 저장 (들여쓰기 2칸으로 가독성 확보)
  52  |     fs.writeFileSync(reportPath, JSON.stringify(existingReports, null, 2), 'utf8');
  53  |     
  54  |     console.error(`\n💾 [추출 완료] '${pageName}' 페이지의 접근성 위반 건 ${violations.length}개가 ${reportPath} 파일에 먼저 완벽히 추출되어 저장되었습니다.`);
  55  |   }
  56  | 
  57  |   // 리포트 파일을 우선 추출한 후, 테스트 단언(Assertion)을 수행하여 최종 실패 처리
  58  |   expect(violations).toEqual([]);
  59  | }
  60  | 
  61  | test.describe('웹 접근성 자동화 및 에러 리포트 추출 테스트 (WCAG 2.1 AA 기준)', () => {
  62  | 
  63  |   test('1. 메인 페이지 접근성 검사 및 리포트 추출', async ({ page }) => {
  64  |     // 1. Given: 사용자가 실행 중인 메인 페이지에 진입한다.
  65  |     await page.goto('/old');
  66  |     
  67  |     // 2. When: 페이지 전체 렌더링이 완료되어 핵심 마크업이 화면에 보일 때
> 68  |     await page.waitForSelector('#main-content');
      |                ^ Error: page.waitForSelector: Test timeout of 30000ms exceeded.
  69  |     
  70  |     // Axe 접근성 정밀 스캔 가동
  71  |     const results = await new AxeBuilder({ page })
  72  |       .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
  73  |       .analyze();
  74  | 
  75  |     // 3. Then: 접근성 결함을 감지하고 에러 파일을 먼저 추출한 뒤 테스트 검증을 완료한다.
  76  |     analyzeAndSaveReport(results, '메인 페이지 (/)');
  77  |   });
  78  | 
  79  |   test('2. 대여(Rental) 페이지 접근성 검사 및 리포트 추출', async ({ page }) => {
  80  |     // 1. Given: 대여 신청 페이지에 접속한다.
  81  |     await page.goto('/old/rental');
  82  |     
  83  |     // 2. When: 대여 폼 컴포넌트 렌더링이 완료되었을 때
  84  |     await page.waitForSelector('#main-content');
  85  |     
  86  |     const results = await new AxeBuilder({ page })
  87  |       .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
  88  |       .analyze();
  89  | 
  90  |     // 3. Then: 에러 리포트를 즉각 파일에 갱신/추출한 후 단언문을 체크한다.
  91  |     analyzeAndSaveReport(results, '대여 신청 페이지 (/rental)');
  92  |   });
  93  | 
  94  |   test('3. 장바구니(Cart) 페이지 접근성 검사 및 리포트 추출', async ({ page }) => {
  95  |     // 1. Given: 장바구니 담기 현황 페이지에 접속한다.
  96  |     await page.goto('/old/cart');
  97  |     
  98  |     // 2. When: 장바구니 리스트 마크업이 로드되었을 때
  99  |     await page.waitForSelector('#main-content');
  100 |     
  101 |     const results = await new AxeBuilder({ page })
  102 |       .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
  103 |       .analyze();
  104 | 
  105 |     // 3. Then: 에러 리포트를 먼저 저장한 후 검증 실패를 발생시킨다.
  106 |     analyzeAndSaveReport(results, '장바구니 페이지 (/cart)');
  107 |   });
  108 | 
  109 |   test('4. 오시는 길(Directions) 페이지 접근성 검사 및 리포트 추출', async ({ page }) => {
  110 |     // 1. Given: 오시는 길 오프라인 안내 페이지에 접속한다.
  111 |     await page.goto('/old/directions');
  112 |     
  113 |     // 2. When: 교통편 정보 및 위치 컴포넌트가 안정적으로 로드되었을 때
  114 |     await page.waitForSelector('#main-content');
  115 |     
  116 |     const results = await new AxeBuilder({ page })
  117 |       .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
  118 |       .analyze();
  119 | 
  120 |     // 3. Then: 위반 건 추출 저장 및 검증 수행
  121 |     analyzeAndSaveReport(results, '오시는 길 페이지 (/directions)');
  122 |   });
  123 | 
  124 |   test('5. FAQ 페이지 접근성 검사 및 리포트 추출', async ({ page }) => {
  125 |     // 1. Given: 질문 및 답변 정보 페이지에 접속한다.
  126 |     await page.goto('/old/faq');
  127 |     
  128 |     // 2. When: 아코디언 메뉴 등 FAQ 리스트가 마운트되었을 때
  129 |     await page.waitForSelector('#main-content');
  130 |     
  131 |     const results = await new AxeBuilder({ page })
  132 |       .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
  133 |       .analyze();
  134 | 
  135 |     // 3. Then: 위반 건이 있다면 먼저 리포트 파일에 내보낸 후 테스트 결과 확정
  136 |     analyzeAndSaveReport(results, 'FAQ 페이지 (/faq)');
  137 |   });
  138 | });
  139 | 
```