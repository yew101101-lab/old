import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <h2 className="footer-logo-text">국립박물관문화재단</h2>
            <p className="footer-slogan">문화유산의 새로운 가치를 창조하고 널리 전파합니다.</p>
          </div>
          <div className="footer-links-group">
            <div className="footer-links-col">
              <h4>재단안내</h4>
              <ul>
                <li><Link to="/directions">오시는 길</Link></li>
                <li><Link to="/rental">대관 안내</Link></li>
              </ul>
            </div>
            <div className="footer-links-col">
              <h4>고객지원</h4>
              <ul>
                <li><Link to="/faq">자주 묻는 질문 (FAQ)</Link></li>
                <li><a href="#none">문의하기</a></li>
              </ul>
            </div>
            <div className="footer-links-col">
              <h4>이용약관</h4>
              <ul>
                <li><a href="#none" className="policy-link">개인정보처리방침</a></li>
                <li><a href="#none">이용약관</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <div className="footer-info-details">
            <p className="info-item">
              <span>주소</span> 서울특별시 용산구 서빙고로 137 국립중앙박물관 교육관 2층
            </p>
            <div className="info-row">
              <p className="info-item"><span>대표전화</span> 1544-5955</p>
              <p className="info-item"><span>팩스</span> 02-749-2169</p>
              <p className="info-item"><span>사업자등록번호</span> 106-82-14023</p>
            </div>
          </div>
          <div className="footer-copyright">
            <p>&copy; {new Date().getFullYear()} 국립박물관문화재단. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
