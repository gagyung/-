// src/components/FloatingChatbot.jsx
import React, { useState } from 'react';
import bot from '../assets/chatbot.png'// 기존 이미지 경로 그대로 사용하세요
import ChatDrawer from './chat/ChatDrawer';

export default function FloatingChatbot() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="fab"
        onClick={() => setOpen(true)}
        aria-label="정책 도우미 챗봇 열기"
        title="정책 도우미 챗봇"
      >
        <img src={bot} alt="chatbot" />
      </button>
      <ChatDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}
