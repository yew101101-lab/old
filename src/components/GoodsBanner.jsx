import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { MOCK_GOODS_ALL } from '../pages/GoodsAll';

const SLIDES = [
  [
    { id: 1, src: '/old/docs/goods image/imgi_31_202401170959130808100.jpg' },
    { id: 2, src: '/old/docs/goods image/imgi_32_202511271926290659100.jpg' },
    { id: 3, src: '/old/docs/goods image/imgi_33_202507181940020586100.jpg' },
    { id: 4, src: '/old/docs/goods image/imgi_34_202407011508030999100.jpg' }
  ],
  [
    { id: 5, src: '/old/docs/goods image/imgi_35_202503271838270130100.jpg' },
    { id: 6, src: '/old/docs/goods image/imgi_36_202411211546560326100.jpg' },
    { id: 7, src: '/old/docs/goods image/imgi_37_202601281740270409100.jpg' },
    { id: 8, src: '/old/docs/goods image/imgi_38_202512011418430365100.jpg' }
  ],
  [
    { id: 9, src: '/old/docs/goods image/imgi_39_202602041546380881100.jpg' },
    { id: 10, src: '/old/docs/goods image/imgi_40_202408161552210680100.jpg' },
    { id: 11, src: '/old/docs/goods image/imgi_41_202511181450500832100.jpg' },
    { id: 12, src: '/old/docs/goods image/imgi_42_202602051834330458100.jpg' }
  ]
];

const GoodsBanner = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef(null);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNavigate = (path) => {
    navigate(path);
  };

  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = (e, slideItem) => {
    e.stopPropagation(); 
    // MOCK_GOODS_ALL에서 전체 상품 정보를 찾아옵니다.
    const fullItem = MOCK_GOODS_ALL.find(g => g.id === slideItem.id);
    if (fullItem) {
      addToCart(fullItem);
      setShowToast(true);
    }
  };

  // 자동 슬라이드 타이머
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 4000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  return (
    <article className="goods-banner" aria-labelledby="goods-title">
      <h3 id="goods-title" className="sr-only">추천 굿즈 배너</h3>

      {/* 장바구니 알림 팝업 오버레이 */}
      {showToast && (
        <div className="cart-popup-overlay" onClick={() => setShowToast(false)}>
          <div className="cart-popup-content" onClick={(e) => e.stopPropagation()}>
            <span className="cart-popup-icon">
              <img src="/docs/icon/mdi_cart.png" alt="" style={{width: '60px', height: '60px'}} />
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

      <div className="goods-slider-container">
        {/* 슬라이드 뷰포트 */}
        <div className="goods-slider-viewport">
          <div 
            className="goods-slider-track"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {SLIDES.map((slideGroup, slideIndex) => (
              <div className="goods-image-grid slide-page" key={slideIndex}>
                {slideGroup.map((item) => (
                  <div 
                    key={item.id} 
                    className="grid-item" 
                    onClick={() => handleNavigate(`/goods/${item.id}`)} 
                    style={{position: 'relative', cursor: 'pointer'}}
                  >
                    <img src={item.src} alt={`굿즈 ${item.id}`} />
                    <button 
                      className="quick-cart-btn" 
                      onClick={(e) => handleAddToCart(e, item)}
                      aria-label="장바구니 담기"
                    >
                      <img src="/old/docs/icon/mdi_cart.png" alt="" style={{width: '24px', height: '24px'}} />
                    </button>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 슬라이드 컨트롤러 */}
        <div className="goods-slider-controls">
          {/* 슬라이드 인디케이터 */}
          <div className="slider-indicators">
            {SLIDES.map((_, idx) => (
              <span 
                key={idx} 
                className={`indicator-dot ${currentSlide === idx ? 'active' : ''}`}
                onClick={() => setCurrentSlide(idx)}
              />
            ))}
          </div>

          <div className="slider-buttons-group">
            <button className="slider-btn" onClick={prevSlide} aria-label="이전 슬라이드">
              &lt;
            </button>
            
            <button className="slider-btn-play" onClick={() => setIsPlaying(!isPlaying)} aria-label={isPlaying ? '일시정지' : '재생'}>
              {isPlaying ? '⏸' : '▶'}
            </button>

            <button className="slider-btn" onClick={nextSlide} aria-label="다음 슬라이드">
              &gt;
            </button>
          </div>
        </div>
      </div>

      <div className="banner-actions goods-banner-actions" style={{marginTop: '20px'}}>
        <button
          className="btn btn-primary"
          type="button"
          onClick={() => navigate('/goods/popular')}
          aria-label="인기 굿즈 보러가기"
        >
          인기 굿즈 보러가기
        </button>
        <button
          className="btn btn-primary"
          type="button"
          onClick={() => navigate('/goods/all')}
          aria-label="전체 굿즈 보러가기"
        >
          전체 굿즈 보러가기
        </button>
      </div>
    </article>
  );
};

export default GoodsBanner;