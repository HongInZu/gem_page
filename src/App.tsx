import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation/Navigation';
import GemList from './pages/GemList/GemList';
import GemDetail from './pages/GemDetail/GemDetail';
import './App.css';

const App: React.FC = () => {
  return (
    <Router>
      <div className="app">
        <Navigation />
        <Routes>
          <Route path="/" element={<GemList />} />
          <Route path="/gem/:id" element={<GemDetail />} />
          {/* Placeholder routes for other nav items */}
          <Route path="/sale" element={<GemList />} />
          <Route path="/new" element={<GemList />} />
          <Route path="/diamonds" element={<GemList />} />
          <Route path="/engagement" element={<GemList />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="footer-logo-text">DAYTECH</span>
              <span className="footer-logo-subtitle">GEMS</span>
            </div>
            <p className="footer-tagline">
              傳承百年的寶石鑑賞藝術，為您呈現大自然最璀璨的瑰寶
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4 className="footer-column-title">產品系列</h4>
              <ul className="footer-list">
                <li><a href="/">紅寶石</a></li>
                <li><a href="/">藍寶石</a></li>
                <li><a href="/">祖母綠</a></li>
                <li><a href="/">鑽石</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-column-title">顧客服務</h4>
              <ul className="footer-list">
                <li><a href="/">購買指南</a></li>
                <li><a href="/">配送資訊</a></li>
                <li><a href="/">退換政策</a></li>
                <li><a href="/">常見問題</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-column-title">關於我們</h4>
              <ul className="footer-list">
                <li><a href="/">品牌故事</a></li>
                <li><a href="/">專業鑑定</a></li>
                <li><a href="/">門市據點</a></li>
                <li><a href="/">聯絡我們</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2024 Daytech Gems. All rights reserved.
          </p>
          <div className="footer-social">
            <a href="/" className="social-link" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.77,7.46H14.5v-1.9c0-.9.6-1.1,1-1.1h3V.5h-4.33C10.24.5,9.5,3.44,9.5,5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4Z"/>
              </svg>
            </a>
            <a href="/" className="social-link" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12,2.16c3.2,0,3.58,0,4.85.07,3.25.15,4.77,1.69,4.92,4.92.06,1.27.07,1.65.07,4.85s0,3.58-.07,4.85c-.15,3.23-1.66,4.77-4.92,4.92-1.27.06-1.65.07-4.85.07s-3.58,0-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s0-3.58.07-4.85C2.38,3.92,3.9,2.38,7.15,2.23,8.42,2.18,8.8,2.16,12,2.16ZM12,0C8.74,0,8.33,0,7.05.07c-4.27.2-6.78,2.71-7,7C0,8.33,0,8.74,0,12s0,3.67.07,4.95c.2,4.27,2.71,6.78,7,7C8.33,24,8.74,24,12,24s3.67,0,4.95-.07c4.27-.2,6.78-2.71,7-7C24,15.67,24,15.26,24,12s0-3.67-.07-4.95c-.2-4.27-2.71-6.78-7-7C15.67,0,15.26,0,12,0Zm0,5.84A6.16,6.16,0,1,0,18.16,12,6.16,6.16,0,0,0,12,5.84ZM12,16a4,4,0,1,1,4-4A4,4,0,0,1,12,16ZM18.41,4.15a1.44,1.44,0,1,0,1.44,1.44A1.44,1.44,0,0,0,18.41,4.15Z"/>
              </svg>
            </a>
            <a href="/" className="social-link" aria-label="Line">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M24,10.3c0-5.43-5.44-9.85-12.12-9.85S-.25,4.87-.25,10.3c0,4.87,4.32,8.95,10.15,9.72.4.08.93.26,1.07.59a2.49,2.49,0,0,1,0,1.1s-.14.86-.17,1c-.05.3-.25,1.17,1,.64s6.81-4,9.29-6.82A8.76,8.76,0,0,0,24,10.3Z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default App;
