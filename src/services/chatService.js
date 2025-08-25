// src/services/chatService.js
import api from '@/api/client';

/**
 * 백엔드(/api/chat)에 질문을 보냅니다.
 * @param {string} question - 사용자가 입력한 문장
 * @param {number|null} userId - 로그인된 경우 user.id, 미로그인 시 null
 * @returns {{ reply: string, suggestions: Array<{policy_id?: string, title: string, description?: string, category: string[], apply_url?: string}> }}
 */
export async function sendChat(question, userId = null) {
  try {
    // 백엔드 스펙: POST /chat  { question, user_id? }
    const { data } = await api.post('/chat', {
      question,
      ...(userId ? { user_id: userId } : {}),
    });

    // 백 응답(ChatResponse) -> 프론트에서 쓰던 형태로 변환
    // ChatResponse: { answer, policies }
    // 프론트 기대: { reply, suggestions }
    return {
      reply: data?.answer ?? '',
      suggestions: Array.isArray(data?.policies) ? data.policies : [],
    };
  } catch (err) {
    console.error('챗봇 호출 실패:', err.response?.data || err);
    throw err.response?.data || err;
  }
}
