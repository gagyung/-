// src/components/QualificationPage.jsx
import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { checkEligibility, getPolicyRule } from '../services/policyService';
import FloatingChatbot from './FloatingChatbot';
import '../index.css';

export default function QualificationPage() {
  const navigate = useNavigate();
  const { policyId } = useParams();
  const { user } = useAuth();

  const [loading, setLoading] = useState(!!user);
  const [error, setError] = useState(null);
  const [elig, setElig] = useState(null);        // { eligible, reasons, fields }
  const [rule, setRule] = useState(null);        // EligibilityRule | null

  const fields = useMemo(
    () => [
      { key: 'age', label: '연령' },
      { key: 'region', label: '거주지역' },
      { key: 'income', label: '소득' },
      { key: 'education', label: '학력' },
      { key: 'major', label: '전공' },
      { key: 'employment', label: '취업상태' },
      { key: 'special_field', label: '특화분야' },
    ],
    []
  );

  // 규칙 로딩 (있을 수도/없을 수도)
  useEffect(() => {
    if (!policyId) return;
    let cancelled = false;

    (async () => {
      try {
        const r = await getPolicyRule(policyId);
        if (!cancelled) setRule(r || {});
      } catch {
        if (!cancelled) setRule({});
      }
    })();

    return () => { cancelled = true; };
  }, [policyId]);

  // 로그인 시 자동 체크
  useEffect(() => {
    if (!user || !policyId) {
      setLoading(false);
      return;
    }
    let cancelled = false;

    (async () => {
      try {
        setLoading(true);
        const data = await checkEligibility(policyId, user.id);
        if (!cancelled) {
          setElig(data);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          const msg = err?.detail ?? err?.message ?? '자격 요건 확인 중 오류가 발생했습니다.';
          setError(msg);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => { cancelled = true; };
  }, [policyId, user]);

  const onRecheck = async () => {
    if (!user || !policyId) return;
    try {
      setError(null);
      setLoading(true);
      const data = await checkEligibility(policyId, user.id);
      setElig(data);
    } catch (err) {
      const msg = err?.detail ?? err?.message ?? '자격 요건 확인 중 오류가 발생했습니다.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  // elig.fields 는 { age: true/false, region: true/false, ... } 형태라고 가정
  const resultByKey = (key) => {
    if (!elig?.fields) return undefined;
    return elig.fields[key];
  };

  return (
    <div className="page">
      <div className="divider" />

      <div className="qualification-container">
        {/* Left box */}
        <div className="qualification-box card">
          <div className="qualification-text">신청가능 여부 한번에 확인하기</div>

          {!user ? (
            <button className="btn btn-primary login-btn" onClick={() => navigate('/login')}>
              로그인
            </button>
          ) : (
            <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
              <button className="btn btn-primary check-btn" onClick={onRecheck} disabled={loading}>
                {loading ? '확인 중...' : '나의 자격요건 다시 확인'}
              </button>

              {elig && !loading && (
                <div
                  style={{
                    marginTop: 6,
                    fontWeight: 900,
                    color: elig.eligible ? 'var(--green)' : 'var(--red)',
                  }}
                >
                  {elig.eligible ? '신청 가능' : '신청 불가'}
                </div>
              )}
              {error && (
                <div style={{ color: 'var(--red)', fontSize: 13 }}>{error}</div>
              )}
              {/* 불가 사유 표시 */}
              {elig && !loading && elig.eligible === false && Array.isArray(elig.reasons) && elig.reasons.length > 0 && (
                <ul style={{ marginTop: 8, color: 'var(--red)', fontSize: 13, lineHeight: 1.5, paddingLeft: 18 }}>
                  {elig.reasons.map((r, i) => (
                    <li key={i}>• {r}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Right panel */}
        <div className="qualification-details">
          <ul>
            {fields.map(({ key, label }) => {
              const state = loading
                ? 'neutral'
                : resultByKey(key) === true
                ? 'pass'
                : resultByKey(key) === false
                ? 'fail'
                : 'neutral';
              const text =
                loading ? '확인중' : resultByKey(key) ? '충족' : resultByKey(key) === false ? '미충족' : '확인안됨';
              return (
                <li key={key}>
                  <span>{label}</span>
                  {user ? <span className={`chip ${state}`}>{text}</span> : null}
                </li>
              );
            })}
          </ul>

          <div className="additional-info">
            <div className="section-title">추가사항</div>
            <div className="section-body">
              {loading
                ? '불러오는 중...'
                : (rule?.additional_requirements ?? '안내된 추가 요건이 없습니다.')}
            </div>
          </div>

          <div className="excluded-info">
            <div className="section-title">참여제한 대상</div>
            <div className="section-body">
              {loading
                ? '불러오는 중...'
                : (rule?.restricted_targets ?? '안내된 제한 대상이 없습니다.')}
            </div>
          </div>
        </div>
      </div>

      <FloatingChatbot />
    </div>
  );
}
