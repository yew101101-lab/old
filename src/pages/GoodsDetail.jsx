import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import '../styles/GoodsDetail.css';

import { MOCK_GOODS_ALL } from './GoodsAll';
import cartIcon from '../../public/docs/icon/mdi_cart.png';

const GoodsDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [goods, setGoods] = useState(null);

  const { addToCart } = useCart();
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const item = MOCK_GOODS_ALL.find(g => g.id === parseInt(id));
    if (item) {
      setGoods({
        ...item,
        delivery: '30,000원 미만 3,000원 (30,000원 이상 무료배송)',
        size: '상품 : 71x71x61mm\n패키지 : 약 115x180x80mm',
        material: '본품:실리콘, 고리:합금\n비즈:플라스틱, 태슬:인견',
        description: '국립박물관의 아름다운 유물을 모티브로 제작된 특별한 굿즈입니다. 일상 속에서 우리 문화유산의 가치를 느껴보세요.'
      });
    }
  }, [id]);

  if (!goods) {
    return (
      <div className="goods-detail-loading">
        상품 정보를 불러오는 중입니다...
        <br/><br/>
        <button onClick={() => navigate(-1)} className="btn btn-outline">뒤로가기</button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(goods); // 상품 정보를 인자로 전달
    setShowToast(true);
  };

  return (
    <div className="goods-detail-page">
      {/* 장바구니 알림 팝업 오버레이 */}
      {showToast && (
        <div className="cart-popup-overlay" onClick={() => setShowToast(false)}>
          <div className="cart-popup-content" onClick={(e) => e.stopPropagation()}>
            <span className="cart-popup-icon">
              <img src={cartIcon} alt="" style={{width: '60px', height: '60px'}} />
            </span>
            <h4>장바구니 담기 완료</h4>
            <p>선택하신 상품이 장바구니에 정상적으로 담겼습니다. 지금 확인하시겠습니까?</p>
            <div className="cart-popup-buttons">
              <button className="btn-go-cart" onClick={() => navigate('/cart')}>장바구니 확인하기</button>
              <button className="btn-continue" onClick={() => setShowToast(false)}>계속 쇼핑하기</button>
            </div>
          </div>
        </div>
      )}
      <div className="goods-detail-image-area">
        <img src={goods.image} alt={goods.title} className="goods-detail-main-img" />
      </div>

      <div className="goods-detail-content">
        <h2 className="goods-detail-title">{goods.title}</h2>
        <p className="goods-detail-price">{goods.price}</p>
        
        <div className="goods-detail-info-list">
          <dl>
            <dt>배송비</dt>
            <dd>{goods.delivery}</dd>
          </dl>
          <dl>
            <dt>상품크기</dt>
            <dd className="pre-line">{goods.size}</dd>
          </dl>
          <dl>
            <dt>소재</dt>
            <dd className="pre-line">{goods.material}</dd>
          </dl>
        </div>

        <div className="goods-detail-description">
          <h3>굿즈 상세</h3>
          <p>{goods.description}</p>
        </div>
      </div>

      <div className="goods-detail-bottom-bar">
        <button className="btn-buy-now" onClick={handleAddToCart}>
          장바구니 담기
        </button>
      </div>
    </div>
  );
};

export default GoodsDetail;
