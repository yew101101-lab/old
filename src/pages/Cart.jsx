import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import '../styles/Cart.css';

const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, totalPrice, updateQuantity, removeFromCart } = useCart();

  // 장바구니가 비어있는 경우
  if (cartItems.length === 0) {
    return (
      <div className="cart-page cart-empty">
        <div className="cart-empty-content">
          <span className="empty-icon">
            <img src="/docs/icon/mdi_cart.png" alt="" className="empty-cart-img" />
          </span>
          <h1 className="cart-title">장바구니가 비어 있습니다.</h1>
          <p>국립박물관의 소중한 선물을 담아보세요.</p>
          <button className="btn-shop-now" onClick={() => navigate('/')}>
            상품 보러 가기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <button className="btn-back" onClick={() => navigate(-1)} aria-label="뒤로 가기">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="header-icon-img">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <h1 className="cart-title">장바구니</h1>
        <div style={{width: '44px'}}></div> {/* 밸런스 유지용 */}
      </div>

      <div className="cart-list">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-image">
              <img src={item.image || item.src} alt={item.title} />
            </div>
            <div className="cart-item-info">
              <h3 className="cart-item-title">{item.title}</h3>
              <p className="cart-item-price">{item.price}</p>
              
              <div className="cart-item-controls">
                <div className="quantity-stepper">
                  <button onClick={() => updateQuantity(item.id, -1)} aria-label="수량 감소">−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} aria-label="수량 증가">+</button>
                </div>
                <button className="btn-remove" onClick={() => removeFromCart(item.id)}>삭제</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary-sticky">
        <div className="summary-info">
          <div className="summary-row">
            <span>주문 금액</span>
            <span>{totalPrice.toLocaleString()}원</span>
          </div>
          <div className="summary-row">
            <span>배송비</span>
            <span>{totalPrice >= 30000 ? '무료' : '3,000원'}</span>
          </div>
          <div className="summary-row total">
            <span>총 결제 금액</span>
            <span className="total-price">
              {(totalPrice + (totalPrice >= 30000 ? 0 : 3000)).toLocaleString()}원
            </span>
          </div>
        </div>
        <button className="btn-checkout" onClick={() => alert('결제 페이지로 이동합니다.')}>
          {(totalPrice + (totalPrice >= 30000 ? 0 : 3000)).toLocaleString()}원 결제하기
        </button>
      </div>
    </div>
  );
};

export default Cart;
