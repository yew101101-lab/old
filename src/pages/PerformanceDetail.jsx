import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_PERFORMANCES } from './PerformanceAll';
import '../styles/PerformanceDetail.css';

const PerformanceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [performance, setPerformance] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const item = MOCK_PERFORMANCES.find(p => p.id === parseInt(id));
    if (item) {
      setPerformance({
        ...item,
        description: '국립박물관문화재단이 선사하는 최고의 공연입니다. 여러분의 많은 관람 바랍니다.'
      });
    }
  }, [id]);

  if (!performance) {
    return (
      <div className="perf-detail-loading">
        공연 정보를 불러오는 중입니다...
        <br /><br />
        <button onClick={() => navigate(-1)} className="btn btn-outline">뒤로가기</button>
      </div>
    );
  }

  return (
    <div className="perf-detail-page">
      <div className="perf-detail-image-area">
        <img src={performance.image} alt={performance.title} className="perf-detail-main-img" />
      </div>

      <div className="perf-detail-content">
        <h2 className="perf-detail-title">{performance.title}</h2>
        <p className="perf-detail-price">{performance.price}</p>
        
        <div className="perf-detail-info-list">
          <dl>
            <dt>공연일자</dt>
            <dd>{performance.date}</dd>
          </dl>
          <dl>
            <dt>장소</dt>
            <dd>{performance.location}</dd>
          </dl>
          <dl>
            <dt>출연진</dt>
            <dd>{performance.cast}</dd>
          </dl>
        </div>

        <div className="perf-detail-description">
          <h3>공연 상세</h3>
          <p>{performance.description}</p>
        </div>
      </div>

      <div className="perf-detail-bottom-bar">
        <button className="btn-buy-now" onClick={() => alert('예약 시스템으로 이동합니다.')}>
          예약하기
        </button>
      </div>
    </div>
  );
};

export default PerformanceDetail;
