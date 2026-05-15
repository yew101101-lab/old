import React, { useState } from 'react';

const EducationFlow = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [selection, setSelection] = useState(null);

  const nextStep = (value) => {
    setSelection(value);
    setStep(step + 1);
  };

  const reset = () => {
    setStep(1);
    setSelection(null);
  };

  // 1단계: 교육 신청 / 공연 예약 선택
  if (step === 1) {
    return (
      <section className="flow-container" aria-labelledby="step1-title">
        <h2 id="step1-title" className="sr-only">신청 종류 선택</h2>
        <div className="button-grid">
          <button 
            className="large-btn primary" 
            onClick={() => nextStep('education')}
            aria-label="배우기: 교육 신청하기"
          >
            <span className="icon">🎨</span>
            <span className="label">배우기</span>
          </button>
          <button 
            className="large-btn secondary-btn" 
            onClick={() => nextStep('performance')}
            aria-label="구경하기: 공연 예약하기"
          >
            <span className="icon">🎭</span>
            <span className="label">구경하기</span>
          </button>
        </div>
      </section>
    );
  }

  // 2단계: 연령대 선택 (시니어 강조)
  if (step === 2) {
    return (
      <section className="flow-container" aria-labelledby="step2-title">
        <h2 id="step2-title" className="step-title">누가 배우시나요?</h2>
        <div className="button-list">
          <button 
            className="category-btn highlight" 
            onClick={() => nextStep('senior')}
            aria-label="어르신 (추천): 65세 이상 교육"
          >
            <span className="label">👴 어르신 (추천)</span>
          </button>
          <button 
            className="category-btn" 
            onClick={() => nextStep('general')}
            aria-label="일반인 및 가족 교육"
          >
            <span className="label">👥 일반 / 가족</span>
          </button>
        </div>
        <button className="back-btn" onClick={reset}>이전으로</button>
      </section>
    );
  }

  // 3단계: 교육 상세 리스트 (시니어 가야금 교실)
  if (step === 3) {
    return (
      <section className="flow-container" aria-labelledby="step3-title">
        <h2 id="step3-title" className="step-title">어르신 추천 교육</h2>
        <div className="card-list">
          <article className="edu-card">
            <div className="card-image" role="img" aria-label="가야금 연주 이미지">🎵</div>
            <div className="card-info">
              <h3>시니어 가야금 교실</h3>
              <p>매주 목요일 오후 2시 | 도서관 2층 문화홀</p>
              <button 
                className="card-select-btn" 
                onClick={() => nextStep('gayageum')}
                aria-label="시니어 가야금 교실 선택하기"
              >
                상세보기 및 예약
              </button>
            </div>
          </article>
          <article className="edu-card">
            <div className="card-image" role="img" aria-label="전통 자수 이미지">🧵</div>
            <div className="card-info">
              <h3>전통 자수 배우기</h3>
              <p>매주 화요일 오전 10시 | 별관 1층 사랑방</p>
              <button 
                className="card-select-btn" 
                disabled
                aria-label="전통 자수 배우기: 현재 마감됨"
              >
                정원 마감
              </button>
            </div>
          </article>
        </div>
        <button className="back-btn" onClick={() => setStep(2)}>이전으로</button>
      </section>
    );
  }

  // 4단계: 최종 예약 확인
  if (step === 4) {
    return (
      <section className="flow-container full-height" aria-labelledby="step4-title">
        <div className="confirm-content">
          <div className="success-icon" aria-hidden="true">✅</div>
          <h2 id="step4-title">예약 정보를 확인해 주세요</h2>
          <div className="summary-box">
            <p><strong>프로그램:</strong> 시니어 가야금 교실</p>
            <p><strong>일시:</strong> 2026년 5월 21일 (목) 14:00</p>
            <p><strong>장소:</strong> 도서관 2층 문화홀</p>
          </div>
        </div>
        <div className="sticky-confirm">
          <button 
            className="confirm-full-btn" 
            onClick={() => onComplete()}
            aria-label="예약 확정하기: 이 버튼을 누르면 예약이 완료됩니다"
          >
            예약 확정하기
          </button>
        </div>
      </section>
    );
  }

  return null;
};

export default EducationFlow;
