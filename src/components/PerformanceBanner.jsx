import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const PERFORMANCE_SLIDES = [
  { id: 1, src: '/old/docs/image/imgi_10_F20260331143944216100.jpg' },
  { id: 2, src: '/old/docs/image/imgi_12_F20260211140859595100.jpg' },
  { id: 3, src: '/old/docs/image/imgi_14_F20260407085023430100.jpg' }
];

const PerformanceBanner = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef(null);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % PERFORMANCE_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + PERFORMANCE_SLIDES.length) % PERFORMANCE_SLIDES.length);
  };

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
    <section className="performance-banner" aria-labelledby="performance-title">
      <h2 id="performance-title" className="section-title">
        현재 진행중인 공연을 확인해보세요.
      </h2>
      
      <div className="goods-slider-container">
        <div className="goods-slider-viewport">
          <div 
            className="goods-slider-track"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {PERFORMANCE_SLIDES.map((slide) => (
              <div 
                className="slide-page" 
                key={slide.id}
                onClick={() => navigate('/performance/all')} 
                style={{cursor: 'pointer'}}
              >
                <div className="placeholder-image">
                  <img
                    src={slide.src}
                    alt={`공연 배너 ${slide.id}`}
                    className="banner-img"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="goods-slider-controls">
          <div className="slider-indicators">
            {PERFORMANCE_SLIDES.map((_, idx) => (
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

      <div className="banner-actions">
        <button 
          className="btn btn-primary btn-full" 
          type="button" 
          aria-label="진행중인 공연보기"
          onClick={() => navigate('/performance/all')}
        >
          진행중인 공연보기
        </button>
      </div>
    </section>
  );
};

export default PerformanceBanner;