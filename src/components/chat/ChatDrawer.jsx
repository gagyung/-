// src/components/chat/ChatDrawer.jsx
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { sendChat } from '../../services/chatService';
import PolicyCard from '../PolicyCard';

export default function ChatDrawer({ open, onClose }) {
  const { user } = useAuth();
  const [messages, setMessages] = useState(() => ([
    { role: 'assistant', content:
`안녕하세요!
청년을 위한 정책과 혜택을 찾아드리는 정책 도우미 챗봇입니다.
간단하게 지금 상황을 알려주시면, 딱 맞는 지원 정책을 추천해드릴게요!` }
  ]));
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, suggestions, open]);

  const canSend = useMemo(() => input.trim().length > 0 && !loading, [input, loading]);

  async function handleSend() {
    if (!canSend) return;

    const question = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: question }]);
    setInput('');
    setLoading(true);

    try {
      // ⚠️ 백엔드 스펙에 맞춰 전송
      const data = await sendChat(question, user?.id ?? null);

      if (data?.reply) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
      }
      setSuggestions(Array.isArray(data?.suggestions) ? data.suggestions.slice(0, 3) : []);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: '죄송해요. 잠시 후 다시 시도해 주세요.' }]);
    } finally {
      setLoading(false);
    }
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  if (!open) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 2000,
      background: 'rgba(0,0,0,.48)', display: 'grid', placeItems: 'center'
    }}>
      <div className="card" style={{
        width: 'min(980px, 92vw)', height: 'min(82vh, 720px)',
        borderRadius: 18, display: 'grid', gridTemplateRows: '56px 1fr auto', padding: 0
      }}>
        {/* 헤더 */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '14px 16px', borderBottom: '1px solid #E6E6E6'
        }}>
          <div style={{ fontWeight: 900 }}>정책 도우미 챗봇</div>
          <button className="btn btn-outline" onClick={onClose}>닫기</button>
        </div>

        {/* 본문 */}
        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 18, padding: 18, overflow: 'hidden' }}>
          {/* 왼쪽: 대화 */}
          <div className="card" style={{ margin: 0, height: '100%', overflow: 'hidden', padding: 0 }}>
            <div ref={listRef} style={{ height: '100%', overflowY: 'auto', padding: 14 }}>
              {messages.map((m, i) => (
                <Message key={i} role={m.role}>{m.content}</Message>
              ))}
              {loading && <Message role="assistant">추천을 준비하고 있어요…</Message>}
            </div>
          </div>

          {/* 오른쪽: 추천 카드 */}
          <div className="card" style={{ overflow: 'auto' }}>
            <div style={{ fontWeight: 900, fontSize: 18, marginBottom: 12 }}>
              말씀해주신 상황을 바탕으로, 아래 정책 3가지를 추천드립니다 💡
            </div>

            {suggestions.length === 0 ? (
              <div style={{ color: 'var(--muted)' }}>메시지를 보내면 추천이 여기에 나타납니다.</div>
            ) : (
              <div className="policy-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                {suggestions.map((p, idx) => (
                  <PolicyCard
                    key={p.policy_id ?? `${p.title}-${idx}`}
                    id={p.policy_id}                       // 백엔드에 policy_id가 없으면 클릭 비활성(컴포넌트가 알아서 처리)
                    title={p.title}
                    description={p.description}
                    category={p.category}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 하단 입력 */}
        <div style={{ padding: 12, borderTop: '1px solid #E6E6E6', display: 'flex', gap: 8 }}>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="예) 만 27세, 서울 거주, 미취업 상태인데 가능한 지원이 있을까요?"
            style={{
              flex: 1, resize: 'none', height: 48, borderRadius: 12, padding: '12px 14px',
              border: '1px solid var(--line)', font: 'inherit'
            }}
          />
          <button className="btn btn-primary" onClick={handleSend} disabled={!canSend}>
            보내기
          </button>
        </div>
      </div>
    </div>
  );
}

function Message({ role, children }) {
  const isUser = role === 'user';
  return (
    <div style={{
      display: 'flex',
      justifyContent: isUser ? 'flex-end' : 'flex-start',
      margin: '8px 0'
    }}>
      {!isUser && (
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: '#0b1b5e', display: 'grid', placeItems: 'center',
          color: '#fff', fontWeight: 900, marginRight: 8, flex: '0 0 auto'
        }}>
          🙂
        </div>
      )}
      <div className="card" style={{
        maxWidth: '78%',
        background: isUser ? '#EEF3FF' : '#fff',
        borderColor: isUser ? '#DDE6FF' : '#E6E6E6'
      }}>
        <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.55, fontSize: 14 }}>
          {children}
        </div>
      </div>
    </div>
  );
}
