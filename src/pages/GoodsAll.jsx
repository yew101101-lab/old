import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/GoodsPopular.css'; // 같은 그리드 스타일 재사용

export const MOCK_GOODS_ALL = [
  { id: 1, title: '고려 청자 머그컵', price: '15,000원', image: '/old/docs/goods image/imgi_31_202401170959130808100.jpg' },
  { id: 2, title: '조선 백자 달항아리 미니어처', price: '32,000원', image: '/old/docs/goods image/imgi_32_202511271926290659100.jpg' },
  { id: 3, title: '전통 문양 에코백', price: '18,000원', image: '/old/docs/goods image/imgi_33_202507181940020586100.jpg' },
  { id: 4, title: '나전칠기 손거울', price: '25,000원', image: '/old/docs/goods image/imgi_34_202407011508030999100.jpg' },
  { id: 5, title: '일월오봉도 마우스패드', price: '12,000원', image: '/old/docs/goods image/imgi_35_202503271838270130100.jpg' },
  { id: 6, title: '훈민정음 금속 책갈피', price: '8,000원', image: '/old/docs/goods image/imgi_36_202411211546560326100.jpg' },
  { id: 7, title: '박물관 시그니처 뱃지', price: '9,000원', image: '/old/docs/goods image/imgi_37_202601281740270409100.jpg' },
  { id: 8, title: '전통 단청 양우산', price: '28,000원', image: '/old/docs/goods image/imgi_38_202512011418430365100.jpg' },
  { id: 9, title: '금동대향로 축소 모형', price: '45,000원', image: '/old/docs/goods image/imgi_39_202602041546380881100.jpg' },
  { id: 10, title: '자개 보석함', price: '55,000원', image: '/old/docs/goods image/imgi_40_202408161552210680100.jpg' },
  { id: 11, title: '수막새 마그넷', price: '6,000원', image: '/old/docs/goods image/imgi_41_202511181450500832100.jpg' },
  { id: 12, title: '전통매듭 노리개', price: '14,000원', image: '/old/docs/goods image/imgi_42_202602051834330458100.jpg' }
];

const GoodsAll = () => {
  const navigate = useNavigate();

  // 인기 굿즈 (상위 4개)
  const popularGoods = MOCK_GOODS_ALL.slice(0, 4);
  // 신상품 (최근 4개 - 임의로 끝에서 4개)
  const newGoods = MOCK_GOODS_ALL.slice(-4);

  return (
    <div className="goods-popular-page">
      <h2 className="goods-page-title">전체 굿즈</h2>

      {/* 인기 굿즈 섹션 */}
      <section className="goods-horizontal-section">
        <h3 className="goods-section-subtitle">🔥 인기 굿즈</h3>
        <div className="goods-horizontal-scroll">
          {popularGoods.map(item => (
            <article 
              key={`pop-${item.id}`} 
              className="goods-card"
              onClick={() => navigate(`/goods/${item.id}`)}
            >
              <div className="goods-card-image-wrap">
                <img src={item.image} alt={item.title} className="goods-card-image" />
              </div>
              <div className="goods-card-info">
                <h3 className="goods-card-title">{item.title}</h3>
                <p className="goods-card-price">{item.price}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 신상품 섹션 */}
      <section className="goods-horizontal-section">
        <h3 className="goods-section-subtitle">✨ 새로 나온 굿즈</h3>
        <div className="goods-horizontal-scroll">
          {newGoods.map(item => (
            <article 
              key={`new-${item.id}`} 
              className="goods-card"
              onClick={() => navigate(`/goods/${item.id}`)}
            >
              <div className="goods-card-image-wrap">
                <img src={item.image} alt={item.title} className="goods-card-image" />
              </div>
              <div className="goods-card-info">
                <h3 className="goods-card-title">{item.title}</h3>
                <p className="goods-card-price">{item.price}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 전체 상품 섹션 */}
      <section>
        <h3 className="goods-section-subtitle">🛍️ 전체 보기</h3>
        <div className="goods-grid">
          {MOCK_GOODS_ALL.map(item => (
            <article 
              key={item.id} 
              className="goods-card"
              onClick={() => navigate(`/goods/${item.id}`)}
            >
              <div className="goods-card-image-wrap">
                <img src={item.image} alt={item.title} className="goods-card-image" />
              </div>
              <div className="goods-card-info">
                <h3 className="goods-card-title">{item.title}</h3>
                <p className="goods-card-price">{item.price}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default GoodsAll;
