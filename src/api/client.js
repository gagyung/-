// src/api/client.js
import axios from 'axios';

const api = axios.create({
  baseURL: '/api',          // ★ 여기서 한 번만 /api
  withCredentials: true,    // 세션 쓰면 유지, 토큰만 쓰면 있어도 무방
  timeout: 20000,
});

// 요청마다 토큰 자동 주입
api.interceptors.request.use((config) => {
  try {
    const raw = localStorage.getItem('auth');
    if (raw) {
      const { access_token } = JSON.parse(raw);
      if (access_token) {
        config.headers.Authorization = `Bearer ${access_token}`;
      }
    }
  } catch (_) {}
  return config;
});

export default api;          // ★ default export 꼭!
