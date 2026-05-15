import React from 'react';
import { Link } from 'react-router-dom';

const FooterActions = () => {
  return (
    <nav className="footer-actions" aria-label="고객지원 메뉴">
      <ul className="footer-action-list">
        <li>
          <button className="btn btn-outline" type="button" aria-label="배송조회 및 예약확인">
            <span>배송조회 / 예약확인</span>
            <span className="arrow" aria-hidden="true">›</span>
          </button>
        </li>
        <li>
          <Link to="/faq" className="btn btn-outline" aria-label="자주 묻는 질문 페이지로 이동">
            <span>자주 묻는 질문</span>
            <span className="arrow" aria-hidden="true">›</span>
          </Link>
        </li>
        <li>
          <a href="tel:1234-5678" className="btn btn-outline" aria-label="전화로 문의하기">
            <span>전화로 문의하기</span>
            <img src="/old/docs/icon/mi_call.png" alt="" style={{width: '24px', height: '24px', opacity: 0.7}} />
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default FooterActions;
