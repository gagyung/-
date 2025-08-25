import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import TextField from '../components/TextField';
import PasswordField from '../components/PasswordField';
import Button from '../components/Button';

// 👇 1. authService의 login 함수는 apiLogin이라는 이름으로 사용합니다.
import { login as apiLogin } from '../services/authService'; 
// 👇 2. AuthContext에서 useAuth 훅을 가져옵니다.
import { useAuth } from '../contexts/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // 👇 3. useAuth 훅을 사용해 context의 login 함수를 가져옵니다.
  const { login } = useAuth();

  const isValid = email.trim() !== '' && password.trim() !== '';

  async function handleSubmit(e) {
    e.preventDefault();
    if (!isValid) return;

    try {
      // API 호출은 apiLogin 함수를 사용합니다.
      const data = await apiLogin({ email, password });

      console.log('Login response data:', data);

      if (data.access_token) {
        // 👇 4. 여기가 가장 중요합니다!
        // localStorage에 직접 저장하는 대신, context의 login 함수를 호출합니다.
        login(data);
        
        alert('로그인에 성공했습니다.');
        navigate('/');
      } else {
        alert('로그인에 실패했습니다. (토큰 없음)');
      }
    } catch (error) {
      alert('이메일 또는 비밀번호가 일치하지 않습니다.');
      console.error('Login error:', error);
    }
  }

  return (
    <div className="other_page">
      <div className="card">
        <header className="card__header">
          <h1 className="card__title">
            나랏돈은<br />처음이라
          </h1>
          <h2 style={{ textAlign: 'center', fontSize: '24px', marginTop: '40px' }}>
            로그인
          </h2>
        </header>

        <form className="form" onSubmit={handleSubmit}>
          <TextField
            label="이메일"
            placeholder="이메일을 입력해주세요."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
          />

          <PasswordField
            label="비밀번호"
            placeholder="비밀번호를 입력해주세요."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button type="submit" fullWidth disabled={!isValid}>
            로그인
          </Button>
        </form>

        <nav className="links">
          <Link to="/find-password" className="links__item">비밀번호 찾기</Link>
          <span className="links__divider">｜</span>
          <Link to="/signup" className="links__item">회원가입</Link>
        </nav>
      </div>
    </div>
  );
}