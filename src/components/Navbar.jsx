import React from 'react';
import clsx from 'clsx';
import { useNavigate } from 'react-router-dom';

// 👇 1. useAuth 훅을 가져옵니다.
import { useAuth } from '../contexts/AuthContext';

export default function Navbar({ onHomeClick, activeCategory, onChange }) {
  const tabs = ['전체','일자리', '복지문화', '참여권리', '주거', '교육'];
  const navigate = useNavigate();

  // 👇 2. useAuth 훅을 호출하여 user 정보와 logout 함수를 가져옵니다.
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout(); // 컨텍스트의 logout 함수 호출
    navigate('/'); // 로그아웃 후 홈으로 이동
  };

  return (
    <div className="topbar">
      <div className="brand" onClick={onHomeClick}>나랏돈은 처음이라</div>
      <nav className="tabs">
        {tabs.map(t => (
          <a
            key={t}
            className={clsx('tab', activeCategory === t && 'active')}
            onClick={() => onChange(t)}
          >
            {t}
          </a>
        ))}
      </nav>
      
      {/* 👇 3. user 상태에 따라 다른 UI를 보여주도록 수정합니다. */}
      <div className="right-cta">
        {user ? (
          // ✅ 로그인이 된 상태일 때
          <>
            <span className="user-greeting">{user.name}님</span>
            <button className="ghost" onClick={() => navigate('/mypage')}>마이페이지</button>
            <button className="primary" onClick={handleLogout}>로그아웃</button>
          </>
        ) : (
          // ❌ 로그인이 안 된 상태일 때
          <>
            <button className="ghost" onClick={() => navigate('/signup')}>회원가입</button>
            <button className="primary" onClick={() => navigate('/login')}>로그인</button>
          </>
        )}
      </div>

    </div>
  );
}