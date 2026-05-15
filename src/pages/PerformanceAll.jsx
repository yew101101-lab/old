import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/PerformanceAll.css';

export const MOCK_PERFORMANCES = [
  {
    id: 1,
    title: '2026년 극장 용 멤버십 안내',
    date: '2026.04.01 (수) - 2026.04.30 (목)',
    cast: '출연진',
    price: '10,000원',
    location: '국립중앙박물관 극장 용',
    image: '/old/docs/image/imgi_19_F20260331144042486100.jpg'
  },
  {
    id: 2,
    title: '가족 뮤지컬 <호랑이와 곶감>',
    date: '2026.05.05 (화) - 2026.05.15 (금)',
    cast: '극단 아리랑',
    price: '15,000원',
    location: '어린이박물관 야외마당',
    image: '/old/docs/image/imgi_16_F20260409131127619100.jpg'
  },
  {
    id: 3,
    title: '박물관문화향연 <아트위캔>',
    date: '2026.04.25 (토) - 2026.04.25 (토)',
    cast: '아트위캔',
    price: '무료',
    location: '국립중앙박물관 대강당',
    image: '/old/docs/image/imgi_15_F20260409131301833100.jpg'
  },
  {
    id: 4,
    title: '기획공연 <위대한 유산>',
    date: '2026.05.01 (금) - 2026.05.15 (금)',
    cast: '국립국악관현악단',
    price: '30,000원',
    location: '국립중앙박물관 극장 용',
    image: '/old/docs/image/imgi_17_F20260403205231560100.jpg'
  }
];

const PerformanceAll = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="perf-all-page">
      <h2 className="perf-page-title">진행중인 공연</h2>
      
      <div className="perf-list">
        {MOCK_PERFORMANCES.map(perf => (
          <article 
            key={perf.id} 
            className="perf-card"
            onClick={() => navigate(`/performance/${perf.id}`)}
          >
            <div className="perf-card-image-wrap">
              <img src={perf.image} alt={perf.title} className="perf-card-image" />
            </div>
            <div className="perf-card-info">
              <h3 className="perf-card-title">{perf.title}</h3>
              <p className="perf-card-detail">{perf.date}</p>
              <p className="perf-card-detail">출연: {perf.cast}</p>
              <p className="perf-card-price">{perf.price}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default PerformanceAll;
