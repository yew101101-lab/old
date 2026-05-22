import React, { useEffect, useState } from 'react';
import '../styles/RestArea.css';
import coffeeIcon from '../../public/docs/icon/lucide-lab_coffee.png';

const RestArea = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedCategory]);

  const categories = [
    {
      id: 'restaurant',
      name: '식당 (Restaurant)',
      category: '식당',
      description: '푸드코트, 한식당, 양식당 등 박물관 관람 중 든든한 식사를 제공하는 공간입니다.',
      count: '3개 지점',
      locations: '상설전시관 1층, 거울못 주변'
    },
    {
      id: 'ediya',
      name: '이디야커피 (Ediya Coffee)',
      category: '이디야커피',
      description: '야외, 버금홀, 으뜸홀 등 박물관 곳곳에서 만날 수 있는 이디야커피 매장입니다.',
      count: '5개 지점',
      locations: '야외, 버금홀, 으뜸홀, 사유공간 등'
    },
    {
      id: 'twosome',
      name: '투썸플레이스 (Twosome Place)',
      category: '투썸플레이스',
      description: '넓은 매장에서 편안하게 디저트와 프리미엄 커피를 즐길 수 있는 카페 공간입니다.',
      count: '1개 지점',
      locations: '서문 입구 (편의점 우측)'
    },
    {
      id: 'store',
      name: '편의점 (Store)',
      category: '편의점',
      description: '간단한 음료와 간식, 관람에 필요한 생필품을 신속하게 구매할 수 있는 편의점입니다.',
      count: '1개 지점',
      locations: '야외 부속 A동 (나들길 입구)'
    }
  ];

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
      name: '이디야커피 (야외카페점)',
      category: '카페',
      location: '국립중앙박물관 야외',
      phone: '02-6263-2700',
      hours: [
        '9:30 ~ 17:15 (월, 화, 목, 금, 일, 공휴일)',
        '9:30 ~ 20:15 (수, 토)',
      ],
      notice: '※ 폐점 15분 전까지 주문 가능'
    },
    {
      id: 7,
      name: '이디야커피 (으뜸홀카페점)',
      category: '카페',
      location: '국립중앙박물관 으뜸홀 2층',
      phone: '02-6263-2702',
      hours: [
        '9:30 ~ 17:15 (월, 화, 목, 금, 일, 공휴일)',
        '9:30 ~ 20:15 (수, 토)',
      ],
      notice: '※ 매장 내 취식 공간 이용 가능, 테이크아웃 불가'
    },
    {
      id: 8,
      name: '이디야커피 (버금홀카페점)',
      category: '카페',
      location: '국립중앙박물관 서관 문화상품점 옆',
      phone: '02-6263-2701',
      hours: [
        '9:30 ~ 17:15 (월, 화, 목, 금, 일, 공휴일)',
        '9:30 ~ 20:15 (수, 토)',
      ],
      notice: '※ 테이크아웃 전문점 (좌석 없음)'
    },
    {
      id: 9,
      name: '이디야커피 (사유공간찻집점)',
      category: '카페',
      location: '국립중앙박물관 상설전시관 3층 동쪽',
      phone: '02-6263-2704',
      hours: [
        '9:30 ~ 16:45 (매일 동일)',
      ],
      notice: '※ 매장 내 취식 공간 이용 가능, 테이크아웃 불가'
    },
    {
      id: 10,
      name: '이디야커피 (용카페점)',
      category: '카페',
      location: '국립중앙박물관 극장 \'용\' 로비',
      phone: '02-6263-2703',
      hours: [
        '9:30 ~ 17:30 (화, 목, 금, 토, 일)',
        '12:00 ~ 20:30 (수)',
      ],
      notice: '※ 월요일 휴점, 테이크아웃 전문점'
    },
    {
      id: 6,
      name: 'CU 국립중앙박물관점',
      category: '편의점',
      location: '국립중앙박물관 야외 부속 A동 (박물관 나들길 입구)',
      phone: '02-797-1444',
      hours: [
        '08:00 ~ 21:00 (매일 동일)',
      ],
      notice: '※ 간단한 스낵, 음료 및 관람 생필품 구매 가능'
    }
  ];

  return (
    <div className="rest-page">
      <header className="rest-header">
        <h1 className="rest-title">쉬어가기</h1>
        <p className="rest-subtitle">관람 후 편안한 휴식을 취할 수 있는 식음료 시설을 안내해 드립니다.</p>
      </header>

      <section className="rest-facilities-section">
        <div className="facilities-grid four-cards">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className={`facility-card clickable category-card-${cat.id}`}
              onClick={() => setSelectedCategory(cat.category)}
            >
              <div className="facility-card-header">
                <span className={`facility-category category-${cat.id}`}>
                  {cat.category}
                </span>
                <h3 className="facility-name">{cat.name}</h3>
              </div>
              <div className="facility-card-body">
                <p className="category-desc">{cat.description}</p>
                <div className="category-meta-info">
                  <div className="info-row">
                    <span className="info-label">주요 위치</span>
                    <span className="info-value">{cat.locations}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">운영 지점</span>
                    <span className="info-value count-value">{cat.count}</span>
                  </div>
                </div>
                <div className="card-footer">
                  <span className="view-detail-text">전체 지점 목록 보기</span>
                  <span className="arrow-icon">➜</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedCategory && (
        <div className="facility-modal-overlay" onClick={() => setSelectedCategory(null)}>
          <div className="facility-modal-content category-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedCategory(null)}>
              &times;
            </button>
            <div className="modal-header">
              <h2 className="modal-title">
                <span className={`facility-category category-${
                  selectedCategory === '식당' ? 'restaurant' : 
                  selectedCategory === '이디야커피' ? 'ediya' : 
                  selectedCategory === '투썸플레이스' ? 'twosome' : 'store'
                }`}>
                  {selectedCategory}
                </span>{' '}
                전체 지점 안내
              </h2>
            </div>
            <div className="modal-body category-modal-body">
              {facilities
                .filter((f) => {
                  if (selectedCategory === '이디야커피') return f.name.includes('이디야');
                  if (selectedCategory === '투썸플레이스') return f.name.includes('투썸');
                  return f.category === selectedCategory;
                })
                .map((facility) => (
                  <div key={facility.id} className="modal-facility-item">
                    <h3 className="modal-facility-name">{facility.name}</h3>
                    <div className="modal-facility-details">
                      <div className="modal-info-row">
                        <span className="modal-info-label">위치</span>
                        <span className="modal-info-value">{facility.location}</span>
                      </div>
                      <div className="modal-info-row">
                        <span className="modal-info-label">전화번호</span>
                        <span className="modal-info-value tel">{facility.phone}</span>
                      </div>
                      <div className="modal-info-row">
                        <span className="modal-info-label">운영시간</span>
                        <div className="modal-info-value modal-hours-list">
                          {facility.hours.map((time, idx) => (
                            <p key={idx}>{time}</p>
                          ))}
                          {facility.notice && <p className="modal-notice-text">{facility.notice}</p>}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RestArea;
