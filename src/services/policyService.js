// src/services/policyService.js
import api from '@/api/client';

/* =========================
 *  정책 상세
 * ========================= */
export const getPolicyById = async (policyId, userId) => {
  if (!policyId) throw new Error('정책 ID가 제공되지 않았습니다.');
  try {
    const { data } = await api.get(`/policy/${policyId}`, {
      params: userId ? { user_id: userId } : {},
    });
    return data;
  } catch (err) {
    console.error(`ID ${policyId} 정책 조회 실패:`, err.response?.data || err);
    throw err.response?.data || err;
  }
};

/* =========================
 *  인기 정책
 * ========================= */
export const getPopularPolicies = async (userId) => {
  try {
    const { data } = await api.get('/policy/popular', {
      params: userId ? { user_id: userId } : {},
    });
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error('인기 정책 조회 실패:', err.response?.data || err);
    if (err.response?.status === 404) return [];
    return [];
  }
};

/* =========================
 *  카테고리별 목록
 * ========================= */
export const getPoliciesByCategory = async (category, page = 1, limit = 12) => {
  try {
    const { data } = await api.get('/policy', {
      params: { main_category: category, page, limit },
    });
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error(`${category} 정책 조회 실패:`, err.response?.data || err);
    if (err.response?.status === 404) return [];
    return [];
  }
};

/* =========================
 *  자격 요건 규칙 조회 (없으면 빈 규칙/또는 null)
 * ========================= */
export const getPolicyRule = async (policyId) => {
  if (!policyId) throw new Error('policyId가 없습니다.');
  try {
    const { data } = await api.get(`/eligibility/policy/${policyId}/rule`);
    return data || {};
  } catch (err) {
    if (err.response?.status === 404) return null; // 규칙 미등록 정책
    console.error(`정책 ${policyId} 자격요건 규칙 조회 실패:`, err.response?.data || err);
    throw err.response?.data || err;
  }
};

/* =========================
 *  자격 요건 확인 (로그인 시 자동)
 * ========================= */
export const checkEligibility = async (policyId, userId) => {
  if (!policyId) throw new Error('policyId가 없습니다.');
  if (!userId) throw new Error('userId가 없습니다.');
  try {
    const { data } = await api.post('/eligibility/check', {
      policy_id: policyId,
      user_id: userId,
    });
    // 백엔드 스키마(v2)는 { eligible, reasons, fields }
    return data;
  } catch (err) {
    console.error('자격 확인 실패:', err.response?.data || err);
    throw err.response?.data || err;
  }
};

/* =========================
 *  조회 로그 저장 (선택)
 * ========================= */
export const createViewLog = async (policyId, userId) => {
  try {
    const { data } = await api.post('/policy/viewlog', {
      policy_id: policyId,
      user_id: userId,
    });
    return data;
  } catch (err) {
    console.error('조회 로그 저장 실패:', err.response?.data || err);
    throw err.response?.data || err;
  }
};
