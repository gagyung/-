// src/contexts/AuthContext.jsx
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // authReady: 로컬스토리지에서 사용자/토큰을 복원했는지 여부
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState(null);     // { id, name, email? }
  const [token, setToken] = useState(null);   // access_token

  // 앱 시작 시 로컬스토리지 값을 동기 복원
  useEffect(() => {
    try {
      const raw = localStorage.getItem('auth');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.access_token) {
          setToken(parsed.access_token);
          // 백엔드가 로그인 응답에 user_id, name을 주고 있었죠
          setUser({ id: parsed.user_id, name: parsed.name, email: parsed.email });
        }
      }
    } catch (_) {}
    setAuthReady(true);
  }, []);

  // 로그인 시 컨텍스트 + 로컬스토리지 저장
  const login = (data) => {
    // data: { access_token, user_id, name, email? ... }
    setToken(data.access_token);
    setUser({ id: data.user_id, name: data.name, email: data.email });
    localStorage.setItem('auth', JSON.stringify(data));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('auth');
  };

  const value = useMemo(() => ({
    user, token, authReady, login, logout,
  }), [user, token, authReady]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
