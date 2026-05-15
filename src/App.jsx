import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom'; // 1. 라우터 컴포넌트 임포트
import Header from './components/Header';
import QuickMenu from './components/QuickMenu';
import GoodsBanner from './components/GoodsBanner';
import PerformanceBanner from './components/PerformanceBanner';
import NoticeBanner from './components/NoticeBanner';
import FooterActions from './components/FooterActions';
import EducationFlow from './components/EducationFlow';
import GoodsPopular from './pages/GoodsPopular';
import GoodsAll from './pages/GoodsAll';
import GoodsDetail from './pages/GoodsDetail';
import Cart from './pages/Cart';
import PerformanceAll from './pages/PerformanceAll';
import PerformanceDetail from './pages/PerformanceDetail';
import Directions from './pages/Directions';
import Rental from './pages/Rental';
import RestArea from './pages/RestArea';
import FAQ from './pages/FAQ';
import { CartProvider } from './contexts/CartContext';
import shopImg from '../docs/shop02.jpg';

const Divider = () => <div className="section-divider" role="presentation" />;

function App() {
  const [showFlow, setShowFlow] = useState(false);

  const startFlow = () => { setShowFlow(true); window.scrollTo(0, 0); };
  const finishFlow = () => { setShowFlow(false); alert('예약이 완료되었습니다!'); };

  return (
    <CartProvider>
      <BrowserRouter basename="/old"> {/* 2. 전체를 BrowserRouter로 감싸고 베이스 경로를 /old로 설정 */}
        <div className="app-container">
        <Header />

        <main id="main-content">
          <Routes> {/* 3. 페이지 경로 설정 */}
            {/* 메인 페이지 (기존 내용) */}
            <Route path="/" element={
              !showFlow ? (
                <>
                  <section 
                    className="hero-section" 
                    aria-labelledby="hero-title"
                    style={{ backgroundImage: `url(${shopImg})` }}
                  >
                    <div className="hero-overlay"></div>
                    <div className="hero-content">
                      <h1 id="hero-title">
                        문화유산의 새로운 가치,<br />국립박물관문화재단
                      </h1>
                    </div>
                  </section>

                  <Divider />

                  <section className="goods-section" aria-labelledby="goods-title">
                    <h2 id="goods-title" className="section-title goods-section-title">
                      국립 박물관의 소중한 선물을 찾아보세요.
                    </h2>
                    <QuickMenu />
                    <GoodsBanner /> {/* 이제 여기서 useNavigate를 써도 에러가 안 납니다! */}
                  </section>

                  <Divider />
                  <PerformanceBanner />
                  <Divider />
                  <NoticeBanner />
                  <Divider />
                  <FooterActions />
                </>
              ) : (
                <EducationFlow onComplete={finishFlow} />
              )
            } />

            {/* 4. 버튼을 눌렀을 때 이동할 실제 페이지 경로들을 추가하세요 */}
            <Route path="/goods/popular" element={<GoodsPopular />} />
            <Route path="/goods/all" element={<GoodsAll />} />
            <Route path="/goods/:id" element={<GoodsDetail />} />
            <Route path="/cart" element={<Cart />} />
            
            {/* 공연 관련 라우트 */}
            <Route path="/performance/all" element={<PerformanceAll />} />
            <Route path="/performance/:id" element={<PerformanceDetail />} />
            <Route path="/directions" element={<Directions />} />
            <Route path="/rental" element={<Rental />} />
            <Route path="/rest" element={<RestArea />} />
            <Route path="/faq" element={<FAQ />} />
          </Routes>
        </main>

        <footer className="footer-info sr-only">
          <p>&copy; 2026 국립박물관문화재단. 모든 권리 보유.</p>
        </footer>
      </div>
    </BrowserRouter>
    </CartProvider>
  );
}

export default App;