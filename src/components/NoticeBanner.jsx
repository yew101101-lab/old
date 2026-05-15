import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/NoticeBanner.css';

const NoticeBanner = () => {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(null);

  const blanks = Array(5).fill(null);
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const calendarCells = [...blanks, ...days];

  // 공연 일정 상세 데이터 (시작/종료일 지정하여 연속된 선 표기)
  const eventList = [
    { id: 1, start: 5, end: 5, color: '#ff6b6b', title: '어린이날 특별공연: 신비한 마술쇼', time: '14:00 - 15:30', location: '극장 용' },
    { id: 2, start: 8, end: 12, color: '#4ecdc4', title: '기획전시 연계: 어버이날 명창 초청공연', time: '19:00 - 21:00', location: '야외 마당' },
    { id: 3, start: 15, end: 17, color: '#ffe66d', title: '특별공연: 위대한 유산, 오늘과 만나다', time: '15:00 - 16:30', location: '대강당' },
    { id: 4, start: 25, end: 25, color: '#ff6b6b', title: '아트위캔 장애인 오케스트라 연주회', time: '16:00 - 18:00', location: '극장 용' },
  ];

  // 특정 날짜에 해당하는 이벤트 찾기
  const getEventsForDay = (day) => {
    return eventList.filter(ev => day >= ev.start && day <= ev.end);
  };

  const handleDayClick = (day) => {
    const eventsForDay = getEventsForDay(day);
    // 일정이 있는 날짜만 클릭되도록(배경색 안 들어가도록)
    if (eventsForDay.length > 0) {
      setSelectedDate(day);
    }
  };

  return (
    <section className="notice-banner" aria-labelledby="notice-title">
      <h2 id="notice-title" className="section-title" style={{ marginBottom: '16px' }}>
        이달의 공연 일정 및 소식
      </h2>
      
      <article className="banner-content notice-content-wrapper">
        <div className="calendar-container" style={{ position: 'relative' }}>
          <div className="calendar-header">
            <span>&lt;</span>
            <strong>2026년 5월</strong>
            <span>&gt;</span>
          </div>
          <div className="calendar-grid">
            {['일', '월', '화', '수', '목', '금', '토'].map(day => (
              <div key={day} className="calendar-day-header">{day}</div>
            ))}
            {calendarCells.map((day, idx) => {
              const dayEvents = day ? getEventsForDay(day) : [];
              const hasEvents = dayEvents.length > 0;
              
              return (
                <div 
                  key={idx} 
                  className={`calendar-cell ${hasEvents ? 'active-day has-events' : 'empty-cell'} ${day !== null && selectedDate === day ? 'selected' : ''}`}
                  onClick={() => day && handleDayClick(day)}
                >
                  <span className="day-number">{day}</span>
                  
                  {/* 연속된 선(Bar) 형태로 이벤트 렌더링 */}
                  <div className="event-bars-container">
                    {dayEvents.map(ev => {
                      const isStart = day === ev.start;
                      const isEnd = day === ev.end;
                      return (
                        <div 
                          key={ev.id} 
                          className={`event-bar ${isStart ? 'start' : ''} ${isEnd ? 'end' : ''}`}
                          style={{ backgroundColor: ev.color }}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="calendar-legend">
            <span className="legend-item"><span className="dot" style={{background: '#ff6b6b'}}></span> 가족/어린이</span>
            <span className="legend-item"><span className="dot" style={{background: '#4ecdc4'}}></span> 기획전시</span>
            <span className="legend-item"><span className="dot" style={{background: '#ffe66d'}}></span> 특별공연</span>
          </div>

          {/* 일정 팝업 오버레이 */}
          {selectedDate && (
            <div className="calendar-event-popup">
              <div className="popup-header">
                <h3>5월 {selectedDate}일 일정</h3>
                <button className="popup-close-btn" onClick={() => setSelectedDate(null)}>✕</button>
              </div>
              <div className="popup-body">
                {getEventsForDay(selectedDate).map(ev => (
                  <div key={ev.id} className="event-details" style={{ marginBottom: '12px' }}>
                    <span className="event-tag" style={{ background: ev.color }}></span>
                    <h4 className="event-title">{ev.title}</h4>
                    <p className="event-info">
                      📅 {ev.start === ev.end ? `5월 ${ev.start}일` : `5월 ${ev.start}일 ~ 5월 ${ev.end}일`}
                    </p>
                    <p className="event-info">🕒 {ev.time}</p>
                    <p className="event-info">📍 {ev.location}</p>
                    <button className="btn btn-primary" style={{ marginTop: '16px', width: '100%' }}>예매하기</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="notice-text-section">
          <ul className="notice-preview-list">
            <li style={{ fontSize: '16px' }}><span className="notice-badge notice">공지</span> 2026 박물관 문화향연 안내</li>
            <li style={{ fontSize: '16px' }}><span className="notice-badge event">이벤트</span> 재단 공식 블로그 오픈 기념 이벤트</li>
            <li style={{ fontSize: '16px' }}><span className="notice-badge news">소식</span> 극장 용 2026년 하반기 대관 신청 안내</li>
            <li style={{ fontSize: '16px' }}><span className="notice-badge news">소식</span> 어린이박물관 주말 체험프로그램 예약 안내</li>
          </ul>
        </div>
      </article>
      
      <div className="banner-actions" style={{ marginTop: '20px' }}>
        <button className="btn btn-primary btn-full" type="button" aria-label="안내사항 전체보기">
          안내사항 전체보기
        </button>
      </div>
    </section>
  );
};

export default NoticeBanner;
