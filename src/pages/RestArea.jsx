import React, { useEffect } from 'react';
import '../styles/RestArea.css';
import coffeeIcon from '../../public/docs/icon/lucide-lab_coffee.png';

const RestArea = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const facilities = [
    {
      id: 1,
      name: '푸드코트 (Food Court)',
      category: '식당',
      location: '국립중앙박물관 전시관 1층 상품관1 왼편',
      phone: '02-792-7308',
      hours: [
        '9:30 ~ 17:30 (월, 화, 목, 금, 일, 공휴일)',
        '10:00 ~ 20:00 (수, 토)',
      ],
      notice: '※ 마감 40분 전까지 주문 가능'
    },
    {
      id: 2,
      name: '경천사탑 식당 by두레',
      category: '식당',
      location: '국립중앙박물관 상설전시관 1층',
      phone: '02-790-2919',
      hours: [
        '아침식사 9:30 ~ 11:00 (10:30까지 아침 메뉴만 주문 가능)',
        '11:00 ~ 17:30 (월, 화, 목, 금, 일, 공휴일) ※ 라스트오더 16:30',
        '11:00 ~ 20:30 (수, 토) ※ 라스트오더 19:30',
      ],
      notice: ''
    },
    {
      id: 3,
      name: '거울못 식당',
      category: '식당',
      location: '국립중앙박물관 거울못 주변',
      phone: '02-790-7307',
      hours: [
        '중식 11:30 ~ 15:00',
        '석식 17:30 ~ 21:00',
      ],
      notice: '※ 계절 및 운영 상황에 따라 변동될 수 있습니다.'
    },
    {
      id: 4,
      name: '투썸플레이스 (A Twosome Place)',
      category: '카페',
      location: '국립중앙박물관 서문 입구 (편의점 오른편)',
      phone: '02-798-6976',
      hours: [
        '9:30 ~ 17:30 (월, 화, 목, 금, 일, 공휴일)',
        '9:30 ~ 19:30 (수, 토)',
      ],
      notice: '※ 마감시간 임박 시 일부 메뉴 조기마감 될 수 있음'
    },
    {
      id: 5,
      name: '이디야커피 (Ediya Coffee)',
      category: '카페',
      location: '야외, 버금홀, 으뜸홀, 사유공간, 극장 용 등 다수 입점',
      phone: '각 지점별 상이',
      hours: [
        '박물관 개장 시간에 맞춰 탄력적 운영',
      ],
      notice: '※ 자세한 위치 및 운영시간은 박물관 안내데스크 참조'
    },
    {
      id: 6,
      name: '국립중앙박물관 편의점 CU',
      category: '편의점',
      location: '국립중앙박물관 서문 입구 및 관내',
      phone: '-',
      hours: [
        '박물관 운영시간과 동일하게 운영',
      ],
      notice: '※ 간단한 스낵 및 음료 구매 가능'
    }
  ];

  return (
    <div className="rest-page">
      <header className="rest-header">
        <h1 className="rest-title">쉬어가기</h1>
        <p className="rest-subtitle">관람 후 편안한 휴식을 취할 수 있는 식음료 시설을 안내해 드립니다.</p>
      </header>

      <section className="rest-facilities-section">
        <div className="facilities-grid">
          {facilities.map((facility) => (
            <div key={facility.id} className="facility-card">
              <div className="facility-card-header">
                <span className={`facility-category category-${facility.category === '식당' ? 'restaurant' : facility.category === '카페' ? 'cafe' : 'store'}`}>
                  {facility.category}
                </span>
                <h3 className="facility-name">{facility.name}</h3>
              </div>
              <div className="facility-card-body">
                <div className="info-row">
                  <span className="info-label">위치</span>
                  <span className="info-value">{facility.location}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">전화번호</span>
                  <span className="info-value tel">{facility.phone}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">운영시간</span>
                  <div className="info-value hours-list">
                    {facility.hours.map((time, idx) => (
                      <p key={idx}>{time}</p>
                    ))}
                    {facility.notice && <p className="notice-text">{facility.notice}</p>}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default RestArea;
