import React, { useState, useEffect } from 'react';
import '../styles/FAQ.css';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const faqData = [
    {
      question: '어떻게 찾아가면 되나요?',
      answer: '자세한 사항은 메인 페이지의 "오시는길" 안내를 확인하시거나, 국립박물관문화재단 홈페이지 "이용안내 〉 기관약도" 에서 확인 가능합니다.'
    },
    {
      question: '주차시설 정보와 이용요금이 궁금합니다.',
      answer: '자세한 사항은 국립박물관문화재단 홈페이지 "이용안내〉교통 및 주차안내" 에서 확인 가능합니다.'
    },
    {
      question: '개인정보를 변경하고 싶습니다.',
      answer: '개인정보 변경은 국립박물관문화재단 홈페이지 "로그인 〉 마이페이지 〉 회원정보관리"에서 직접 수정할 수 있습니다.'
    },
    {
      question: '회원 가입 혜택이 궁금합니다.',
      answer: '국립박물관문화재단은 무료회원제를 운영하며, 다양한 할인혜택과 함께 특별한 정보와 이벤트 초청등의 서비스를 제공합니다.\n\n(통합 회원 특별혜택)\n1. 극장 용 기획공연 10~30% 할인\n2. 프리뷰 공연 및 이벤트 초청\n3. 온라인 뮤지엄샵 할인쿠폰 증정\n4. 정기간행물 발송 (웹 메일, 소식지)'
    },
    {
      question: '회원 가입/탈퇴하고 싶습니다.',
      answer: '회원가입/탈퇴는 홈페이지에서 직접 진행할 수 있습니다.\n\n(회원가입) 홈페이지 오른쪽 상단 〉 회원가입\n(회원탈퇴) 홈페이지 로그인 〉 마이페이지 〉 회원탈퇴\n\n※ 유의사항\n1. 탈퇴 후, 동일한 ID로 재가입 할 수 없습니다.\n2. 탈퇴 전 ID로 작성한 비공개 글 및 구매 상품의 거래정보 등은 재가입해도 볼 수 없습니다.'
    },
    {
      question: '국립박물관문화재단 뉴스레터(소식지)가 오기 시작했는데, 이유가 무엇인가요?',
      answer: '회원가입시 \'선택적인 개인정보 수집·이용에 대한 동의(선택)\'에 동의하셨을 경우 뉴스레터가 자동으로 발송됩니다. 수신거부를 원하시면 메일 하단의 \'수신거부\'를 클릭하여 양식을 제출해주시면 됩니다.'
    },
    {
      question: '국립박물관문화재단 뉴스레터(소식지) 구독을 해지하고 싶습니다.',
      answer: '뉴스레터(소식지) 구독 해지는 발송된 뉴스레터 하단의 \'수신거부\'를 클릭하여 양식을 제출하시면 가능합니다.'
    },
    {
      question: '국립박물관문화재단 뉴스레터(소식지)를 구독하고 싶습니다.',
      answer: '국립박물관문화재단 뉴스레터는 매월 1회 전송되며, 국립박물관문화재단 홈페이지 "소식 > 소식지"에서 구독신청을 할 수 있습니다.'
    },
    {
      question: '국립박물관문화재단 클래식 폰트를 사용하고 싶습니다.',
      answer: '국립박물관문화재단 클래식 서체는 개인 및 기업 사용자를 포함한 모든 사용자에게 무료로 제공되며 자유롭게 배포하실 수 있습니다. 단, 글꼴 자체를 유료로 판매하는 것은 금지하며 재단의 허락 없이 수정할 수 없습니다.'
    }
  ];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-page">
      <header className="faq-header">
        <h1 className="faq-title">자주하는 질문 (FAQ)</h1>
        <p className="faq-subtitle">고객님들께서 자주 문의하시는 내용을 모았습니다.</p>
      </header>

      <section className="faq-content">
        <div className="faq-list">
          {faqData.map((item, index) => (
            <div 
              key={index} 
              className={`faq-item ${activeIndex === index ? 'active' : ''}`}
            >
              <div 
                className="faq-question" 
                onClick={() => toggleAccordion(index)}
              >
                <span className="q-mark">Q</span>
                <h3>{item.question}</h3>
                <span className="toggle-icon">{activeIndex === index ? '−' : '+'}</span>
              </div>
              
              <div 
                className="faq-answer-wrapper"
                style={{ height: activeIndex === index ? 'auto' : '0px' }}
              >
                <div className="faq-answer">
                  <span className="a-mark">A</span>
                  <div className="answer-text">
                    {item.answer.split('\n').map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default FAQ;
