// src/components/chat/ChatBubble.jsx
import React from 'react';

export default function ChatBubble({ role = 'assistant', children }) {
  const isUser = role === 'user';
  return (
    <div style={{
      display: 'flex',
      justifyContent: isUser ? 'flex-end' : 'flex-start',
      padding: '6px 0'
    }}>
      {!isUser && (
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: '#0b1b5e', display: 'grid', placeItems: 'center',
          color: '#fff', fontWeight: 900, marginRight: 8, flex: '0 0 auto'
        }}>
          🤖
        </div>
      )}
      <div className="card" style={{
        maxWidth: '72%',
        background: isUser ? '#EEF3FF' : '#fff',
        borderColor: isUser ? '#DDE6FF' : '#E6E6E6',
        boxShadow: 'var(--shadow)'
      }}>
        <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6, fontSize: 14 }}>
          {children}
        </div>
      </div>
    </div>
  );
}
