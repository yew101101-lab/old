import React, { useEffect } from 'react';
import '../styles/Directions.css';
import mapImg from '../../public/docs/image/imgi_13_20250703091016_gudzansi.png';
import mapPinIcon from '../../public/docs/icon/bx_map.png';
import callIcon from '../../public/docs/icon/mi_call.png';
import subwayIcon from '../../public/docs/icon/ri_subway-line.png';
import busIcon from '../../public/docs/icon/boxicons_bus.png';
import carIcon from '../../public/docs/icon/boxicons_car.png';

const Directions = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="directions-page">
      <header className="directions-header">
        <h1 className="directions-title">오시는 길</h1>
        <p className="directions-subtitle">국립박물관문화재단으로 오시는 길을 안내해 드립니다.</p>
      </header>

      <section className="directions-map-section">
        <div className="map-container">
          <img src={mapImg} alt="국립박물관문화재단 약도" className="map-image" />
        </div>
        <div className="address-info">
          <div className="info-card">
            <div className="info-icon-wrapper">
              <img src={mapPinIcon} alt="주소 아이콘" className="info-icon" />
            </div>
            <div className="info-content">
              <span className="info-label">주소</span>
              <span className="info-value">서울특별시 용산구 서빙고로 137 (용산동 6가 168-6)</span>
            </div>
          </div>
          <div className="info-card">
            <div className="info-icon-wrapper">
              <img src={callIcon} alt="대표전화 아이콘" className="info-icon" />
            </div>
            <div className="info-content">
              <span className="info-label">대표전화</span>
              <span className="info-value highlight">1544-5955</span>
            </div>
          </div>
        </div>
      </section>

      <section className="transport-section">
        <div className="transport-item">
          <div className="transport-header">
            <span className="transport-icon">
              <img src={subwayIcon} alt="지하철" />
            </span>
            <h2>지하철 이용 시</h2>
          </div>
          <div className="transport-content">
            <p><strong>4호선 / 경의중앙선</strong></p>
            <ul>
              <li>이촌(국립중앙박물관)역 하차</li>
              <li>2번 출구 방향 <strong>박물관 나들길(지하보도)</strong> 이용</li>
            </ul>
            <div className="info-box">
              <p className="box-title">[박물관 나들길 개방시간]</p>
              <ul>
                <li>월, 화, 목, 금요일: 07:00 ~ 19:00</li>
                <li>수, 토요일(야간 개장일): 07:00 ~ 22:00</li>
                <li>일요일: 07:00 ~ 20:00</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="transport-item">
          <div className="transport-header">
            <span className="transport-icon">
              <img src={busIcon} alt="버스" />
            </span>
            <h2>버스 이용 시</h2>
          </div>
          <div className="transport-content">
            <p><strong>400번, 502번</strong></p>
            <ul>
              <li>‘국립중앙박물관·용산가족공원’ 정류장 하차</li>
            </ul>
          </div>
        </div>

        <div className="transport-item">
          <div className="transport-header">
            <span className="transport-icon">
              <img src={carIcon} alt="자가용" />
            </span>
            <h2>자가용 이용 시</h2>
          </div>
          <div className="transport-content">
            <ul>
              <li><strong>이태원 방면:</strong> 반포대교 진입 전 용산가족공원 방면 우회전 후 300m 직진</li>
              <li><strong>반포대교 방면:</strong> 첫 삼거리(한강중교앞 교차로) 용산가족공원 방면 좌회전 후 300m 직진</li>
              <li><strong>용산역 방면:</strong> 용산가족공원 방향으로 직진 후 이촌역에서 좌회전</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Directions;
