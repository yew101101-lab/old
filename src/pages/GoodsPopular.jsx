import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/GoodsPopular.css';

const MOCK_GOODS = [
  { id: 1, title: '고려 청자 머그컵', price: '15,000원', image: '/old/docs/goods image/imgi_31_202401170959130808100.jpg' },
  { id: 2, title: '조선 백자 달항아리 미니어처', price: '32,000원', image: '/old/docs/goods image/imgi_32_202511271926290659100.jpg' },
  { id: 3, title: '전통 문양 에코백', price: '18,000원', image: '/old/docs/goods image/imgi_33_202507181940020586100.jpg' },
  { id: 4, title: '나전칠기 손거울', price: '25,000원', image: '/old/docs/goods image/imgi_34_202407011508030999100.jpg' },
  { id: 5, title: '일월오봉도 마우스패드', price: '12,000원', image: '/old/docs/goods image/imgi_31_202401170959130808100.jpg' },
  { id: 6, title: '훈민정음 금속 책갈피', price: '8,000원', image: '/old/docs/goods image/imgi_32_202511271926290659100.jpg' },
  { id: 7, title: '박물관 시그니처 뱃지', price: '9,000원', image: '/old/docs/goods image/imgi_33_202507181940020586100.jpg' },
  { id: 8, title: '전통 단청 양우산', price: '28,000원', image: '/old/docs/goods image/imgi_34_202407011508030999100.jpg' },
];

const GoodsPopular = () => {
  const navigate = useNavigate();
  return (
    <div className="goods-popular-page">
      <h2 className="goods-page-title">박물관 굿즈</h2>
      <div className="goods-grid">
        {MOCK_GOODS.map(item => (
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
      <div className="goods-more-actions" style={{ textAlign: 'center', marginTop: '40px' }}>
        <button 
          className="btn btn-primary" 
          onClick={() => navigate('/goods/all')}
          style={{ padding: '14px 32px', fontSize: '16px' }}
        >
          전체 굿즈 보러가기
        </button>
      </div>
    </div>
  );
};

export default GoodsPopular;
