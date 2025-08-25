// src/api/policy.js
import api from "./axios";

// 어댑터: 백엔드 raw 데이터를 카드에서 쓰기 좋은 형태로 변환
const adapt = (raw) => ({
  policy_id: raw.policy_id ?? raw.id ?? 0,
  title: raw.title ?? "",
  description: raw.description ?? raw.apply_process ?? "",
  apply_url: raw.apply_url ?? "",
  main_category: raw.main_category ?? null,
  sub_category: raw.sub_category ?? null,
  updated_at: raw.updated_at ?? null,
  views: raw.views ?? 0,
});

export const fetchPolicies = async (params) => {
  const { data } = await api.get("/policy", { params });
  const items = Array.isArray(data) ? data : (data?.items ?? []);
  return items.map(adapt);
};

export const fetchPopularPolicies = async (limit = 3) => {
  const { data } = await api.get("/policy/popular", { params: { limit } });
  const items = Array.isArray(data) ? data : (data?.items ?? []);
  return items.map(adapt);
};

export const fetchPolicyById = async (id) => {
  const { data } = await api.get(`/policy/${id}`);
  return adapt(data);
};
