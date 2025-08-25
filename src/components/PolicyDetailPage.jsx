// src/components/PolicyDetailPage.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
// alias 쓰는 경우 ↓
// import { getPolicyById, getPolicyRule, createViewLog } from '@/services/policyService';
// alias 안 쓰는 경우 ↓
import { getPolicyById, getPolicyRule, createViewLog } from '../services/policyService';

export default function PolicyDetailPage() {
  const { policyId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [detail, setDetail] = useState(null);
  const [rule, setRule] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!policyId) return;
      setError(null);
      try {
        // 상세
        const d = await getPolicyById(policyId, user?.id);
        if (!cancelled) setDetail(d);

        // 규칙(우측 설명 박스용)
        const r = await getPolicyRule(policyId);
        if (!cancelled) setRule(r);

        // 조회 로그(선택)
        if (user?.id) {
          try {
            await createViewLog(policyId, user.id);
          } catch (_) {}
        }
      } catch (err) {
        if (!cancelled) setError(err?.detail || err?.message || '불러오기 실패');
      }
    }

    load();
    return () => { cancelled = true; };
  }, [policyId, user?.id]);

  if (error) {
    return (
      <div className="page">
        <div className="card">
          <p style={{color: 'var(--red)'}}>에러: {String(error)}</p>
        </div>
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="page">
        <div className="card">불러오는 중...</div>
      </div>
    );
  }

  return (
    <div className="page policy-detail-container">
      <div className="policy-header-section">
        <h1 className="policy-title">{detail.title}</h1>
        <span className="category-badge">{detail.main_category}</span>
        {detail.views != null && (
          <span className="policy-score">조회수 {detail.views}</span>
        )}
      </div>

      <p className="policy-summary">{detail.description}</p>

      <div className="info-section">
        <h2>신청기간</h2>
        <p className="policy-period">
          {detail.start_date || '미정'} ~ {detail.end_date || '미정'}
        </p>
      </div>

      <div className="info-section">
        <h2>지역</h2>
        <p>{detail.region || '지역 정보 없음'}</p>
      </div>

      <div className="info-section">
        <h2>자격요건</h2>
        {rule ? (
          <>
            {rule.education_label && <p>학력: {rule.education_label}</p>}
            {rule.major_label && <p>전공: {rule.major_label}</p>}
            {rule.employment_status_labels?.length > 0 && (
              <p>취업상태: {rule.employment_status_labels.join(', ')}</p>
            )}
            {rule.additional_requirements && (
              <p>추가 요건: {rule.additional_requirements}</p>
            )}
            {rule.restricted_targets && (
              <p>제한 대상: {rule.restricted_targets}</p>
            )}
          </>
        ) : (
          <p>자격요건 정보를 불러오는 중입니다…</p>
        )}
        <button
          className="qualification-btn"
          onClick={() => navigate(`/policy/${policyId}/qualification`)}
        >
          나의 자격요건 확인
        </button>
      </div>

      <div className="info-section">
        <h2>신청방법</h2>
        <p>{detail.apply_process || '안내 없음'}</p>
        {detail.apply_url && (
          <a className="btn btn-outline" href={detail.apply_url} target="_blank" rel="noreferrer">
            신청 페이지로 이동
          </a>
        )}
      </div>
    </div>
  );
}
