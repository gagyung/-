// src/services/favoriteService.js
import { apiClient } from './policyService';
/**
 * 사용자의 찜 목록(ID 리스트) 가져오기
 * 응답 예: { favorites: ["2025...", "2024..."] } 또는 ["2025...", ...]
 */
export const fetchFavorites = async (userId) => {
  if (!userId) return [];
  const res = await apiClient.get('/favorite', { params: { user_id: userId } });
  // 백엔드 응답 형태에 맞춰 normalize
  if (Array.isArray(res.data)) return res.data;
  if (Array.isArray(res.data?.favorites)) return res.data.favorites;
  return [];
};

/**
 * 토글: 찜 추가/해제
 * 응답 예: { is_favorited: true }
 */
export const toggleFavorite = async (policyId, userId) => {
  const res = await apiClient.post('/favorite/toggle', { policy_id: policyId, user_id: userId });
  return !!res.data?.is_favorited;
};
