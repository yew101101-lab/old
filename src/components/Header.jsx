import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

import logoImg from '../../docs/image/imgi_1_logo.png';
import searchIcon from '../../public/docs/icon/mingcute_search-line.png';
import cartIcon from '../../public/docs/icon/mdi_cart.png';

const Header = () => {
  const { cartCount } = useCart();

  return (
    <header className="header" role="banner">
      <div className="logo-container">
        <Link to="/" aria-label="국립박물관문화재단 홈으로 이동">
          <img
            src={logoImg}
            alt="국립박물관문화재단"
            className="logo"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextSibling.style.display = 'flex';
            }}
          />
          <span
            className="logo-text"
            style={{ display: 'none' }}
            aria-hidden="true"
          >
            국립박물관문화재단
          </span>
        </Link>
      </div>

      <nav className="icon-group" aria-label="상단 메뉴">
        <button aria-label="검색창 열기" className="icon-button" type="button">
          <img src={searchIcon} alt="" className="header-icon-img" />
        </button>

        <Link to="/cart" aria-label="장바구니 확인" className="icon-button" style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img src={cartIcon} alt="" className="header-icon-img" />
          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </Link>

        <button aria-label="전체 메뉴 열기" className="icon-button" type="button">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="header-icon-img">
            <path d="M3 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3 6H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </nav>
    </header>
  );
};

export default Header;
