// src/App.jsx
import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { BookmarkProvider } from './contexts/BookmarkContext';
import { useAuth } from './contexts/AuthContext';

// 페이지 및 컴포넌트 임포트
import LoginPage from './pages/LoginPage';
import FindPasswordPage from './pages/FindPasswordPage';
import SignupPage from './pages/SignupPage';
import MyPage from './pages/Mypage/MyPage';

import Navbar from './components/Navbar';
import PolicyCard from './components/PolicyCard';
import PolicyDetailPage from './components/PolicyDetailPage';
import QualificationPage from './components/QualificationPage';
import Calendar from './components/Calendar';
import FloatingChatbot from './components/FloatingChatbot';
import mainImg from './assets/main.png';
import SearchBar from './components/SearchBar';

// CSS 임포트
import './index.css';

// API 서비스 함수 임포트
import { getPopularPolicies, getPoliciesByCategory } from './services/policyService';

// ✅ MainPageComponent: 인기 정책 API 연동
function MainPageComponent() {
  const [popularPolicies, setPopularPolicies] = useState([]);
  const { user } = useAuth(); // 개인화(연령대) 추천을 위해 user id 사용

  useEffect(() => {
    const fetchPopular = async () => {
      try {
        const data = await getPopularPolicies(user?.id); // 로그인 상태면 user.id 전달
        setPopularPolicies(Array.isArray(data) ? data.slice(0, 3) : []);
      } catch (error) {
        console.error('MainPageComponent에서 인기 정책을 가져오는 데 실패했습니다.', error);
        setPopularPolicies([]);
      }
    };
    fetchPopular();
  }, [user?.id]);

  return (
    <>
      <section className="hero">
        <div className="hero-left">
          <h1 className="hero-title">
            다른 사람들은
            <br />
            이런 정책을 보고 있어요!
          </h1>
          <img className="hero-img" src={mainImg} alt="main" />
        </div>
        <div className="hero-right">
          {popularPolicies.length > 0 ? (
            popularPolicies.map((policy, index) => {
              const key = policy.policy_id ?? `${policy.title}-${index}`;
              const id = policy.policy_id; // 일부 응답에 없을 수 있음
              return (
                <div key={key} style={{ opacity: id ? 1 : 0.6 }}>
                  <PolicyCard
                    id={id}
                    title={policy.title}
                    description={policy.description}
                    category={policy.category}
                  />
                  {!id && (
                    <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 6 }}>
                      (이 항목은 상세 이동용 ID가 없어 클릭이 비활성화됩니다)
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <p>인기 정책을 불러오는 중입니다...</p>
          )}
        </div>
      </section>
      <section className="calendar-wrap">
        <h2>MY Calendar</h2>
        <Calendar />
      </section>
    </>
  );
}

// ✅ CategoryPageComponent: 카테고리별 정책 API 연동
function CategoryPageComponent({ category }) {
  const [policies, setPolicies] = useState([]);

  useEffect(() => {
    if (!category) return;

    const fetchPolicies = async () => {
      try {
        const data = await getPoliciesByCategory(category);
        setPolicies(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(`${category} 정책을 가져오는 데 실패했습니다.`, error);
        setPolicies([]);
      }
    };

    fetchPolicies();
  }, [category]);

  return (
    <>
      <div className="category-header">
        <div className="sort-box">
          <span>최신순</span>
        </div>
      </div>
      <div className="policy-grid">
        {policies.map((policy, index) => (
          <PolicyCard
            key={policy.policy_id ?? `${policy.title}-${index}`} // id가 없을 경우 title+index
            id={policy.policy_id}
            title={policy.title}
            description={policy.description}
            category={policy.category}
          />
        ))}
      </div>
    </>
  );
}

// ✅ AppContent: 레이아웃 및 네비게이션 로직
function AppContent({ children }) {
  const [activeCategory, setActiveCategory] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const hideNavbar =
    location.pathname.startsWith('/login') ||
    location.pathname.startsWith('/signup') ||
    location.pathname.startsWith('/find-password');

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    if (!isHome) {
      navigate('/');
    }
  };

  const handleHomeClick = () => {
    setActiveCategory(null);
    navigate('/');
  };

  return (
    <div className="page">
      {!hideNavbar && (
        <Navbar
          onHomeClick={handleHomeClick}
          activeCategory={activeCategory}
          onChange={handleCategoryChange}
        />
      )}
      <div className="divider" />
      <div className="container">
        {isHome && activeCategory && <SearchBar />}
        {isHome && activeCategory ? (
          <CategoryPageComponent category={activeCategory} />
        ) : (
          children
        )}
      </div>
      <FloatingChatbot />
    </div>
  );
}

// ✅ App: 라우터 설정 + BookmarkProvider로 전체 감싸기
export default function App() {
  return (
    <BookmarkProvider>
      <Routes>
        <Route path="/" element={<AppContent><MainPageComponent /></AppContent>} />
        <Route path="/mypage" element={<AppContent><MyPage /></AppContent>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/find-password" element={<FindPasswordPage />} />
        <Route path="/policy/:policyId" element={<AppContent><PolicyDetailPage /></AppContent>} />
        <Route path="/policy/:policyId/qualification" element={<AppContent><QualificationPage /></AppContent>} />
      </Routes>
    </BookmarkProvider>
  );
}
